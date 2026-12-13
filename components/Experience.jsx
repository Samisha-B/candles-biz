"use client";
import { useState } from "react";
import Link from "next/link";
import SmoothScroll from "@/components/SmoothScroll";
import HeroVideo from "@/components/HeroVideo";
import ProductCarousel from "@/components/ProductCarousel";

export default function Experience() {
  const [cart, setCart] = useState([]);
  const [open, setOpen] = useState(false);

  const add = (c) => {
    setCart([...cart, c]);
    setOpen(true);
  };

  const total = cart.reduce((a, b) => a + b.price, 0);

  return (
    <>
      <SmoothScroll />
      <div className="grain" />

      <nav>
        <Link className="logo" href="/">Incandesce</Link>
        <ul>
          <li><Link href="/shop">Shop</Link></li>
          <li><Link href="/bulk">Wholesale</Link></li>
          <li><Link href="/about">Craft</Link></li>
        </ul>
        <button className="cartbtn" onClick={() => setOpen(!open)}>
          Cart ({cart.length})
        </button>
      </nav>

      <aside className={`drawer ${open ? "open" : ""}`}>
        <h3 style={{ fontSize: 34, marginBottom: 20 }}>Your Ritual</h3>
        <ul>
          {cart.map((c, i) => (
            <li key={i}>
              <span>{c.name}</span>
              <span>₹{c.price}</span>
            </li>
          ))}
        </ul>
        <p style={{ margin: "24px 0", fontSize: 17 }}>Subtotal: ₹{total}</p>
        <button className="btn" style={{ width: "100%" }} onClick={() => alert("Razorpay checkout connects here.")}>
          Checkout
        </button>
      </aside>

      <main id="top">
        <HeroVideo />

        <section style={{ padding: "120px 5vw 40px", textAlign: "center" }}>
          <p className="eyebrow">Curated Formulations</p>
          <h2 style={{ fontSize: "clamp(38px,6vw,84px)" }}>Explore the Sensory States</h2>
          <p style={{ color: "var(--taupe)", maxWidth: 520, margin: "16px auto 0" }}>
            Each fragrance is balanced in small batches with fine botanical oils and pure soy wax.
          </p>
        </section>

        <ProductCarousel onAddToCart={add} />

        <section style={{ padding: "80px 5vw 120px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 30, textAlign: "center" }}>
            <div style={{ padding: 36, background: "rgba(71,38,45,.2)", borderRadius: 16, border: "1px solid rgba(235,222,206,.08)" }}>
              <p className="eyebrow">50 Hours</p>
              <h3 style={{ fontSize: 26, margin: "8px 0 12px" }}>Clean Slow Burn</h3>
              <p style={{ color: "var(--taupe)", fontSize: 14 }}>Cotton wicks, zero phthalates, perfectly even throw.</p>
            </div>
            <div style={{ padding: 36, background: "rgba(71,38,45,.2)", borderRadius: 16, border: "1px solid rgba(235,222,206,.08)" }}>
              <p className="eyebrow">Bespoke</p>
              <h3 style={{ fontSize: 26, margin: "8px 0 12px" }}>Wholesale &amp; Bulk</h3>
              <p style={{ color: "var(--taupe)", fontSize: 14 }}>Custom label typography, wax hues, and packaging for weddings and hotels.</p>
            </div>
            <div style={{ padding: 36, background: "rgba(71,38,45,.2)", borderRadius: 16, border: "1px solid rgba(235,222,206,.08)" }}>
              <p className="eyebrow">Weighty</p>
              <h3 style={{ fontSize: 26, margin: "8px 0 12px" }}>Plum Glass &amp; Brass</h3>
              <p style={{ color: "var(--taupe)", fontSize: 14 }}>Designed to be repurposed as a keepsake long after the flame fades.</p>
            </div>
          </div>
        </section>

        <footer>
          <div>
            <h3>Incandesce</h3>
            <p>Nagpur, Maharashtra · atelier@incandesce.in</p>
          </div>
          <p>© 2026 Incandesce Atelier. All rights reserved.</p>
        </footer>
      </main>
    </>
  );
}
