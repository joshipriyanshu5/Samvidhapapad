"use client";

import { useEffect, useRef } from "react";
import { Logo } from "./svg/Logo";

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const scrollY = window.scrollY;
      const elements = sectionRef.current.querySelectorAll("[data-parallax]");
      elements.forEach((el) => {
        const speed = parseFloat((el as HTMLElement).dataset.parallax || "0.3");
        (el as HTMLElement).style.transform = `translateY(${scrollY * speed}px)`;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0F1B3D 0%, #1E3A8A 40%, #1E2D5B 70%, #0F1B3D 100%)",
      }}
      aria-label="Hero section"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Floating circles */}
        <div
          className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-10 animate-float"
          style={{ background: "radial-gradient(circle, #F59E0B 0%, transparent 70%)" }}
          data-parallax="0.2"
        />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-8 animate-float-slow"
          style={{ background: "radial-gradient(circle, #2563EB 0%, transparent 70%)" }}
          data-parallax="0.15"
        />
        <div
          className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full opacity-5"
          style={{ background: "radial-gradient(circle, #E8C56D 0%, transparent 70%)" }}
          data-parallax="0.3"
        />

        {/* Rajasthani arch pattern */}
        <svg className="absolute bottom-0 left-0 right-0 w-full" height="120" viewBox="0 0 1440 120" preserveAspectRatio="none" fill="none">
          <path d="M0 120L0 80 Q120 20 240 80 Q360 20 480 80 Q600 20 720 80 Q840 20 960 80 Q1080 20 1200 80 Q1320 20 1440 80 L1440 120Z" fill="#FFF8E7" />
        </svg>

        {/* Decorative stars */}
        <svg className="absolute top-24 right-20 w-4 h-4 opacity-40 animate-pulse" viewBox="0 0 16 16">
          <polygon points="8,0 10,6 16,8 10,10 8,16 6,10 0,8 6,6" fill="#E8C56D" />
        </svg>
        <svg className="absolute top-40 left-1/4 w-3 h-3 opacity-30 animate-pulse" viewBox="0 0 16 16" style={{ animationDelay: "1s" }}>
          <polygon points="8,0 10,6 16,8 10,10 8,16 6,10 0,8 6,6" fill="#F59E0B" />
        </svg>
        <svg className="absolute bottom-40 right-1/3 w-5 h-5 opacity-25 animate-pulse" viewBox="0 0 16 16" style={{ animationDelay: "2s" }}>
          <polygon points="8,0 10,6 16,8 10,10 8,16 6,10 0,8 6,6" fill="#FBBF24" />
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-20">
        {/* Logo */}
        <div className="flex justify-center mb-8 animate-fade-in">
          <div className="animate-float-slow">
            <Logo size={100} className="drop-shadow-2xl" />
          </div>
        </div>

        {/* Tagline */}
        <p
          className="text-saffron text-sm sm:text-base tracking-[0.4em] uppercase mb-4 animate-fade-in-up opacity-0"
          style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
        >
          From the Heart of Rajasthan
        </p>

        {/* Main heading */}
        <h1
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-6 animate-fade-in-up opacity-0"
          style={{
            fontFamily: "Georgia, serif",
            animationDelay: "0.4s",
            animationFillMode: "forwards",
          }}
        >
          Handcrafted
          <br />
          <span className="gradient-gold">Premium Papad</span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up opacity-0"
          style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
        >
          Each papad is lovingly crafted using time-honored Rajasthani recipes,
          the finest natural ingredients, and generations of artisanal expertise.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up opacity-0"
          style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}
        >
          <a
            href="https://wa.me/919829480506?text=Hello%20Samvidha%20Papad!%20I%20would%20like%20to%20place%20an%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-premium group flex items-center gap-3 rounded-full bg-saffron px-8 py-4 text-lg font-bold text-royal-dark hover:bg-saffron-light transition-all duration-300 shadow-xl hover:shadow-saffron/40 animate-pulse-glow"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.49a.75.75 0 00.918.918l4.456-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.3 0-4.438-.764-6.147-2.053l-.43-.333-3.29 1.103 1.103-3.29-.333-.43A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            Order on WhatsApp
          </a>

          <a
            href="tel:+919829480506"
            className="btn-premium flex items-center gap-3 rounded-full border-2 border-white/30 px-8 py-4 text-lg font-medium text-white hover:bg-white/10 transition-all duration-300"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            Call Now
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          className="mt-16 animate-fade-in-up opacity-0"
          style={{ animationDelay: "1.2s", animationFillMode: "forwards" }}
        >
          <a href="#story" aria-label="Scroll to Our Story" className="inline-block">
            <div className="flex flex-col items-center gap-2 text-white/40 hover:text-saffron transition-colors duration-300">
              <span className="text-xs tracking-widest uppercase">Discover</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="animate-bounce">
                <path d="M10 4v12M4 10l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
