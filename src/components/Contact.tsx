"use client";

import ScrollReveal from "./ScrollReveal";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-28 lg:py-36"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-20">
            <p
              className="text-sm uppercase font-medium mb-4"
              style={{
                letterSpacing: "0.15em",
                color: "var(--color-accent)",
              }}
            >
              Contact
            </p>
            <h2
              className="font-heading font-semibold"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
                color: "var(--color-primary)",
              }}
            >
              Get in Touch
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left — Info + Form */}
          <div>
            <ScrollReveal>
              <div className="space-y-6 mb-12">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                    style={{ backgroundColor: "rgba(196,145,123,0.1)" }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="var(--color-accent)" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium uppercase tracking-wider mb-1" style={{ color: "var(--color-text-muted)" }}>Phone</p>
                    <a
                      href="tel:+16467056216"
                      className="text-lg font-medium transition-colors duration-200"
                      style={{ color: "var(--color-primary)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-primary)")}
                    >
                      (646) 705-6216
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                    style={{ backgroundColor: "rgba(196,145,123,0.1)" }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="var(--color-accent)" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium uppercase tracking-wider mb-1" style={{ color: "var(--color-text-muted)" }}>Address</p>
                    <p className="text-lg font-medium" style={{ color: "var(--color-primary)" }}>
                      99 Clinton St Frnt 1
                    </p>
                    <p style={{ color: "var(--color-text-muted)" }}>
                      New York, NY 10002
                    </p>
                  </div>
                </div>

                {/* Google Maps */}
                <a
                  href="https://www.google.com/maps/search/?api=1&query=99+Clinton+St+Frnt+1+New+York+NY+10002"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm uppercase tracking-[0.1em] font-medium border transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    borderColor: "var(--color-accent)",
                    color: "var(--color-accent)",
                  }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                  Open in Google Maps
                </a>
              </div>
            </ScrollReveal>

            {/* Contact form */}
            <ScrollReveal delay={200}>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full rounded-xl border bg-white px-5 py-3.5 text-sm outline-none transition-all duration-200 placeholder:text-neutral-400"
                    style={{ borderColor: "#e5e5e5" }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "var(--color-accent)";
                      e.currentTarget.style.boxShadow = "0 0 0 3px rgba(196,145,123,0.15)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = "#e5e5e5";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full rounded-xl border bg-white px-5 py-3.5 text-sm outline-none transition-all duration-200 placeholder:text-neutral-400"
                    style={{ borderColor: "#e5e5e5" }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "var(--color-accent)";
                      e.currentTarget.style.boxShadow = "0 0 0 3px rgba(196,145,123,0.15)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = "#e5e5e5";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                </div>
                <div>
                  <textarea
                    rows={4}
                    placeholder="Your Message"
                    className="w-full rounded-xl border bg-white px-5 py-3.5 text-sm outline-none transition-all duration-200 resize-none placeholder:text-neutral-400"
                    style={{ borderColor: "#e5e5e5" }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "var(--color-accent)";
                      e.currentTarget.style.boxShadow = "0 0 0 3px rgba(196,145,123,0.15)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = "#e5e5e5";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full px-10 py-3.5 text-white text-sm uppercase tracking-[0.15em] font-medium transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                  style={{ backgroundColor: "var(--color-accent)" }}
                >
                  Send Message
                </button>
              </form>
            </ScrollReveal>
          </div>

          {/* Right — Map placeholder */}
          <ScrollReveal delay={200}>
            <div
              className="rounded-2xl overflow-hidden h-full min-h-[400px] relative border-2 flex items-center justify-center"
              style={{
                backgroundColor: "var(--color-primary)",
                borderColor: "var(--color-accent)",
              }}
            >
              {/* Grid pattern */}
              <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />

              {/* Pin icon */}
              <div className="relative z-10 text-center px-6">
                <svg
                  className="w-16 h-16 mx-auto mb-6"
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth={1}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                  />
                </svg>
                <p className="font-heading text-xl font-semibold text-white">
                  109 Nails
                </p>
                <p className="text-white/50 text-sm mt-2">
                  99 Clinton St Frnt 1, New York, NY 10002
                </p>
              </div>

              {/* Bottom overlay */}
              <div
                className="absolute bottom-0 left-0 right-0 p-5 text-center"
                style={{
                  background:
                    "linear-gradient(to top, rgba(45,45,45,0.95), transparent)",
                }}
              >
                <p className="text-white/40 text-xs uppercase tracking-wider">
                  Lower East Side, Manhattan
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
