"use client";

import { Logo } from "./svg/Logo";
import { DecorativeBorder } from "./svg/Illustrations";

export function Footer() {
  return (
    <footer
      className="relative pt-20 pb-8 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0A1628 0%, #1E3A8A 50%, #0F1B3D 100%)",
      }}
      role="contentinfo"
    >
      {/* Top decorative wave */}
      <div className="absolute top-0 left-0 right-0" aria-hidden="true">
        <svg width="100%" height="40" viewBox="0 0 1440 40" preserveAspectRatio="none" fill="none">
          <path d="M0 40V20Q180 0 360 20Q540 40 720 20Q900 0 1080 20Q1260 40 1440 20V40Z" fill="#E8C56D" opacity="0.1" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Logo size={48} />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-wider text-white" style={{ fontFamily: "Georgia, serif" }}>
                  SAMVIDHA
                </span>
                <span className="text-xs tracking-[0.3em] text-saffron" style={{ fontFamily: "Georgia, serif" }}>
                  PAPAD
                </span>
              </div>
            </div>
            <p className="text-white/50 leading-relaxed max-w-sm text-sm">
              Premium handcrafted papads from the heart of Jodhpur, Rajasthan.
              Made with the finest natural ingredients, time-honored recipes,
              and generations of artisanal expertise.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://wa.me/919829480506"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-600 transition-colors duration-300"
                aria-label="WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.49a.75.75 0 00.918.918l4.456-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.3 0-4.438-.764-6.147-2.053l-.43-.333-3.29 1.103 1.103-3.29-.333-.43A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
              </a>
              <a
                href="tel:+919829480506"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-royal-light transition-colors duration-300"
                aria-label="Call us"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4" style={{ fontFamily: "Georgia, serif" }}>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { href: "#home", label: "Home" },
                { href: "#story", label: "Our Story" },
                { href: "#products", label: "Products" },
                { href: "#process", label: "Our Process" },
                { href: "#quality", label: "Quality" },
                { href: "#contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/50 hover:text-saffron transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4" style={{ fontFamily: "Georgia, serif" }}>
              Our Products
            </h3>
            <ul className="space-y-3">
              {["Moong Papad", "Urad Papad", "Jeera Papad", "Black Pepper Papad", "Masala Papad", "Special Mix Papad"].map((product) => (
                <li key={product}>
                  <a
                    href="#products"
                    className="text-white/50 hover:text-saffron transition-colors duration-300 text-sm"
                  >
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="opacity-30 mb-8">
          <DecorativeBorder />
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-white/30 text-sm">
          <p>&copy; {new Date().getFullYear()} Samvidha Papad. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Crafted with
            <svg width="14" height="14" viewBox="0 0 14 14" fill="#F59E0B" className="mx-1">
              <path d="M7 12.5L1.5 7C0 5.5 0 3 1.5 1.5C3 0 5.5 0 7 1.5C8.5 0 11 0 12.5 1.5C14 3 14 5.5 12.5 7L7 12.5Z" />
            </svg>
            in Jodhpur, Rajasthan
          </p>
        </div>
      </div>
    </footer>
  );
}
