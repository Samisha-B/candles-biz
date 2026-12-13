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
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    let trigger = null;

    const initScrub = () => {
      video.pause();
      if (trigger) trigger.kill();

      trigger = ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        scrub: 1, // Smooth dampening
        onUpdate: (self) => {
          if (video.duration) {
            const targetTime = video.duration * self.progress;
            // Use fastSeek if available, else assign currentTime
            if ("fastSeek" in video) {
              video.fastSeek(targetTime);
            } else {
              video.currentTime = targetTime;
            }
          }
        }
      });
    };

    // If metadata is already cached, initialize immediately; otherwise wait for event
    if (video.readyState >= 1) {
      initScrub();
    } else {
      video.addEventListener("loadedmetadata", initScrub, { once: true });
    }

    gsap.to(textRef.current, {
      y: -100,
      opacity: 0,
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "40% top",
        scrub: true
      }
    });

    return () => {
      if (trigger) trigger.kill();
      video.removeEventListener("loadedmetadata", initScrub);
    };
  }, []);

  return (
    <div ref={containerRef} className="video-hero-wrap">
      <div className="video-sticky">
        <video
          ref={videoRef}
          src="/videos/hero.mp4"
          playsInline
          muted
          loop
          autoPlay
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
