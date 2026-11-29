import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import "./EmailMarketing.css";

export default function EmailMarketing() {
  const [customers, setCustomers] = useState([]);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [results, setResults] = useState({});

  async function loadCustomers() {
    const { data, error } = await supabase
      .from("customers")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) setStatus(error.message);
    else setCustomers(data || []);
  }

  useEffect(() => {
    loadCustomers();
  }, []);

  async function addCustomer(e) {
    e.preventDefault();

    const { error } = await supabase
      .from("customers")
      .insert({
        email: email.trim().toLowerCase(),
        consent
      });

    if (error) {
      setStatus(error.message);
      return;
    }

    setEmail("");
    setConsent(false);
    setStatus("Customer added successfully.");
    loadCustomers();
  }

  async function unsubscribe(customer) {
    const { error } = await supabase
      .from("customers")
      .update({ consent: false })
      .eq("id", customer.id);

    if (error) setStatus(error.message);
    else loadCustomers();
  }

  async function sendCustomer(customer) {
    if (busy || !customer.consent) return;

    if (!window.confirm("Send product update to " + customer.email + "?")) {
      return;
    }

    setBusy(true);
    setStatus("Sending email...");

    try {
      const { data } = await supabase.auth.getSession();

      if (!data.session) {
        throw new Error("Please log in again.");
      }

      const response = await fetch(
        "/.netlify/functions/send-email",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + data.session.access_token
          },
          body: JSON.stringify({
            recipient: customer.email
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error);
      }

      setResults(prev => ({
        ...prev,
        [customer.id]: "Sent"
      }));

      setStatus(
        result.historySaved
          ? "Email accepted by Gmail."
          : "Email accepted, but history could not be saved."
      );

    } catch (error) {
      setResults(prev => ({
        ...prev,
        [customer.id]: "Failed"
      }));

      setStatus(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="hv-email-panel">
      <h1>Customer Email Marketing</h1>
      <p>Send automatic product availability updates.</p>

      <div className="hv-email-stats">
        <div>
          Total Customers
          <strong>{customers.length}</strong>
        </div>
        <div>
          Subscribed
          <strong>
            {customers.filter(c => c.consent).length}
          </strong>
        </div>
      </div>

      {status && (
        <div className="hv-email-status">{status}</div>
      )}

      <form className="hv-email-card" onSubmit={addCustomer}>
        <h2>Add Customer Email</h2>

        <input
          type="email"
          required
          placeholder="Enter customer email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <label>
          <input
            type="checkbox"
            checked={consent}
            onChange={e => setConsent(e.target.checked)}
          />
          {" "}Customer has agreed to receive product updates
        </label>

        <br />
        <button type="submit">Add Email</button>
      </form>

      <div className="hv-email-card">
        <h2>Automatic Email Content</h2>
        <p>Company introduction</p>
        <p>Current available products from Supabase</p>
        <p>Product catalogue links</p>
        <p>Website and WhatsApp contact details</p>
        <strong>No manual message writing required.</strong>
      </div>

      <div className="hv-email-card">
        <h2>Customer Emails</h2>

        {customers.map(c => (
          <div className="hv-email-row" key={c.id}>
            <div>
              <strong>{c.email}</strong>
              <p>
                {c.consent ? "Subscribed" : "Unsubscribed"}
              </p>
              <small>{results[c.id] || "Ready"}</small>
            </div>

            <div>
              <button
                disabled={busy || !c.consent}
                onClick={() => sendCustomer(c)}
              >
                Send Email
              </button>

              {" "}

              <button
                disabled={busy || !c.consent}
                onClick={() => unsubscribe(c)}
              >
                Unsubscribe
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
