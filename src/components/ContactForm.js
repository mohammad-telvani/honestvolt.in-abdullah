// src/components/ContactForm.js
// B2B Contact & WhatsApp quotation submission form using pure JavaScript (React.createElement)

import React, { useState } from "react";
import { MessageCircle, AlertCircle } from "lucide-react";
import products from "../data/products.js";
import { openWhatsApp, getContactEnquiryMessage } from "../utils/whatsapp.js";

export function ContactForm(props) {
  const { initialProduct = "" } = props;

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    mobile: "",
    email: "",
    product: initialProduct,
    quantity: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Full Name is required.";
    }
    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile Number is required for WhatsApp communication.";
    } else if (formData.mobile.trim().length < 8) {
      newErrors.mobile = "Please enter a valid mobile number with country code.";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Please write your requirements or questions.";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (attemptedSubmit) {
      setErrors((prev) => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAttemptedSubmit(true);
    const formErrors = validate();

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setErrors({});
    const encodedMessage = getContactEnquiryMessage(formData);
    openWhatsApp(encodedMessage);
  };

  return React.createElement(
    "form",
    {
      onSubmit: handleSubmit,
      noValidate: true,
      className: "bg-white p-4 p-md-5 rounded-3 border border-light-subtle shadow-sm"
    },
    React.createElement(
      "div",
      { className: "mb-4 pb-2 border-bottom border-light-subtle" },
      React.createElement("h3", { className: "h4 fw-bold text-navy mb-1" }, "Direct WhatsApp Quotation Request"),
      React.createElement(
        "p",
        { className: "text-muted small mb-0" },
        "Fill in your requirements below. Your enquiry will format automatically and open in WhatsApp for instant submission."
      )
    ),

    // Row 1: Full Name & Company Name
    React.createElement(
      "div",
      { className: "row g-3 mb-3" },
      React.createElement(
        "div",
        { className: "col-12 col-md-6" },
        React.createElement(
          "label",
          { htmlFor: "name", className: "hv-form-label" },
          "Full Name",
          React.createElement("span", { className: "required" }, "*")
        ),
        React.createElement("input", {
          type: "text",
          id: "name",
          name: "name",
          value: formData.name,
          onChange: handleChange,
          placeholder: "e.g. Rajesh Kumar / John Doe",
          className: `hv-form-control ${errors.name ? "is-invalid border-danger" : ""}`
        }),
        errors.name &&
          React.createElement(
            "div",
            { className: "text-danger small mt-1 d-flex align-items-center gap-1" },
            React.createElement(AlertCircle, { size: 13 }),
            React.createElement("span", null, errors.name)
          )
      ),
      React.createElement(
        "div",
        { className: "col-12 col-md-6" },
        React.createElement(
          "label",
          { htmlFor: "company", className: "hv-form-label" },
          "Company Name",
          React.createElement("span", { className: "text-muted fw-normal ms-1" }, "(Optional)")
        ),
        React.createElement("input", {
          type: "text",
          id: "company",
          name: "company",
          value: formData.company,
          onChange: handleChange,
          placeholder: "e.g. Apex Industrial Solutions Ltd",
          className: "hv-form-control"
        })
      )
    ),

    // Row 2: Mobile Number & Email Address
    React.createElement(
      "div",
      { className: "row g-3 mb-3" },
      React.createElement(
        "div",
        { className: "col-12 col-md-6" },
        React.createElement(
          "label",
          { htmlFor: "mobile", className: "hv-form-label" },
          "Mobile Number (WhatsApp Enabled)",
          React.createElement("span", { className: "required" }, "*")
        ),
        React.createElement("input", {
          type: "tel",
          id: "mobile",
          name: "mobile",
          value: formData.mobile,
          onChange: handleChange,
          placeholder: "+91 98765 43210",
          className: `hv-form-control ${errors.mobile ? "is-invalid border-danger" : ""}`
        }),
        errors.mobile &&
          React.createElement(
            "div",
            { className: "text-danger small mt-1 d-flex align-items-center gap-1" },
            React.createElement(AlertCircle, { size: 13 }),
            React.createElement("span", null, errors.mobile)
          )
      ),
      React.createElement(
        "div",
        { className: "col-12 col-md-6" },
        React.createElement(
          "label",
          { htmlFor: "email", className: "hv-form-label" },
          "Email Address",
          React.createElement("span", { className: "text-muted fw-normal ms-1" }, "(Optional)")
        ),
        React.createElement("input", {
          type: "email",
          id: "email",
          name: "email",
          value: formData.email,
          onChange: handleChange,
          placeholder: "name@company.com",
          className: "hv-form-control"
        })
      )
    ),

    // Row 3: Product Interested In & Quantity Required
    React.createElement(
      "div",
      { className: "row g-3 mb-3" },
      React.createElement(
        "div",
        { className: "col-12 col-md-8" },
        React.createElement(
          "label",
          { htmlFor: "product", className: "hv-form-label" },
          "Product Interested In"
        ),
        React.createElement(
          "select",
          {
            id: "product",
            name: "product",
            value: formData.product,
            onChange: handleChange,
            className: "hv-form-control"
          },
          React.createElement("option", { value: "" }, "-- Select Product (or type in message) --"),
          products.map((p) =>
            React.createElement(
              "option",
              { key: p.id, value: p.name },
              `${p.name} (${p.categoryName})`
            )
          )
        )
      ),
      React.createElement(
        "div",
        { className: "col-12 col-md-4" },
        React.createElement(
          "label",
          { htmlFor: "quantity", className: "hv-form-label" },
          "Quantity Required",
          React.createElement("span", { className: "text-muted fw-normal ms-1" }, "(Optional)")
        ),
        React.createElement("input", {
          type: "text",
          id: "quantity",
          name: "quantity",
          value: formData.quantity,
          onChange: handleChange,
          placeholder: "e.g. 5 Units / Bulk Lot",
          className: "hv-form-control"
        })
      )
    ),

    // Row 4: Message / Requirements
    React.createElement(
      "div",
      { className: "mb-4" },
      React.createElement(
        "label",
        { htmlFor: "message", className: "hv-form-label" },
        "Message / Technical Requirements",
        React.createElement("span", { className: "required" }, "*")
      ),
      React.createElement("textarea", {
        id: "message",
        name: "message",
        rows: 4,
        value: formData.message,
        onChange: handleChange,
        placeholder: "Please mention required voltage/power ratings, brand preferences (if any), delivery location, and specific technical parameters...",
        className: `hv-form-control ${errors.message ? "is-invalid border-danger" : ""}`
      }),
      errors.message &&
        React.createElement(
          "div",
          { className: "text-danger small mt-1 d-flex align-items-center gap-1" },
          React.createElement(AlertCircle, { size: 13 }),
          React.createElement("span", null, errors.message)
        )
    ),

    // Submission Button & Explicit Mandatory Notice
    React.createElement(
      "div",
      null,
      React.createElement(
        "button",
        {
          type: "submit",
          className: "hv-btn hv-btn-whatsapp hv-btn-lg w-100 justify-content-center"
        },
        React.createElement(MessageCircle, { size: 20 }),
        React.createElement("span", null, "Submit Enquiry on WhatsApp")
      ),
      React.createElement(
        "p",
        {
          className: "text-muted text-center small mt-3 mb-0"
        },
        "You will be redirected to WhatsApp to send your enquiry."
      )
    )
  );
}

export default ContactForm;
