import ScrollReveal from "./ScrollReveal";

export default function About() {
  return (
    <section id="about" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          {/* Text — 3 cols */}
          <div className="lg:col-span-3">
            <ScrollReveal>
              <p
                className="text-sm uppercase font-medium mb-4"
                style={{
                  letterSpacing: "0.15em",
                  color: "var(--color-accent)",
                }}
              >
                About Us
              </p>
              <h2
                className="font-heading font-semibold"
                style={{
                  fontSize: "clamp(2rem, 4vw, 2.75rem)",
                  letterSpacing: "-0.02em",
                  color: "var(--color-primary)",
                }}
              >
                Crafted with Care on Clinton Street
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <p
                className="mt-8"
                style={{
                  fontSize: "1.125rem",
                  lineHeight: 1.8,
                  color: "var(--color-text-muted)",
                }}
              >
                Nestled in the vibrant Lower East Side of Manhattan, 109 Nails
                was born from a simple belief: every person deserves a moment of
                quiet luxury. Our studio on Clinton Street is more than a salon
                — it&apos;s a retreat from the pace of New York City, a place
                where artistry and relaxation come together.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <p
                className="mt-6"
                style={{
                  fontSize: "1.125rem",
                  lineHeight: 1.8,
                  color: "var(--color-text-muted)",
                }}
              >
                With years of experience perfecting our craft, our team brings
                meticulous attention to detail and a genuine passion for nail
                artistry. From classic manicures to intricate custom designs, we
                treat every set of nails as a canvas. We use only premium,
                cruelty-free products because we believe beauty should never
                come at a cost.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={450}>
              <p
                className="mt-6"
                style={{
                  fontSize: "1.125rem",
                  lineHeight: 1.8,
                  color: "var(--color-text-muted)",
                }}
              >
                Whether you&apos;re a longtime local or just discovering our
                neighborhood, we invite you to experience the difference that
                care and craftsmanship make. At 109 Nails, you&apos;re not just
                a client — you&apos;re part of the family.
              </p>
            </ScrollReveal>
          </div>

          {/* Decorative — 2 cols */}
          <div className="lg:col-span-2 flex items-center justify-center">
            <ScrollReveal delay={300}>
              <div className="relative w-72 h-80">
                {/* Background shape */}
                <div
                  className="absolute inset-0 rounded-3xl"
                  style={{ backgroundColor: "var(--color-surface)" }}
                />
                {/* Accent circle */}
                <div
                  className="absolute -top-6 -right-6 w-24 h-24 rounded-full"
                  style={{
                    backgroundColor: "var(--color-accent)",
                    opacity: 0.15,
                  }}
                />
                {/* Rating display */}
                <div className="relative z-10 flex flex-col items-center justify-center h-full">
                  <div
                    className="font-heading font-bold"
                    style={{
                      fontSize: "5rem",
                      color: "var(--color-primary)",
                      lineHeight: 1,
                    }}
                  >
                    4.0
                  </div>
                  {/* Stars */}
                  <div className="flex gap-1 mt-4">
                    {[1, 2, 3, 4].map((i) => (
                      <svg
                        key={i}
                        className="w-6 h-6"
                        fill="var(--color-accent)"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <svg
                      className="w-6 h-6"
                      fill="var(--color-text-muted)"
                      opacity={0.3}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <p
                    className="mt-3 text-sm uppercase font-medium"
                    style={{
                      letterSpacing: "0.1em",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    Google Rating
                  </p>
                </div>
                {/* Bottom accent line */}
                <div
                  className="absolute bottom-6 left-8 right-8 h-[2px] rounded-full"
                  style={{
                    backgroundColor: "var(--color-accent)",
                    opacity: 0.3,
                  }}
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
