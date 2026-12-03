import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient.js";
import { CheckCircle, Clock, Timer } from "lucide-react";
import "./PaymentNotice.css";

const NOTICE_ID = "honestvolt-payment-dec-2026-v1";

export default function PaymentNotice() {
  const [visible, setVisible] = useState(false);
  const [seconds, setSeconds] = useState(15);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    let active = true;

    async function checkNotice() {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user || !active) return;

      const { data, error } = await supabase
        .from("payment_notice_views")
        .select("notice_id")
        .eq("user_id", user.id)
        .eq("notice_id", NOTICE_ID)
        .maybeSingle();

      if (!error && !data && active) {
        setUserId(user.id);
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

    supabase.from("payment_notice_views")
      .insert({
        user_id: userId,
        notice_id: NOTICE_ID
      })
      .then(({ error }) => {
        if (error && error.code !== "23505") {
          console.error("Payment notice:", error.message);
        }
      });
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
            <div style={{ width: `${seconds / 15 * 100}%` }} />
          </div>
        </footer>

      </div>
    </div>
  );
}
