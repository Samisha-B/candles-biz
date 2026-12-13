"use client";
import { useState } from "react";
import Link from "next/link";
import CinematicHeader from "@/components/CinematicHeader";
import SmoothScroll from "@/components/SmoothScroll";

const TIERS = [
  ["50 – 199 units", "18% off list", "Custom label typography", "7 business days"],
  ["200 – 499 units", "28% off list", "Bespoke packaging sleeve & wax shade", "10 business days"],
  ["500+ units", "Tiered bespoke quote", "Custom scent design & branded brass lids", "14 business days"]
];

export default function BulkPage() {
  const [msg, setMsg] = useState("");

  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    const res = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    setMsg(res.ok ? "Thank you — our atelier will deliver your wholesale proposal within 24 hours." : "Inquiry saved.");
    if (res.ok) e.target.reset();
  }

  return (
    <>
      <SmoothScroll />
      <div className="grain" />
      <nav>
        <Link className="logo" href="/">Incandesce</Link>
        <ul>
          <li><Link href="/shop">Shop</Link></li>
          <li><Link href="/bulk" style={{ color: "var(--cream-soft)" }}>Wholesale</Link></li>
          <li><Link href="/about">Craft</Link></li>
        </ul>
        <Link className="cartbtn" href="/shop">View Shop</Link>
      </nav>

      <CinematicHeader
        title="Bespoke &amp; Wholesale"
        subtitle="Custom candles for luxury hospitality, celebrations, weddings, and executive gifting."
        videoSrc="/videos/bulk-header.mp4"
      />

      <main style={{ padding: "80px 5vw 120px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6vw", alignItems: "start" }}>
          <div>
            <p className="eyebrow">Wholesale Volume Tiers</p>
            <h2 style={{ fontSize: "clamp(36px,5vw,64px)", marginBottom: 20 }}>Elevate your event or space.</h2>
            <p style={{ color: "var(--taupe)", lineHeight: 1.8 }}>
              We collaborate with wedding planners, interior designers, and corporate partners to create custom fragrance rituals. Every order includes bespoke printing, quality testing, and hand-finished packaging.
            </p>

            <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 32 }}>
              <thead>
                <tr>
                  <th style={{ textAlign: "left", padding: "12px 0", color: "var(--cream-soft)", fontSize: 11, letterSpacing: ".2em" }}>TIER</th>
                  <th style={{ textAlign: "left", padding: "12px 0", color: "var(--cream-soft)", fontSize: 11, letterSpacing: ".2em" }}>SAVINGS</th>
                  <th style={{ textAlign: "left", padding: "12px 0", color: "var(--cream-soft)", fontSize: 11, letterSpacing: ".2em" }}>LEAD TIME</th>
                </tr>
              </thead>
              <tbody>
                {TIERS.map((t) => (
                  <tr key={t[0]} style={{ borderBottom: "1px solid rgba(235,222,206,.15)" }}>
                    <td style={{ padding: "16px 0", fontSize: 14 }}>{t[0]}</td>
                    <td style={{ padding: "16px 0", fontSize: 14, color: "var(--cream-soft)" }}>{t[1]}</td>
                    <td style={{ padding: "16px 0", fontSize: 14 }}>{t[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form onSubmit={submit} style={{ background: "rgba(71,38,45,.3)", border: "1px solid rgba(235,222,206,.15)", borderRadius: 16, padding: 36, display: "grid", gap: 16 }}>
            <h3 style={{ fontSize: 28 }}>Request Wholesale Proposal</h3>
            <input name="name" placeholder="Your Name / Event Coordinator" required style={{ background: "transparent", border: 0, borderBottom: "1px solid rgba(235,222,206,.25)", color: "var(--cream)", padding: "12px 0" }} />
            <input name="company" placeholder="Brand, Hotel, or Wedding Details" style={{ background: "transparent", border: 0, borderBottom: "1px solid rgba(235,222,206,.25)", color: "var(--cream)", padding: "12px 0" }} />
            <input name="email" type="email" placeholder="Email Address" required style={{ background: "transparent", border: 0, borderBottom: "1px solid rgba(235,222,206,.25)", color: "var(--cream)", padding: "12px 0" }} />
            <input name="phone" placeholder="Phone or WhatsApp Number" style={{ background: "transparent", border: 0, borderBottom: "1px solid rgba(235,222,206,.25)", color: "var(--cream)", padding: "12px 0" }} />
            <select name="qty" style={{ background: "var(--aubergine)", border: "1px solid rgba(235,222,206,.25)", color: "var(--cream)", padding: 12, borderRadius: 6 }}>
              <option>50 – 199 units</option>
              <option>200 – 499 units</option>
              <option>500+ bespoke run</option>
            </select>
            <textarea name="message" rows={3} placeholder="Scent preferences, custom packaging requirements, target date..." style={{ background: "transparent", border: 0, borderBottom: "1px solid rgba(235,222,206,.25)", color: "var(--cream)", padding: "12px 0" }} />
            <button className="btn" style={{ marginTop: 12 }}>Send Inquiry</button>
            <small style={{ color: "var(--cream-soft)" }}>{msg}</small>
          </form>
        </div>
      </main>
    </>
  );
}
