"use client";

import { ScrollReveal } from "./ScrollReveal";
import { PapadIllustration, DecorativeBorder } from "./svg/Illustrations";

const products = [
  {
    name: "Moong Papad",
    variant: "moong" as const,
    description: "Delicate, golden papads made from premium moong dal. Light, crispy, and perfect with every meal.",
    ingredients: "Moong Dal, Salt, Black Pepper, Asafoetida",
    badge: "Bestseller",
  },
  {
    name: "Urad Papad",
    variant: "urad" as const,
    description: "Classic urad dal papads with a rich, robust flavor. The quintessential Indian accompaniment.",
    ingredients: "Urad Dal, Salt, Cumin, Asafoetida",
    badge: "Classic",
  },
  {
    name: "Jeera Papad",
    variant: "jeera" as const,
    description: "Aromatic papads infused with whole cumin seeds. A burst of earthy, warm flavors in every bite.",
    ingredients: "Urad Dal, Cumin Seeds, Salt, Spices",
    badge: "Popular",
  },
  {
    name: "Black Pepper Papad",
    variant: "blackpepper" as const,
    description: "Bold and peppery with crushed black pepper. For those who appreciate a sophisticated heat.",
    ingredients: "Moong Dal, Black Pepper, Salt, Spices",
    badge: "Premium",
  },
  {
    name: "Masala Papad",
    variant: "masala" as const,
    description: "A fiery blend of red chili and traditional spices. The perfect choice for lovers of bold Rajasthani flavor.",
    ingredients: "Urad Dal, Red Chili, Coriander, Cumin, Salt",
    badge: "Spicy",
  },
  {
    name: "Special Mix Papad",
    variant: "special" as const,
    description: "Our chef's exclusive blend combining the finest ingredients for a unique, unforgettable taste experience.",
    ingredients: "Mixed Dals, Premium Spice Blend, Salt",
    badge: "Exclusive",
  },
];

export function Products() {
  return (
    <section
      id="products"
      className="relative py-24 sm:py-32 bg-cream texture-overlay"
      aria-label="Our Products"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-saffron text-sm tracking-[0.3em] uppercase font-medium">Our Collection</span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-royal-dark" style={{ fontFamily: "Georgia, serif" }}>
              Premium Papads
            </h2>
            <p className="mt-4 text-brown-light/70 max-w-2xl mx-auto text-lg">
              Discover our exquisite range of handcrafted papads, each made with the finest natural ingredients and traditional recipes.
            </p>
            <div className="mt-6 mx-auto max-w-xs">
              <DecorativeBorder />
            </div>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <article className="premium-card overflow-hidden group h-full flex flex-col">
                {/* Product image area */}
                <div className="relative pt-8 pb-4 px-8 bg-gradient-to-b from-white to-cream-dark/30 flex items-center justify-center">
                  <div className="transition-transform duration-700 group-hover:scale-110 group-hover:rotate-3">
                    <PapadIllustration variant={product.variant} className="w-40 h-40 mx-auto" />
                  </div>

                  {/* Badge */}
                  <span className="absolute top-4 right-4 text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-royal/10 text-royal">
                    {product.badge}
                  </span>
                </div>

                {/* Product info */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-royal-dark mb-2" style={{ fontFamily: "Georgia, serif" }}>
                    {product.name}
                  </h3>

                  <p className="text-brown-light/70 text-sm leading-relaxed mb-3 flex-1">
                    {product.description}
                  </p>

                  <p className="text-xs text-brown-light/50 mb-4">
                    <span className="font-medium text-brown-light/70">Ingredients:</span> {product.ingredients}
                  </p>

                  {/* CTA */}
                  <a
                    href={`https://wa.me/919829480506?text=Hello!%20I%20would%20like%20to%20order%20${encodeURIComponent(product.name)}%20from%20Samvidha%20Papad.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-premium w-full text-center rounded-xl bg-royal py-3 px-4 text-sm font-bold text-white hover:bg-royal-light transition-all duration-300 shadow-md hover:shadow-xl flex items-center justify-center gap-2"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.49a.75.75 0 00.918.918l4.456-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.3 0-4.438-.764-6.147-2.053l-.43-.333-3.29 1.103 1.103-3.29-.333-.43A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                    </svg>
                    Order on WhatsApp
                  </a>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Wholesale CTA */}
        <ScrollReveal delay={300}>
          <div className="mt-16 text-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-8 rounded-3xl bg-white shadow-lg">
              <div className="text-left">
                <h3 className="text-xl font-bold text-royal-dark" style={{ fontFamily: "Georgia, serif" }}>
                  Bulk & Wholesale Orders
                </h3>
                <p className="text-brown-light/70 text-sm mt-1">
                  Special pricing for restaurants, retailers, and distributors.
                </p>
              </div>
              <a
                href="https://wa.me/919829480506?text=Hello!%20I%20am%20interested%20in%20wholesale%20pricing%20for%20Samvidha%20Papad."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium rounded-full bg-saffron px-8 py-3 text-sm font-bold text-royal-dark hover:bg-saffron-light transition-all duration-300 whitespace-nowrap"
              >
                Enquire Now
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
