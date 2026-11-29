const nodemailer = require("nodemailer");
const { createClient } = require("@supabase/supabase-js");

const ADMIN_UID = "7c6239d5-0735-47a4-b19f-2c5480ec9641";

const escapeHtml = value => String(value ?? "").replace(
  /[&<>"']/g,
  c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]
);

exports.handler = async (event) => {
  const reply = (statusCode, data) => ({
    statusCode,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  if (event.httpMethod !== "POST") {
    return reply(405, { error: "Method not allowed" });
  }

  try {
    const token = (event.headers.authorization || "")
      .replace(/^Bearer\s+/i, "");

    if (!token) {
      return reply(401, { error: "Login required" });
    }

    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_PUBLISHABLE_KEY,
      {
        global: {
          headers: { Authorization: "Bearer " + token }
        },
        auth: { persistSession: false }
      }
    );

    const { data: auth, error: authError } =
      await supabase.auth.getUser(token);

    if (authError || auth.user?.id !== ADMIN_UID) {
      return reply(403, { error: "Unauthorized" });
    }

    const { recipient } = JSON.parse(event.body || "{}");

    const { data: customer, error: customerError } =
      await supabase.from("customers")
        .select("*")
        .eq("email", recipient)
        .eq("consent", true)
        .maybeSingle();

    if (customerError || !customer) {
      return reply(400, {
        error: "Recipient must be a subscribed customer"
      });
    }

    const { data: products, error: productError } =
      await supabase.from("products")
        .select("name,category_name,slug")
        .eq("is_active", true)
        .eq("in_stock", true)
        .order("sort_order")
        .limit(50);

    if (productError) throw productError;

    const rows = products.map(p => `
      <tr>
        <td style="padding:12px;border-bottom:1px solid #ddd">
          <a href="https://honestvolt.in/products/${encodeURIComponent(p.slug)}">
            ${escapeHtml(p.name)}
          </a>
        </td>
        <td style="padding:12px;color:#087e8b">
          Available
        </td>
      </tr>
    `).join("");

    const subject =
      "HONESTVOLT - Industrial Products & Current Availability";

    const html = `
    <div style="max-width:650px;margin:auto;font-family:Arial;color:#10263e">
      <div style="background:#10263e;color:white;padding:30px;text-align:center">
        <h1>HONESTVOLT</h1>
        <p>Industrial Electrical & Automation Solutions</p>
      </div>

      <div style="padding:24px">
        <h2>Explore Our Product Catalogue</h2>
        <p>Dear Customer,</p>

        <p>Greetings from HONESTVOLT!</p>

        <p>We provide industrial electrical and automation
        products for manufacturers, businesses, contractors
        and procurement professionals.</p>

        <h3>Our Product Categories</h3>

        <ul>
          <li>Switchgear & Protection</li>
          <li>Automation & Control</li>
          <li>Motors & Power</li>
          <li>Measurement & Sensing</li>
        </ul>

        <h3>Currently Available Products</h3>

        <table style="width:100%;border-collapse:collapse">
          ${rows || "<tr><td>Contact us for current availability.</td></tr>"}
        </table>

        <p>Availability is subject to confirmation at quotation.</p>

        <p style="margin-top:30px">
          <a href="https://honestvolt.in/products"
            style="background:#087e8b;color:white;padding:14px;
            display:inline-block;text-decoration:none;border-radius:6px">
            View Complete Product Catalogue
          </a>
        </p>

        <p>
          <a href="https://wa.me/919054618375"
            style="background:#16834b;color:white;padding:14px;
            display:inline-block;text-decoration:none;border-radius:6px">
            Request Quotation on WhatsApp
          </a>
        </p>

        <p>Best Regards,<br><strong>HONESTVOLT</strong></p>
        <p>Website: https://honestvolt.in<br>
        WhatsApp: +91 9054618375</p>

        <hr>
        <small>To stop receiving product updates,
        reply with UNSUBSCRIBE.</small>
      </div>
    </div>`;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD
      }
    });

    const result = await transporter.sendMail({
      from: {
        name: "HONESTVOLT",
        address: process.env.GMAIL_USER
      },
      to: customer.email,
      subject,
      html,
      text: "Explore our industrial product catalogue at https://honestvolt.in/products. WhatsApp: +91 9054618375. Reply UNSUBSCRIBE to stop updates."
    });

    const { error: historyError } =
      await supabase.from("email_history").insert({
        recipient: customer.email,
        subject,
        message: "Automatic product availability email",
        status: "sent"
      });

    return reply(200, {
      success: true,
      messageId: result.messageId,
      historySaved: !historyError
    });

  } catch (error) {
    console.error(error.message);
    return reply(500, {
      error: "Email sending failed. Check Netlify function logs."
    });
  }
};
