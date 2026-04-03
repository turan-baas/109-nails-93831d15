export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "var(--color-primary)" }}
    >
      {/* Background gradient mesh */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 animate-gradient"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, rgba(196,145,123,0.25) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(196,145,123,0.15) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(196,145,123,0.1) 0%, transparent 50%)",
            backgroundSize: "200% 200%",
          }}
        />
      </div>

      {/* Geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large circle */}
        <div
          className="absolute animate-float"
          style={{
            top: "10%",
            right: "10%",
            width: "350px",
            height: "350px",
            borderRadius: "50%",
            border: "1px solid rgba(196,145,123,0.2)",
          }}
        />
        {/* Small filled circle */}
        <div
          className="absolute animate-float-reverse"
          style={{
            bottom: "20%",
            left: "8%",
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            background: "rgba(196,145,123,0.1)",
          }}
        />
        {/* Diagonal line */}
        <div
          className="absolute"
          style={{
            top: "15%",
            left: "15%",
            width: "200px",
            height: "1px",
            background: "rgba(196,145,123,0.15)",
            transform: "rotate(-30deg)",
          }}
        />
        {/* Accent dot */}
        <div
          className="absolute animate-float"
          style={{
            top: "60%",
            right: "20%",
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            background: "var(--color-accent)",
            opacity: 0.6,
          }}
        />
        {/* Rotating square */}
        <div
          className="absolute animate-float-reverse"
          style={{
            top: "30%",
            left: "5%",
            width: "80px",
            height: "80px",
            border: "1px solid rgba(196,145,123,0.12)",
            transform: "rotate(45deg)",
          }}
        />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h1
          className="font-heading font-bold text-white leading-[0.95]"
          style={{
            fontSize: "clamp(2.75rem, 8vw, 5rem)",
            letterSpacing: "-0.04em",
          }}
        >
          109 <span style={{ color: "var(--color-accent)" }}>Nails</span>
        </h1>
        <p
          className="mt-8 text-white/70 font-body font-normal max-w-xl mx-auto"
          style={{ fontSize: "1.125rem", lineHeight: 1.8 }}
        >
          Premium nail artistry in the heart of New York City&apos;s
          Lower East Side. Where precision meets elegance.
        </p>
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5">
          <a
            href="#contact"
            className="rounded-full px-10 py-4 text-white text-sm uppercase tracking-[0.15em] font-medium transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:brightness-110"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            Book Your Visit
          </a>
          <a
            href="#services"
            className="rounded-full px-10 py-4 text-white/80 text-sm uppercase tracking-[0.15em] font-medium border border-white/20 transition-all duration-300 hover:border-white/50 hover:text-white"
          >
            Our Services
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background:
            "linear-gradient(to top, var(--color-bg), transparent)",
        }}
      />
    </section>
  );
}
