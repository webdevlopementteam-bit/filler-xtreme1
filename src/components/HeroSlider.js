"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    eyebrow: "Flagship · Filler Masterbatch Machine",
    title: <>Filler Masterbatch Machine <span>Manufacturer in India</span></>,
    text: "Complete kneader-based compounding & pelletizing lines for CaCO₃, talc and sodium filler masterbatch, from 25 to 1,200 kg/hr.",
  },
  {
    eyebrow: "High Dispersion · Uniform Granules",
    title: <>Compounding Lines for <span>Filler &amp; Masterbatches</span></>,
    text: "For LLDPE, LDPE, HDPE, PP, PVC, TPR, EVA, PBAT, PLA and corn starch. Each line is configured to your formulation and output.",
  },
  {
    eyebrow: "Since 1982 · Kneader House",
    title: <>Four Decades of <span>Kneader Engineering</span></>,
    text: "Dispersion kneaders, die face cutters and shredders built in New Delhi and running in plants across 11+ countries.",
  },
];

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Featured" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <video className="hero-video" poster="/hero-poster.webp" autoPlay muted loop playsInline preload="auto" aria-hidden="true">
        <source src="/hero.webm" type="video/webm" />
        <source src="/hero.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay" />
      {slides.map((s, n) => (
        <div key={n} className={`hero-slide ${n === i ? "is-active" : ""}`} aria-hidden={n !== i}>
          <div className="wrap hero-content">
            <p className="hero-eyebrow">{s.eyebrow}</p>
            {n === 0 ? <h1>{s.title}</h1> : <h2 className="h1">{s.title}</h2>}
            <p className="hero-text">{s.text}</p>
            <div className="hero-actions">
              <Link href="/products/filler-masterbatch-machine" className="btn btn-red" tabIndex={n === i ? 0 : -1}>View More</Link>
              <button className="btn btn-ghost" data-inquire="Filler Masterbatch Machine" tabIndex={n === i ? 0 : -1}>Contact Us Now</button>
            </div>
          </div>
        </div>
      ))}
      <div className="hero-dots">
        {slides.map((_, n) => (
          <button key={n} className={n === i ? "is-active" : ""} onClick={() => setI(n)} aria-label={`Show slide ${n + 1}`} />
        ))}
      </div>
    </section>
  );
}
