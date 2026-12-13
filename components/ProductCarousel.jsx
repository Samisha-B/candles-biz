"use client";
import { useState } from "react";

const CANDLES = [
  { id: "no-01", name: "No. 01 Sable", notes: "Smoked plum, charred oak", price: 1450, rot: -16, y: 38 },
  { id: "no-02", name: "No. 02 Solitude", notes: "Dried fig, cedar bough", price: 1350, rot: -8, y: 12 },
  { id: "no-03", name: "No. 03 Nocturne", notes: "Damask rose, raw amber", price: 1550, rot: 0, y: 0 },
  { id: "no-04", name: "No. 04 Ritual", notes: "Mysore sandalwood, spiced honey", price: 1450, rot: 8, y: 12 },
  { id: "no-05", name: "No. 05 Ethereal", notes: "Warm cardamom, vanilla smoke", price: 1500, rot: 16, y: 38 }
];

export default function ProductCarousel({ onAddToCart }) {
  const [activeIdx, setActiveIdx] = useState(2);

  return (
    <div className="carousel-stage">
      <div className="carousel-track">
        {CANDLES.map((candle, idx) => {
          const dist = idx - activeIdx;
          const isSelected = idx === activeIdx;
          const rotation = dist * 8;
          const yOffset = Math.abs(dist) * 22;
          const scale = isSelected ? 1.08 : 0.94;

          return (
            <div
              key={candle.id}
              className="carousel-card"
              style={{
                transform: `translateY(${yOffset}px) rotateZ(${rotation}deg) scale(${scale})`,
                zIndex: 10 - Math.abs(dist),
                opacity: Math.abs(dist) > 2 ? 0.35 : 1
              }}
              onClick={() => setActiveIdx(idx)}
            >
              <div className="card-media-placeholder">
                <span>[ {candle.name} ]</span>
              </div>
              <div style={{ marginTop: 14 }}>
                <p className="eyebrow" style={{ fontSize: 9, marginBottom: 8 }}>{candle.notes}</p>
                <h3 style={{ fontSize: 28 }}>{candle.name}</h3>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14 }}>
                  <span style={{ fontFamily: "var(--serif)", fontSize: 24 }}>₹{candle.price}</span>
                  <button
                    className="btn"
                    style={{ padding: "8px 18px", fontSize: 10 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(candle);
                    }}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <p style={{ color: "var(--taupe)", fontSize: 13, letterSpacing: ".1em" }}>
          Click or select a candle to rotate the carousel
        </p>
      </div>
    </div>
  );
}
