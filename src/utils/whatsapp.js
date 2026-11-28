// src/utils/whatsapp.js
// Centralized WhatsApp Enquiry and Quotation Engine for HONESTVOLT

import companyData from "../data/company.js";

/**
 * Normalizes WhatsApp number by stripping spaces, pluses, dashes, and parentheses.
 * Ensures the international country code format.
 */
export const getCleanWhatsAppNumber = () => {
  const raw = companyData.whatsappNumber || "919054618375";
  return raw.replace(/[^0-9]/g, "");
};

/**
 * Builds the complete WhatsApp wa.me URL with properly encoded message text.
 */
export const buildWhatsAppUrl = (message) => {
  const number = getCleanWhatsAppNumber();
  const encodedText = encodeURIComponent(message.trim());
  return `https://wa.me/${number}?text=${encodedText}`;
};

/**
 * Opens WhatsApp with prefilled message in a browser-safe direct window navigation.
 * Compatible with mobile apps (wa.me scheme auto-routes to WhatsApp) and Desktop Web.
 */
let lastWhatsAppOpen = 0;

export const openWhatsApp = (message) => {
  if (!message) return;

  const now = Date.now();

  // Prevent duplicate WhatsApp opening
  if (now - lastWhatsAppOpen < 2000) return;

  lastWhatsAppOpen = now;

  const url = buildWhatsAppUrl(message);

  window.open(url, "_blank", "noopener,noreferrer");
};

/**
 * Generates formatted product quotation request matching exact template specifications.
 */
export const getProductEnquiryMessage = (product) => {
  if (!product) return getGeneralEnquiryMessage();

  const productName = product.name || "Industrial Product";
  const categoryName = product.categoryName || product.category || "Industrial Automation & Switchgear";

  return `Hello HONESTVOLT Team,

I am interested in purchasing the following product.

Product Name: ${productName}
Category: ${categoryName}

Please share the following details:
• Best available price.
• Brand options.
• Technical specifications.
• Product availability.
• Delivery details.

Please provide your best quotation.

Thank you.`;
};

/**
 * Generates formatted B2B contact form enquiry matching exact template specifications.
 */
export const getContactEnquiryMessage = (formData) => {
  const name = formData.name ? formData.name.trim() : "Valued Customer";
  const company = formData.company ? formData.company.trim() : "Not Specified";
  const mobile = formData.mobile ? formData.mobile.trim() : "Not Provided";
  const email = formData.email ? formData.email.trim() : "Not Specified";
  const product = formData.product ? formData.product.trim() : "General Industrial Machinery / Automation Enquiry";
  const quantity = formData.quantity ? formData.quantity.trim() : "To be discussed";
  const userMessage = formData.message ? formData.message.trim() : "Requesting quotation and technical availability details.";

  return `NEW BUSINESS ENQUIRY – HONESTVOLT

CUSTOMER DETAILS
Name: ${name}
Company: ${company}
Mobile: ${mobile}
Email: ${email}

PRODUCT REQUIREMENT
Product: ${product}
Quantity: ${quantity}

MESSAGE:
${userMessage}

Please contact me regarding this enquiry.

Thank you.
HONESTVOLT Website`;
};

/**
 * Generates general corporate enquiry message.
 */
export const getGeneralEnquiryMessage = () => {
  return `Hello HONESTVOLT Team,

I would like to know more about your industrial automation and machinery products. Please connect with me to discuss our requirements.

Thank you.`;
};

const whatsappUtils = {
  getCleanWhatsAppNumber,
  buildWhatsAppUrl,
  openWhatsApp,
  getProductEnquiryMessage,
  getContactEnquiryMessage,
  getGeneralEnquiryMessage
};

export default whatsappUtils;
