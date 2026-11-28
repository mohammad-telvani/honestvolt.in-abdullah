// src/components/WhatsAppButton.js
// Floating WhatsApp quick contact button using pure JavaScript (React.createElement)

import React from "react";
import { MessageCircle } from "lucide-react";
import { openWhatsApp, getGeneralEnquiryMessage } from "../utils/whatsapp.js";

export function WhatsAppButton() {
  const handleClick = (e) => {
    e.preventDefault();
    openWhatsApp(getGeneralEnquiryMessage());
  };

  return React.createElement(
    "div",
    { style: { position: "relative" } },
    React.createElement(
      "button",
      {
        onClick: handleClick,
        className: "hv-floating-whatsapp",
        "aria-label": "Chat with HONESTVOLT on WhatsApp",
        title: "Chat with HONESTVOLT on WhatsApp"
      },
      React.createElement("span", { className: "hv-pulse-ring" }),
      React.createElement(MessageCircle, { size: 22 }),
      React.createElement("span", { className: "btn-text" }, "Enquire on WhatsApp")
    )
  );
}

export default WhatsAppButton;
