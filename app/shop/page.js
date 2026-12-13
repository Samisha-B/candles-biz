"use client";
import { useState } from "react";
import Link from "next/link";
import CinematicHeader from "@/components/CinematicHeader";
import SmoothScroll from "@/components/SmoothScroll";

const CATALOG = [
  { id: "sable", name: "No. 01 Sable", notes: "Smoked plum, black tea, charred oak", price: 1450, burn: "50h" },
  { id: "solitude", name: "No. 02 Solitude", notes: "Dried fig, cedar bough, damp stone", price: 1350, burn: "50h" },
  { id: "nocturne", name: "No. 03 Nocturne", notes: "Damask rose, raw amber, dark resin", price: 1550, burn: "50h" },
  { id: "ritual", name: "No. 04 Ritual", notes: "Mysore sandalwood, spiced smoke, raw honey", price: 1450, burn: "50h" },
  { id: "ethereal", name: "No. 05 Ethereal", notes: "Warm cardamom, vanilla smoke", price: 1500, burn: "50h" },
  { id: "amber-flame", name: "Trio Discovery Box", notes: "3 x 90g candles in bespoke sliding drawer", price: 3200, burn: "70h total" }
];

export default function ShopPage() {
  const [cart, setCart] = useState([]);
  const [open, setOpen] = useState(false);

  return (
    <>
      <SmoothScroll />
      <div className="grain" />
      <nav>
        <Link className="logo" href="/">Incandesce</Link>
        <ul>
          <li><Link href="/shop" style={{ color: "var(--cream-soft)" }}>Shop</Link></li>
          <li><Link href="/bulk">Wholesale</Link></li>
          <li><Link href="/about">Craft</Link></li>
        </ul>
        <button className="cartbtn" onClick={() => setOpen(!open)}>Cart ({cart.length})</button>
      </nav>

      <CinematicHeader
        title="The Collection"
        subtitle="Botanical wax formulations in weighty plum glass jars."
        videoSrc="/videos/shop-header.mp4"
      />

      <main style={{ padding: "80px 5vw 120px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 36 }}>
          {CATALOG.map((item) => (
            <div key={item.id} style={{ background: "rgba(71,38,45,.2)", border: "1px solid rgba(235,222,206,.1)", borderRadius: 16, padding: 28, display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 400 }}>
              <div className="card-media-placeholder" style={{ height: 220 }}>
                <span>[ {item.name} Image ]</span>
              </div>
              <div style={{ marginTop: 20 }}>
                <p className="eyebrow" style={{ fontSize: 9 }}>{item.notes}</p>
                <h3 style={{ fontSize: 30 }}>{item.name}</h3>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
                  <span style={{ fontFamily: "var(--serif)", fontSize: 26 }}>₹{item.price}</span>
                  <button className="btn" onClick={() => { setCart([...cart, item]); setOpen(true); }}>Add to cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <aside className={`drawer ${open ? "open" : ""}`}>
        <h3 style={{ fontSize: 34, marginBottom: 20 }}>Your Order</h3>
        <ul>
          {cart.map((c, i) => (
            <li key={i}><span>{c.name}</span><span>₹{c.price}</span></li>
          ))}
        </ul>
        <button className="btn" style={{ width: "100%", marginTop: 24 }} onClick={() => alert("Checkout connects here.")}>
          Checkout
        </button>
      </aside>
    </>
  );
}
