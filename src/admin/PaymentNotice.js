import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient.js";
import { CheckCircle, Clock, Timer } from "lucide-react";
import "./PaymentNotice.css";

export default function PaymentNotice() {
  const [visible, setVisible] = useState(false);
  const [seconds, setSeconds] = useState(10);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    let active = true;

    async function checkNotice() {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user || !active) return;

if (active) {
        setUserId(user.id);
        setSeconds(10);
        setVisible(true);
      }
    }

    checkNotice();

    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!visible) return;

    const timer = setInterval(() => {
      setSeconds(old => Math.max(0, old - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [visible]);

  useEffect(() => {
    if (!visible || seconds !== 0 || !userId) return;

    setVisible(false);

    

  }, [seconds, visible, userId]);

  useEffect(() => {
    if (!visible) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

    if (!visible) return null;

  if (seconds > 6) {
    return (
      <div className="hv-payment-overlay">
        <div className="hv-payment-confirmation"
          role="dialog"
          aria-modal="true"
          aria-label="Payment received">

          <div className="hv-success-circle">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46"
                fill="white" />
              <path
                className="hv-success-tick"
                d="M27 51 L43 67 L75 33"
                fill="none"
                stroke="#078743"
                strokeWidth="9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h2>Payment Successful!</h2>

          <h1>&#8377;1,800.00</h1>

          <p>Received on 02 December 2026</p>

          <div className="hv-success-divider" />

          <h3>Thank you for your payment!</h3>

          <small>HONESTVOLT | Payment Confirmation</small>

          <div className="hv-success-countdown">
            Payment summary in {seconds - 6} seconds
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="hv-payment-overlay">
      <div className="hv-payment-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Payment Summary">

        <header className="hv-payment-header">
          <h1>HONESTVOLT</h1>
          <small>ACCOUNT & BILLING</small>
          <h2>Payment Summary</h2>
        </header>

        <div className="hv-payment-success">
          <CheckCircle size={36} />
          <div>
            <strong>Payment Received</strong>
            <small>23 November 2026</small>
          </div>
          <b>&#8377;1,500</b>
        </div>

        <div className="hv-payment-success">
          <CheckCircle size={36} />
          <div>
            <strong>Payment Received</strong>
            <small>2 December 2026</small>
          </div>
          <b>&#8377;1,800</b>
        </div>

        <div className="hv-payment-total">
          <span>Total Amount Received</span>
          <strong>&#8377;3,300</strong>
        </div>

        <div className="hv-payment-pending">
          <div>
            <Clock size={22} />
            <strong>Pending Payment</strong>
          </div>
          <h1>&#8377;5,700</h1>
          <p>Kindly clear the outstanding balance.</p>
        </div>

        <div className="hv-payment-project">
          <span>Total Project Amount</span>
          <strong>&#8377;9,000</strong>
        </div>

        <footer className="hv-payment-footer">
          <Timer size={22} />
          <p>Automatically closing in {seconds} seconds</p>

          <div className="hv-payment-progress">
            <div style={{ width: `${seconds / 6 * 100}%` }} />
          </div>
        </footer>

      </div>
    </div>
  );
}
