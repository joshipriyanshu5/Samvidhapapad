"use client";

import { ScrollReveal } from "./ScrollReveal";
import { DecorativeBorder } from "./svg/Illustrations";

export function OurStory() {
  return (
    <section id="story" className="relative py-24 sm:py-32 bg-cream texture-overlay" aria-label="Our Story">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-saffron text-sm tracking-[0.3em] uppercase font-medium">Our Heritage</span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-royal-dark" style={{ fontFamily: "Georgia, serif" }}>
              The Samvidha Story
            </h2>
            <div className="mt-6 mx-auto max-w-xs">
              <DecorativeBorder />
            </div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Illustration side */}
          <ScrollReveal delay={200}>
            <div className="relative flex items-center justify-center">
              <div className="relative">
                {/* Mehrangarh Fort inspired illustration */}
                <svg width="400" height="360" viewBox="0 0 400 360" fill="none" className="w-full max-w-md mx-auto" aria-label="Rajasthani heritage illustration" role="img">
                  {/* Background golden glow */}
                  <circle cx="200" cy="180" r="150" fill="#F59E0B" opacity="0.06" />

                  {/* Fort outline */}
                  <rect x="100" y="120" width="200" height="160" rx="2" fill="#FFF8E7" stroke="#C5993A" strokeWidth="1.5" />

                  {/* Fort battlements */}
                  <rect x="100" y="110" width="25" height="20" fill="#FFF8E7" stroke="#C5993A" strokeWidth="1" />
                  <rect x="140" y="110" width="25" height="20" fill="#FFF8E7" stroke="#C5993A" strokeWidth="1" />
                  <rect x="180" y="110" width="25" height="20" fill="#FFF8E7" stroke="#C5993A" strokeWidth="1" />
                  <rect x="220" y="110" width="25" height="20" fill="#FFF8E7" stroke="#C5993A" strokeWidth="1" />
                  <rect x="260" y="110" width="25" height="20" fill="#FFF8E7" stroke="#C5993A" strokeWidth="1" />

                  {/* Central arch door */}
                  <path d="M175 280V200Q175 175 200 175Q225 175 225 200V280" stroke="#C5993A" strokeWidth="1.5" fill="#E8C56D" opacity="0.3" />

                  {/* Side arched windows */}
                  <path d="M125 200V180Q125 165 140 165Q155 165 155 180V200" stroke="#C5993A" strokeWidth="1" fill="none" />
                  <path d="M245 200V180Q245 165 260 165Q275 165 275 180V200" stroke="#C5993A" strokeWidth="1" fill="none" />

                  {/* Jharokha windows */}
                  <path d="M125 240V220Q125 208 140 208Q155 208 155 220V240" stroke="#C5993A" strokeWidth="1" fill="none" />
                  <path d="M245 240V220Q245 208 260 208Q275 208 275 220V240" stroke="#C5993A" strokeWidth="1" fill="none" />

                  {/* Sun above fort */}
                  <circle cx="200" cy="70" r="25" fill="#F59E0B" opacity="0.2" />
                  <circle cx="200" cy="70" r="15" fill="#F59E0B" opacity="0.3" />
                  <circle cx="200" cy="70" r="8" fill="#F59E0B" opacity="0.5" />

                  {/* Sun rays */}
                  {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
                    <line
                      key={angle}
                      x1="200"
                      y1="40"
                      x2="200"
                      y2="35"
                      stroke="#F59E0B"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      opacity="0.3"
                      transform={`rotate(${angle}, 200, 70)`}
                    />
                  ))}

                  {/* Desert ground */}
                  <path d="M50 290 Q125 275 200 285 Q275 295 350 280 L350 330 Q275 340 200 335 Q125 330 50 340Z" fill="#E8C56D" opacity="0.2" />

                  {/* Decorative border at bottom */}
                  <path d="M80 320 Q140 310 200 315 Q260 320 320 310" stroke="#C5993A" strokeWidth="0.8" fill="none" opacity="0.4" />

                  {/* Small flag */}
                  <line x1="200" y1="110" x2="200" y2="90" stroke="#C5993A" strokeWidth="1.5" />
                  <path d="M200 90L215 97L200 104Z" fill="#F59E0B" opacity="0.5" />
                </svg>
              </div>
            </div>
          </ScrollReveal>

          {/* Text content */}
          <ScrollReveal delay={400}>
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-saffron/10 border border-saffron/20">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <polygon points="8,1 10,6 16,6.5 11,10 12.5,16 8,12.5 3.5,16 5,10 0,6.5 6,6" fill="#F59E0B" />
                </svg>
                <span className="text-sm text-saffron-dark font-medium">Jodhpur, Rajasthan</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-brown" style={{ fontFamily: "Georgia, serif" }}>
                A Legacy of Taste,
                <br />
                <span className="text-royal">Crafted with Love</span>
              </h3>

              <p className="text-brown-light/80 leading-relaxed text-lg">
                Nestled in the royal city of Jodhpur — the magnificent Blue City of Rajasthan
                — Samvidha Papad carries forward a rich tradition of artisanal papad-making
                that has been perfected over generations.
              </p>

              <p className="text-brown-light/80 leading-relaxed">
                Every papad we craft tells a story of patience, purity, and passion.
                Our skilled artisans hand-roll each papad using time-honored techniques,
                ensuring that the authentic flavors of Rajasthani cuisine reach your table
                in their most pristine form.
              </p>

              <p className="text-brown-light/80 leading-relaxed">
                From selecting the finest lentils and spices to the careful sun-drying process
                under the golden Thar Desert sun, we maintain an unwavering commitment to quality
                that defines the Samvidha standard of excellence.
              </p>

              <div className="flex flex-wrap gap-6 pt-4">
                <div className="text-center">
                  <span className="block text-3xl font-bold text-royal" style={{ fontFamily: "Georgia, serif" }}>100%</span>
                  <span className="text-sm text-brown-light/60">Handcrafted</span>
                </div>
                <div className="text-center">
                  <span className="block text-3xl font-bold text-saffron" style={{ fontFamily: "Georgia, serif" }}>Natural</span>
                  <span className="text-sm text-brown-light/60">Ingredients</span>
                </div>
                <div className="text-center">
                  <span className="block text-3xl font-bold text-royal" style={{ fontFamily: "Georgia, serif" }}>Zero</span>
                  <span className="text-sm text-brown-light/60">Preservatives</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
