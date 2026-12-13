"use client";
import Link from "next/link";
import CinematicHeader from "@/components/CinematicHeader";
import SmoothScroll from "@/components/SmoothScroll";

export default function AboutPage() {
  return (
    <>
      <SmoothScroll />
      <div className="grain" />
      <nav>
        <Link className="logo" href="/">Incandesce</Link>
        <ul>
          <li><Link href="/shop">Shop</Link></li>
          <li><Link href="/bulk">Wholesale</Link></li>
          <li><Link href="/about" style={{ color: "var(--cream-soft)" }}>Craft</Link></li>
        </ul>
        <Link className="cartbtn" href="/shop">Explore</Link>
      </nav>

      <CinematicHeader
        title="The Philosophy"
        subtitle="Slow craft, pure botanical wax, and the quiet geometry of light."
        videoSrc="/videos/craft-header.mp4"
      />

      <main style={{ padding: "100px 5vw 140px", maxWidth: 900, margin: "0 auto" }}>
        <p className="eyebrow">The Sensory State</p>
        <h2 style={{ fontSize: "clamp(36px,5vw,68px)", marginBottom: 30 }}>
          Incandesce was born as a sensory exploration of calm, warmth, and ritual.
        </h2>
        <div style={{ color: "var(--taupe)", fontSize: 18, lineHeight: 1.85, display: "grid", gap: 24 }}>
          <p>
            Through deep plum tones, organic textures, editorial typography, and bespoke packaging, Incandesce transforms everyday spaces into moments of stillness. It is more than a fragrance brand; it is the sensory state of light.
          </p>
          <p>
            Every candle is hand-poured in small batches, cured for two weeks to achieve maximum olfactory depth, and inspected before packaging.
          </p>
        </div>

        <div style={{ marginTop: 80, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24, textAlign: "center" }}>
          <div className="card-media-placeholder" style={{ height: 260 }}>
            <span>[ Pouring Craft ]</span>
          </div>
          <div className="card-media-placeholder" style={{ height: 260 }}>
            <span>[ Packaging Studio ]</span>
          </div>
          <div className="card-media-placeholder" style={{ height: 260 }}>
            <span>[ Curing Vault ]</span>
          </div>
        </div>
      </main>
    </>
  );
}
