"use client";

import ScrollReveal from "./ScrollReveal";

const services = [
  {
    title: "Classic Manicure & Pedicure",
    description:
      "A refined experience that starts with a soothing soak and ends with flawless polish. Our classic treatments include cuticle care, shaping, exfoliation, and a relaxing hand or foot massage.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="var(--color-accent)" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
  },
  {
    title: "Gel & Acrylic Extensions",
    description:
      "From natural overlays to dramatic sculpted sets, our gel and acrylic extensions are built to last. We customize length, shape, and strength so your nails look stunning and feel comfortable.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="var(--color-accent)" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM12 2.25V4.5m5.834.166l-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243l-1.59-1.59" />
      </svg>
    ),
  },
  {
    title: "Custom Nail Art & Design",
    description:
      "Express yourself with bespoke nail art created by our skilled artists. Whether it's hand-painted florals, minimalist geometric lines, or crystal embellishments, we bring your vision to life.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="var(--color-accent)" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-28 lg:py-36"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto">
            <p
              className="text-sm uppercase font-medium mb-4"
              style={{
                letterSpacing: "0.15em",
                color: "var(--color-accent)",
              }}
            >
              Our Services
            </p>
            <h2
              className="font-heading font-semibold"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
                color: "var(--color-primary)",
              }}
            >
              What We Offer
            </h2>
            <p
              className="mt-6"
              style={{
                fontSize: "1.125rem",
                lineHeight: 1.8,
                color: "var(--color-text-muted)",
              }}
            >
              Every service at 109 Nails is an experience — thoughtfully
              designed for beauty, comfort, and lasting results.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={i * 150}>
              <div
                className="bg-white rounded-2xl p-8 lg:p-10 border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl h-full"
                style={{ borderColor: "#e5e5e5" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "var(--color-accent)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "#e5e5e5")
                }
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: "var(--color-surface)" }}
                >
                  {service.icon}
                </div>
                <h3
                  className="mt-6 font-semibold text-lg"
                  style={{ color: "var(--color-primary)" }}
                >
                  {service.title}
                </h3>
                <p
                  className="mt-4"
                  style={{
                    fontSize: "1rem",
                    lineHeight: 1.8,
                    color: "var(--color-text-muted)",
                  }}
                >
                  {service.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={500}>
          <div className="mt-16 text-center">
            <a
              href="#contact"
              className="inline-block rounded-full px-10 py-4 text-white text-sm uppercase tracking-[0.15em] font-medium transition-all duration-300 hover:scale-[1.03] hover:shadow-xl"
              style={{ backgroundColor: "var(--color-accent)" }}
            >
              Schedule an Appointment
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
