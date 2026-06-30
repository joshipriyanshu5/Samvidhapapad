"use client";

import { useState, useEffect } from "react";
import { Logo } from "./svg/Logo";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#story", label: "Our Story" },
  { href: "#products", label: "Products" },
  { href: "#process", label: "Process" },
  { href: "#quality", label: "Quality" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-dark shadow-2xl py-2"
          : "bg-transparent py-4"
      }`}
      role="banner"
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group" aria-label="Samvidha Papad - Home">
          <Logo size={40} className="transition-transform duration-300 group-hover:scale-110" />
          <div className="hidden sm:flex flex-col">
            <span className="text-lg font-bold tracking-wider text-white" style={{ fontFamily: "Georgia, serif" }}>
              SAMVIDHA
            </span>
            <span className="text-[10px] tracking-[0.3em] text-saffron" style={{ fontFamily: "Georgia, serif" }}>
              PAPAD
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/80 hover:text-saffron transition-colors duration-300 tracking-wide"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/919829480506?text=Hello%20Samvidha%20Papad!%20I%20would%20like%20to%20place%20an%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-premium rounded-full bg-saffron px-6 py-2.5 text-sm font-bold text-royal-dark hover:bg-saffron-light transition-all duration-300 shadow-lg hover:shadow-saffron/30"
          >
            Order Now
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden flex flex-col gap-1.5 p-2"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
              mobileOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
              mobileOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-0 top-0 bg-royal-dark/98 backdrop-blur-xl transition-all duration-500 flex flex-col items-center justify-center gap-8 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-6 right-6 p-2 text-white"
          aria-label="Close menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <Logo size={60} />

        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="text-2xl font-medium text-white/90 hover:text-saffron transition-colors duration-300 tracking-wider"
            style={{ fontFamily: "Georgia, serif" }}
          >
            {link.label}
          </a>
        ))}

        <a
          href="https://wa.me/919829480506?text=Hello%20Samvidha%20Papad!%20I%20would%20like%20to%20place%20an%20order."
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 btn-premium rounded-full bg-saffron px-10 py-3 text-lg font-bold text-royal-dark"
          onClick={() => setMobileOpen(false)}
        >
          Order Now
        </a>
      </div>
    </header>
  );
}
