export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "var(--color-primary)" }}
    >
      {/* Background nail image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      {/* Dark overlay for text readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(35,30,28,0.45) 0%, rgba(35,30,28,0.65) 100%)",
        }}
      />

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
