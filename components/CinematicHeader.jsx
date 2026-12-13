"use client";
import { useEffect, useRef } from "react";

export default function CinematicHeader({ title, subtitle, videoSrc, fallbackGradient }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <div style={{ position: "relative", height: "70vh", minHeight: 480, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 5vw" }}>
      <video
        ref={videoRef}
        src={videoSrc}
        playsInline
        muted
        loop
        autoPlay
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.7) contrast(1.05)" }}
      />
      <div style={{ position: "absolute", inset: 0, background: fallbackGradient || "radial-gradient(ellipse at 50% 60%, rgba(71,38,45,.6), var(--aubergine) 85%)", zIndex: 1 }} />
      <div style={{ position: "relative", zIndex: 2, maxWidth: 680 }}>
        <p className="eyebrow">Incandesce Atelier</p>
        <h1 style={{ fontSize: "clamp(46px,8vw,110px)", marginBottom: 18 }}>{title}</h1>
        <p style={{ color: "var(--taupe)", fontSize: 17, margin: "0 auto" }}>{subtitle}</p>
      </div>
    </div>
  );
}
