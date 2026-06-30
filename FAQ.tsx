"use client";

import { useState } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { DecorativeBorder } from "./svg/Illustrations";

const faqs = [
  {
    q: "What ingredients are used in Samvidha Papad?",
    a: "We use only the finest natural ingredients — premium lentils (moong dal, urad dal), pure spices (cumin, black pepper, red chili), rock salt, and asafoetida. Absolutely no artificial preservatives, colors, or flavors are used.",
  },
  {
    q: "How should I store the papads for maximum freshness?",
    a: "Store in a cool, dry place away from direct sunlight. Once opened, keep in an airtight container. Properly stored, our papads maintain their quality for several months.",
  },
  {
    q: "Do you offer wholesale and bulk pricing?",
    a: "Yes! We offer attractive wholesale pricing for restaurants, retailers, distributors, and caterers. Please contact us on WhatsApp at +91 9829480506 for bulk enquiries and special rates.",
  },
  {
    q: "How can I place an order?",
    a: "You can order directly through WhatsApp by clicking the 'Order Now' button on our website, or call us at +91 9829480506. We'll confirm your order and arrange delivery promptly.",
  },
  {
    q: "Do you deliver across India?",
    a: "Yes, we deliver our premium papads across India. Delivery times vary by location. For specific delivery information, please contact us directly.",
  },
  {
    q: "Are Samvidha Papads suitable for vegetarians?",
    a: "Absolutely! All Samvidha Papads are 100% vegetarian and made from pure plant-based ingredients. Many of our varieties are also suitable for vegan diets.",
  },
  {
    q: "What is the best way to cook Samvidha Papad?",
    a: "Our papads can be roasted on an open flame for a healthier option, deep-fried for extra crispiness, or even microwaved for quick preparation. Each method brings out a unique texture and flavor.",
  },
  {
    q: "How do I become a distributor or dealer?",
    a: "We welcome dealer and distributor partnerships across India. Please reach out to us on WhatsApp or call +91 9829480506 with your business details, and our team will get back to you.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-cream-dark/50 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group"
        aria-expanded={open}
      >
        <span className="text-base sm:text-lg font-semibold text-royal-dark pr-8 group-hover:text-royal transition-colors duration-300" style={{ fontFamily: "Georgia, serif" }}>
          {q}
        </span>
        <span
          className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border border-saffron/30 transition-all duration-300 ${
            open ? "bg-saffron text-white rotate-180" : "bg-transparent text-saffron"
          }`}
          aria-hidden="true"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M3 5L7 9L11 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ${
          open ? "max-h-96 opacity-100 pb-5" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-brown-light/70 leading-relaxed pr-12">
          {a}
        </p>
      </div>
    </div>
  );
}

export function FAQ() {
  return (
    <section className="relative py-24 sm:py-32 bg-white" aria-label="Frequently Asked Questions">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-saffron text-sm tracking-[0.3em] uppercase font-medium">FAQ</span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-royal-dark" style={{ fontFamily: "Georgia, serif" }}>
              Common Questions
            </h2>
            <div className="mt-6 mx-auto max-w-xs">
              <DecorativeBorder />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="premium-card p-6 sm:p-10">
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
