"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function HeroVideo() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const v = videoRef.current;
    if (!v) return;

    v.addEventListener("loadedmetadata", () => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          if (v.duration) {
            v.currentTime = v.duration * self.progress;
          }
        }
      });
    });

    gsap.to(textRef.current, {
      y: -80,
      opacity: 0.2,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "50% top",
        scrub: true
      }
    });
  }, []);

  return (
    <div ref={containerRef} className="video-hero-wrap">
      <div className="video-sticky">
        <video
          ref={videoRef}
          src="/videos/hero.mp4"
          playsInline
          muted
          preload="auto"
        />
        <div className="video-overlay" />
        <div ref={textRef} className="hero-copy">
          <p className="eyebrow">The sensory state of light</p>
          <h1>Incandesce</h1>
          <p className="sub">
            Hand-poured olfactory candles in deep plum glass on raw chiseled stone.
          </p>
          <a
            className="btn"
            href="#collection"
            onClick={(e) => {
              e.preventDefault();
              window.__lenis?.scrollTo("#collection");
            }}
          >
            Explore the ritual
          </a>
        </div>
      </div>
    </div>
  );
}
