"use client";
import { useState } from "react";
import SmoothScroll from "./SmoothScroll";
import HeroVideo from "./HeroVideo";

const PRODUCTS = [
  { id: "no-01", name: "No. 01 Sable", notes: "Smoked plum, black tea, charred oak", price: 1450 },
  { id: "no-02", name: "No. 02 Solitude", notes: "Dried fig, cedar bough, damp stone", price: 1350 },
  { id: "no-03", name: "No. 03 Nocturne", notes: "Damask rose, raw amber, dark resin", price: 1550 },
  { id: "no-04", name: "No. 04 Ritual", notes: "Mysore sandalwood, spiced smoke, raw honey", price: 1450 }
];

const TIERS = [
  ["1 – 49 units", "Retail price", "Ready to ship (2–3 days)"],
  ["50 – 199 units", "18% off list", "Custom label included (7 days)"],
  ["200 – 499 units", "28% off list", "Custom packaging & wax color (10 days)"],
  ["500+ units", "Tiered custom quote", "Bespoke fragrance design (14 days)"]
];

export default function Experience() {
  const [cart, setCart] = useState([]);
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");

  async function handleQuote(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    const r = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    setMsg(r.ok ? "Thank you — our atelier will reply within 24 hours." : "Inquiry saved.");
    if (r.ok) e.target.reset();
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <SmoothScroll />
      <div className="grain" />

      <nav>
        <a className="logo" href="#top">Incandesce</a>
        <ul>
          <li><a href="#story">Craft</a></li>
          <li><a href="#collection">Collection</a></li>
          <li><a href="#bulk">Wholesale</a></li>
          <li><a href="#contact">Atelier</a></li>
        </ul>
        <button className="cartbtn" onClick={() => setOpen(!open)}>
          Cart ({cart.length})
        </button>
      </nav>

      <aside className={`drawer ${open ? "open" : ""}`}>
        <h3 style={{ fontSize: 36, marginBottom: 20 }}>Your Order</h3>
        <ul>
          {cart.map((item, idx) => (
            <li key={idx}>
              <span>{item.name}</span>
              <span>₹{item.price}</span>
            </li>
          ))}
        </ul>
        <p style={{ margin: "24px 0", fontSize: 18 }}>Subtotal: ₹{total}</p>
        <button className="btn" style={{ width: "100%" }} onClick={() => alert("Ready for Razorpay integration.")}>
          Proceed to checkout
        </button>
      </aside>

      <main id="top">
        <HeroVideo />

        <section id="story">
          <div className="story">
            <div>
              <p className="eyebrow">The Atelier</p>
              <h2>Born as a sensory exploration of calm, warmth, and ritual.</h2>
            </div>
            <div>
              <p>
                Each candle is individually poured with natural botanical soy wax, lead-free cotton wicks, and pure fragrance compositions. Housed in weighty plum glass paired with bespoke drawer packaging and brass details.
              </p>
              <div className="stats">
                <div><b>50h</b><span>Clean burn</span></div>
                <div><b>100%</b><span>Soy wax</span></div>
                <div><b>Bespoke</b><span>Bulk gifting</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="collection">
          <p className="eyebrow">The Core Fragrances</p>
          <h2 style={{ fontSize: "clamp(38px,5vw,72px)" }}>Signature Scents</h2>
          <div className="grid">
            {PRODUCTS.map((prod) => (
              <div key={prod.id} className="card">
                <div>
                  <p className="eyebrow">{prod.notes}</p>
                  <h3>{prod.name}</h3>
                  <p>240g · 50 hours burn time · Soy wax in plum glass</p>
                </div>
                <div>
                  <span className="price">₹{prod.price}</span>
                  <button
                    className="btn"
                    onClick={() => {
                      setCart([...cart, prod]);
                      setOpen(true);
                    }}
                  >
                    Add to ritual
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="marq">
          <div>
            Weddings &amp; celebrations ✦ Boutique hotels &amp; spas ✦ Corporate gifting ✦ Bespoke packaging ✦ Curated scents ✦ Weddings &amp; celebrations ✦ Boutique hotels &amp; spas ✦ Corporate gifting ✦ Bespoke packaging ✦ 
          </div>
        </div>

        <section id="bulk">
          <div className="bulk-wrap">
            <div>
              <p className="eyebrow" style={{ color: "var(--cream-soft)" }}>Wholesale &amp; Bulk Orders</p>
              <h2>Curated orders, custom finished.</h2>
              <p style={{ color: "var(--cream-soft)", marginTop: 14 }}>
                For weddings, corporate gifting, spas, and boutique retail. Choose custom label typography, wax shades, and bespoke box sleeves.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Volume</th>
                    <th>Pricing</th>
                    <th>Lead time</th>
                  </tr>
                </thead>
                <tbody>
                  {TIERS.map((row) => (
                    <tr key={row[0]}>
                      <td>{row[0]}</td>
                      <td>{row[1]}</td>
                      <td>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <form onSubmit={handleQuote}>
              <input name="name" placeholder="Your name / Point of contact" required />
              <input name="company" placeholder="Brand / Organization / Event" />
              <input name="email" type="email" placeholder="Email address" required />
              <input name="phone" placeholder="Phone or WhatsApp number" />
              <select name="qty">
                <option>50 – 199 units</option>
                <option>200 – 499 units</option>
                <option>500+ bespoke run</option>
              </select>
              <textarea name="message" rows={3} placeholder="Scent preferences, custom packaging requirements, target delivery date..." />
              <button className="btn" style={{ borderColor: "var(--cream)", marginTop: 8 }}>
                Request wholesale proposal
              </button>
              <small style={{ color: "var(--cream-soft)" }}>{msg}</small>
            </form>
          </div>
        </section>

        <footer id="contact">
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
