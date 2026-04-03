import ScrollReveal from "./ScrollReveal";

const reviews = [
  {
    text: "Absolutely love this place! The attention to detail is incredible, and my nails always come out looking perfect. The staff is so friendly and the studio feels like a little oasis on Clinton Street.",
    name: "Jessica M.",
    label: "Google Review",
  },
  {
    text: "109 Nails has been my go-to for over a year now. Their gel extensions last forever, and the nail art designs they create are truly one-of-a-kind. I always leave feeling like a million bucks.",
    name: "Rachel T.",
    label: "Google Review",
  },
  {
    text: "Found this gem while walking through the Lower East Side and I'm so glad I stopped in. Clean studio, talented artists, and reasonable prices for the quality you get. Highly recommend!",
    name: "Amanda L.",
    label: "Google Review",
  },
];

function Stars() {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className="w-4 h-4"
          fill="var(--color-accent)"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="py-28 lg:py-36"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Rating display */}
        <ScrollReveal>
          <div className="text-center">
            <p
              className="text-sm uppercase font-medium mb-4"
              style={{
                letterSpacing: "0.15em",
                color: "var(--color-accent)",
              }}
            >
              Reviews
            </p>
            <div
              className="font-heading font-bold"
              style={{
                fontSize: "6rem",
                lineHeight: 1,
                color: "var(--color-primary)",
              }}
            >
              4
            </div>
            <div className="flex justify-center gap-1.5 mt-4">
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
              className="mt-3 text-sm"
              style={{ color: "var(--color-text-muted)" }}
            >
              Rated on Google
            </p>
          </div>
        </ScrollReveal>

        {/* Review cards */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <ScrollReveal key={review.name} delay={i * 150}>
              <div className="bg-white rounded-2xl shadow-sm p-8 h-full flex flex-col">
                {/* Quote mark */}
                <svg
                  className="w-10 h-10 mb-4"
                  fill="var(--color-accent)"
                  opacity={0.2}
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11h4v10H0z" />
                </svg>
                <p
                  className="italic flex-grow"
                  style={{
                    fontSize: "1rem",
                    lineHeight: 1.8,
                    color: "var(--color-text-muted)",
                  }}
                >
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="mt-6 pt-6 border-t border-neutral-100">
                  <Stars />
                  <p
                    className="mt-2 font-semibold text-sm"
                    style={{ color: "var(--color-primary)" }}
                  >
                    {review.name}
                  </p>
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {review.label}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
