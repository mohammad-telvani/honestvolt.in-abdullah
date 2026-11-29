import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import "./EmailMarketing.css";

export default function EmailMarketing() {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("");
  const [ready, setReady] = useState(false);

  async function loadData() {
    const [c, p] = await Promise.all([
      supabase.from("customers")
        .select("*")
        .order("created_at", { ascending: false }),

      supabase.from("products")
        .select("name,slug,category_name")
        .eq("is_active", true)
        .eq("in_stock", true)
        .order("sort_order")
    ]);

    if (c.error || p.error) {
      setStatus(c.error?.message || p.error?.message);
      setReady(false);
      return;
    }

    setCustomers(c.data || []);
    setProducts(p.data || []);
    setReady(true);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function addCustomer(e) {
    e.preventDefault();

    const addresses = [...new Set(
      email.split(/[,;\s]+/)
        .map(v => v.trim().toLowerCase())
        .filter(Boolean)
    )];

    if (!addresses.length) {
      setStatus("Please enter email addresses.");
      return;
    }

    const invalid = addresses.filter(
      v => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
    );

    if (invalid.length) {
      setStatus("Invalid emails: " + invalid.join(", "));
      return;
    }

    if (!consent) {
      setStatus("Please confirm all customers agreed to receive updates.");
      return;
    }

    const entries = addresses.map(address => ({
      email: address,
      consent: true
    }));

    const { data, error } = await supabase
      .from("customers")
      .upsert(entries, {
        onConflict: "email",
        ignoreDuplicates: true
      })
      .select("id");

    if (error) {
      setStatus(error.message);
      return;
    }

    const added = data?.length || 0;

    setStatus(
      added + " emails added. " +
      (addresses.length - added) + " duplicates skipped."
    );

    setEmail("");
    setConsent(false);
    loadData();
  }

  async function removeCustomer(id) {
    if (!window.confirm("Remove this customer?")) return;

    const { error } = await supabase
      .from("customers")
      .delete()
      .eq("id", id);

    if (error) setStatus(error.message);
    else loadData();
  }

  async function unsubscribe(id) {
    const { error } = await supabase
      .from("customers")
      .update({ consent: false })
      .eq("id", id);

    if (error) setStatus(error.message);
    else loadData();
  }

  const subject =
    "HONESTVOLT | Industrial Electrical & Automation Products";

  const productList = products.map((p, i) =>
    `${i + 1}. ${p.name}\nhttps://honestvolt.in/products/${encodeURIComponent(p.slug)}`
  ).join("\n\n");

  const message = `Dear Customer,

Greetings from HONESTVOLT!

We are pleased to introduce HONESTVOLT, your source for industrial electrical and automation products.

OUR PRODUCT CATEGORIES:

- Switchgear & Protection
- Automation & Control
- Motors & Power
- Measurement & Sensing

CURRENTLY AVAILABLE PRODUCTS:

${productList || "Please contact us for current availability."}

Product availability is subject to confirmation.

Explore our complete product catalogue:
https://honestvolt.in/products

For product requirements, specifications, pricing and quotations, please contact us directly.

Website: https://honestvolt.in

WhatsApp: +91 9054618375

Email: honestvoltwebmanagement@gmail.com

We look forward to building a long-term business relationship with your organization.

Best Regards,
HONESTVOLT
Industrial Electrical & Automation Solutions

To stop receiving product updates, please reply UNSUBSCRIBE.`;

  function sendAllEmails() {
    if (!ready) return;

    const recipients = [...new Set(
      customers
        .filter(c => c.consent)
        .map(c => c.email)
    )];

    if (recipients.length === 0) {
      setStatus("No subscribed customers available.");
      return;
    }

    if (!window.confirm(
      "Open Gmail for " + recipients.length + " subscribed customers?"
    )) return;

    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      authuser: "honestvoltwebmanagement@gmail.com",
      bcc: recipients.join(","),
      su: subject,
      body: message
    });

    window.open(
      "https://mail.google.com/mail/?" + params.toString(),
      "_blank",
      "noopener,noreferrer"
    );

    setStatus("Review your recipients and click Send in Gmail.");
  }

  function sendEmail(customer) {
    if (!ready || !customer.consent) return;

    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      authuser: "honestvoltwebmanagement@gmail.com",
      to: customer.email,
      su: subject,
      body: message
    });

    window.open(
      "https://mail.google.com/mail/?" + params.toString(),
      "_blank",
      "noopener,noreferrer"
    );

    setStatus("Gmail compose opened. Click Send in Gmail to complete.");
  }

  return (
    <div className="hv-email-panel">

      <h1>Email Marketing</h1>

      <p>
        Send prewritten business and product
        information directly through Gmail.
      </p>

      <div className="hv-email-stats">

        <div>
          Total Customers
          <strong>{customers.length}</strong>
        </div>

        <div>
          Subscribed Customers
          <strong>
            {customers.filter(c => c.consent).length}
          </strong>
        </div>

        <div>
          Available Products
          <strong>{products.length}</strong>
        </div>

      </div>

      {status && (
        <div className="hv-email-status">
          {status}
        </div>
      )}

      <form className="hv-email-card"
        onSubmit={addCustomer}>

        <h2>Add Customer Email</h2>

        <textarea
  required
  rows={5}
  placeholder="Enter customer emails separated by commas or new lines"
  value={email}
  onChange={e => setEmail(e.target.value)}
/>

        <label>
          <input
            type="checkbox"
            checked={consent}
            onChange={e => setConsent(e.target.checked)}
          />
          {" "}All entered customers agreed to receive product updates
        </label>

        <br />

        <button type="submit">
          Add Emails
        </button>

      </form>

      <div className="hv-email-card">

        <h2>Customer Emails</h2>
        <button
          disabled={!ready || !customers.some(c => c.consent)}
          onClick={sendAllEmails}
          style={{
            background: "#087e8b",
            width: "100%",
            marginBottom: "20px",
            fontSize: "16px",
            fontWeight: "bold"
          }}
        >
          Send All via Gmail ({customers.filter(c => c.consent).length})
        </button>

        {customers.length === 0 && (
          <p>No customers added yet.</p>
        )}

        {customers.map(c => (

          <div className="hv-email-row" key={c.id}>

            <div>
              <strong>{c.email}</strong>

              <p>
                {c.consent ? "Subscribed" : "Not subscribed"}
              </p>
            </div>

            <div>

              <button
                disabled={!ready || !c.consent}
                onClick={() => sendEmail(c)}
              >
                Send via Gmail
              </button>

              {" "}

              <button
                disabled={!c.consent}
                onClick={() => unsubscribe(c.id)}
              >
                Unsubscribe
              </button>

              {" "}

              <button
                style={{ background: "#dc2626" }}
                onClick={() => removeCustomer(c.id)}
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

      <div className="hv-email-card">

        <h2>Automatic Email Preview</h2>

        <p>
          <strong>Sender:</strong>{" "}
          honestvoltwebmanagement@gmail.com
        </p>

        <p>
          <strong>Subject:</strong> {subject}
        </p>

        <button onClick={loadData}>
          Refresh Product Availability
        </button>

        <br /><br />

        <div className="hv-email-preview">
          {message}
        </div>

      </div>

    </div>
  );
}
