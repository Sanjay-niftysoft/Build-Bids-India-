import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  FileSpreadsheet,
  ShieldCheck,
  Handshake,
  ArrowRight,
  Send,
  CheckCircle2,
  Clock3,
  Boxes,
  Layers,
  Users,
} from "lucide-react";

/* ==================================================================== */
/*  COLOR TOKENS — same Build Bids India brand palette as About.jsx      */
/*  Navy #0E1F4B, Orange #F97316, White.                                  */
/* ==================================================================== */
const ColorTokens = () => (
  <style>{`
    .bbi-builder {
      --c-bg: #ffffff;
      --c-bg-muted: #f7f8fb;
      --c-surface: #ffffff;
      --c-border: #e2e6ef;

      --c-text-primary: #0E1F4B;
      --c-text-secondary: #5b6172;
      --c-text-inverse: #ffffff;
      --c-text-inverse-muted: #c3c9db;

      --c-dark: #0E1F4B;
      --c-dark-2: #16295c;

      --c-accent: #F97316;
      --c-accent-soft: #F9731617;
      --c-accent-strong: #d65e10;
    }

    .bbi-builder * { -webkit-font-smoothing: antialiased; }
    .bbi-builder { scroll-behavior: smooth; }

    @keyframes bbiPageIn {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    @keyframes bbiDrift {
      0%   { transform: translate(0px, 0px); }
      50%  { transform: translate(8px, -14px); }
      100% { transform: translate(0px, 0px); }
    }

    .bbi-page-enter { animation: bbiPageIn 0.7s cubic-bezier(0.22,1,0.36,1) both; }
    .bbi-drift { animation: bbiDrift 12s ease-in-out infinite; }
    .bbi-drift-slow { animation: bbiDrift 16s ease-in-out infinite; }

    @media (prefers-reduced-motion: reduce) {
      .bbi-page-enter, .bbi-drift, .bbi-drift-slow { animation: none !important; }
      .bbi-reveal, .bbi-reveal-img { opacity: 1 !important; transform: none !important; transition: none !important; }
    }
  `}</style>
);

/* ==================================================================== */
/*  Scroll-reveal primitive — identical behaviour to About.jsx           */
/* ==================================================================== */
function useInView(threshold = 0.18) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: "0px 0px -80px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

function Reveal({
  as: Tag = "div",
  children,
  className = "",
  delay = 0,
  index = 0,
  step = 100,
  duration = 550,
  distance = 24,
  style = {},
  ...rest
}) {
  const [ref, inView] = useInView();
  const totalDelay = delay + index * step;

  return (
    <Tag
      ref={ref}
      className={`bbi-reveal ${className}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : `translateY(${distance}px)`,
        transition: `opacity ${duration}ms cubic-bezier(0.22,1,0.36,1) ${totalDelay}ms, transform ${duration}ms cubic-bezier(0.22,1,0.36,1) ${totalDelay}ms`,
        willChange: "opacity, transform",
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function RevealImage({ children, className = "", delay = 0, duration = 650, style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`bbi-reveal-img ${className}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "scale(1)" : "scale(0.98)",
        transition: `opacity ${duration}ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ==================================================================== */
/*  Ambient shapes — flat, low-opacity, gentle drift. Matches About.jsx   */
/* ==================================================================== */
function AmbientShapes({ variant = "light" }) {
  const isDark = variant === "dark";
  const fillTone = isDark ? "#F97316" : "var(--c-accent)";
  const ringTone = isDark ? "rgba(255,255,255,0.14)" : "rgba(14,31,75,0.10)";

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden sm:block">
      <div
        className="bbi-drift absolute -top-16 right-[6%] h-72 w-72 rounded-full"
        style={{ backgroundColor: fillTone, opacity: isDark ? 0.1 : 0.05 }}
      />
      <div
        className="bbi-drift-slow absolute top-1/4 right-[18%] h-40 w-40 rounded-full"
        style={{ border: `1px solid ${ringTone}` }}
      />
      <div
        className="bbi-drift-slow absolute bottom-[-3.5rem] left-[8%] h-64 w-64 rounded-full"
        style={{ backgroundColor: fillTone, opacity: isDark ? 0.07 : 0.04 }}
      />
      <div
        className="bbi-drift absolute bottom-16 left-[22%] h-24 w-24 rounded-full"
        style={{ border: `1px solid ${ringTone}` }}
      />
    </div>
  );
}

/* ==================================================================== */
/*  Shared bits — same components as About.jsx                           */
/* ==================================================================== */
function SectionDivider() {
  return <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div style={{ borderTop: "1px solid var(--c-border)" }} /></div>;
}

function Eyebrow({ children }) {
  return (
    <Reveal as="p" className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: "var(--c-accent)" }}>
      {children}
    </Reveal>
  );
}

function PrimaryButton({ children, as: Tag = "button", className = "", style = {}, ...rest }) {
  return (
    <Tag
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--c-accent-strong)")}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--c-accent)")}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold shadow-sm transition-all duration-300 ease-out hover:-translate-y-[3px] hover:shadow-md ${className}`}
      style={{ backgroundColor: "var(--c-accent)", color: "var(--c-text-inverse)", ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function SecondaryButton({ children, as: Tag = "button", dark = false, className = "", ...rest }) {
  return (
    <Tag
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold transition-all duration-300 ease-out hover:-translate-y-[2px] ${className}`}
      style={{
        color: dark ? "var(--c-text-inverse)" : "var(--c-text-primary)",
        border: `1px solid ${dark ? "rgba(255,255,255,0.22)" : "var(--c-border)"}`,
        backgroundColor: dark ? "rgba(255,255,255,0.05)" : "var(--c-surface)",
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ==================================================================== */
/*  Data                                                                  */
/* ==================================================================== */
const STEPS = [
  {
    icon: FileSpreadsheet,
    title: "Submit Your Requirement",
    desc: "Fill in your project scope, tender details, location, and timeline through a short registration form — no lengthy paperwork.",
  },
  {
    icon: ShieldCheck,
    title: "We Verify & Catalog It",
    desc: "Our team reviews the bid and logs it in the structured bids registry, keeping every detail transparent and auditable.",
  },
  {
    icon: Handshake,
    title: "Get Matched to Suppliers",
    desc: "Verified sub-contractors, material suppliers, and manpower agencies in your region are matched directly to your requirement.",
  },
  {
    icon: CheckCircle2,
    title: "Connect & Close the Deal",
    desc: "A dedicated coordinator facilitates communication end-to-end, so you go from bid to contract without chasing follow-ups.",
  },
];

const WHY_BUILDER_BIDS = [
  {
    icon: ShieldCheck,
    title: "Verified Suppliers",
    desc: "Connect with relevant and verified suppliers who match your project requirements.",
  },
  {
    icon: Clock3,
    title: "Save Time & Effort",
    desc: "Avoid searching through countless suppliers. Submit your requirement once and let the right suppliers come to you.",
  },
  {
    icon: Layers,
    title: "Competitive Quotations",
    desc: "Receive multiple quotations so you can compare pricing, services, and supplier capabilities.",
  },
  {
    icon: Handshake,
    title: "Trusted Connections",
    desc: "Build direct connections with suitable suppliers and move your project forward with confidence.",
  },
];

/* ==================================================================== */
/*  Page                                                                  */
/* ==================================================================== */
export default function BuilderBids() {
  return (
    <div className="bbi-builder bbi-page-enter w-full font-sans" style={{ backgroundColor: "var(--c-bg)", color: "var(--c-text-primary)" }}>
      <ColorTokens />
      <BuilderHero />
      <SectionDivider />
      <BuilderOverview />
      <HowItWorks />
      <WhyChooseBuilderBids />
      <BuilderCTA />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Hero                                                              */
/* ------------------------------------------------------------------ */
function BuilderHero() {
  return (
    <section className="relative overflow-hidden w-full" style={{ backgroundColor: "#1e1e1e" }}>
      {/* ── DESKTOP VIEW (>= 1280px) ── */}
      <div className="hidden xl:block relative py-12 lg:py-16 w-full">
        {/* Background Image */}
        <div className="absolute inset-0">
          <RevealImage duration={900} className="h-full w-full">
            <img
              src="/builder-hero-bg.jpg"
              alt="Builder reviewing a construction tender"
              className="h-full w-full object-cover object-center"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          </RevealImage>
          <div
            className="absolute inset-0"
            style={{ background: "rgba(0, 0, 0, 0.45)" }}
          />
        </div>

        {/* Desktop Text Content */}
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 py-2">
          <Reveal
            as="span"
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em]"
            style={{ color: "var(--c-text-inverse)", border: "1px solid rgba(255,255,255,0.16)", backgroundColor: "rgba(255,255,255,0.05)" }}
          >
            <Building2 size={12} strokeWidth={2.5} />
            Builder Bids
          </Reveal>

          <Reveal
            as="h1"
            delay={90}
            className="mt-3 text-2xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: "var(--c-text-inverse)" }}
          >
            Post Your Project Requirement,{" "}
            <span style={{ color: "#F97316" }}>Reach Verified Suppliers</span>
          </Reveal>

          <Reveal delay={250} className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton as={Link} to="/BuilderBidRegistration">
              <Send size={18} className="rotate-45" />
              Submit a BuilderBidRegistration
            </PrimaryButton>
            <SecondaryButton as={Link} to="/contact" dark>
              contact us
              <ArrowRight size={16} />
            </SecondaryButton>
          </Reveal>
        </div>
      </div>

      {/* ── MOBILE/TABLET/LAPTOP STACKED VIEW (< 1280px) ── */}
      <div className="block xl:hidden w-full">
        {/* Text content section with solid dark bg */}
        <div className="px-5 py-10 text-center bg-[#0E1F4B] flex flex-col items-center">
          <Reveal
            as="span"
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em]"
            style={{ color: "var(--c-text-inverse)", border: "1px solid rgba(255,255,255,0.16)", backgroundColor: "rgba(255,255,255,0.05)" }}
          >
            <Building2 size={12} strokeWidth={2.5} />
            Builder Bids
          </Reveal>

          <Reveal
            as="h1"
            delay={90}
            className="mt-3 text-2xl font-black leading-tight tracking-tight sm:text-3xl"
            style={{ color: "var(--c-text-inverse)" }}
          >
            Post Your Project Requirement,{" "}
            <span style={{ color: "#F97316" }}>Reach Verified Suppliers</span>
          </Reveal>

          <Reveal delay={250} className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-sm sm:max-w-none">
            <PrimaryButton as={Link} to="/BuilderBidRegistration" className="w-full sm:w-auto">
              <Send size={18} className="rotate-45" />
              Submit a Builder Bid
            </PrimaryButton>
            <SecondaryButton as={Link} to="/how-it-works" dark className="w-full sm:w-auto">
              See How It Works
              <ArrowRight size={16} />
            </SecondaryButton>
          </Reveal>
        </div>

        {/* Image block below the text */}
        <div className="relative w-full overflow-hidden" style={{ height: "260px" }}>
          <img
            src="/builder-hero-bg.jpg"
            alt="Builder reviewing a construction tender"
            className="block h-full w-full object-cover object-center"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F4B]/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Overview — image left, copy right. Mirrors About's WhoWeAre       */
/*    split layout so the two pages feel like one product.              */
/*                                                                       */
/*    Note: copy stays CENTERED through mobile *and* tablet, only       */
/*    switching to left-aligned at `lg` — because that's exactly when   */
/*    the grid actually splits into two columns. Left-aligning any      */
/*    earlier (e.g. at `sm`) left the text hugging the container's      */
/*    left edge on tablet widths where it's still full-width, which     */
/*    reads as "not centered."                                          */
/* ------------------------------------------------------------------ */
function BuilderOverview() {
  return (
    <section className="relative py-20 lg:py-28" style={{ backgroundColor: "var(--c-bg)" }}>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          {/* Visual — aspect-ratio box + cover + slight zoom, no white bars */}
          <RevealImage className="order-1">
            <div
              className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl sm:aspect-[16/11]"
              style={{ border: "1px solid var(--c-border)", backgroundColor: "var(--c-bg-muted)" }}
            >
              <img
                src="/builder-bids.png"
                alt="Builder walking through a project site with a tablet"
                className="h-full w-full scale-110 object-cover object-center"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  const fb = e.currentTarget.parentElement.querySelector(".builder-overview-fallback");
                  if (fb) fb.style.display = "flex";
                }}
              />
              <div className="builder-overview-fallback hidden absolute inset-0 h-full w-full items-center justify-center" style={{ backgroundColor: "var(--c-bg-muted)" }}>
                <Building2 size={56} strokeWidth={1.5} style={{ color: "var(--c-border)" }} />
              </div>
            </div>

            <div
              className="mt-5 flex items-center gap-4 rounded-2xl px-6 py-4 text-center sm:text-left"
              style={{ border: "1px solid var(--c-border)", backgroundColor: "var(--c-surface)" }}
            >
              <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:flex" style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}>
                <Users size={20} strokeWidth={2} />
              </div>
              <div className="mx-auto sm:mx-0">
                <p className="text-sm font-bold" style={{ color: "var(--c-text-primary)" }}>One requirement, reviewed by a real coordinator</p>
                <p className="mt-0.5 text-xs font-medium" style={{ color: "var(--c-text-secondary)" }}>Not an automated queue</p>
              </div>
            </div>
          </RevealImage>

          {/* Copy — centered on mobile and tablet, left-aligned from lg (where the grid actually splits) */}
          <div className="order-2 text-center lg:text-left">
            <Eyebrow>Built for Builders</Eyebrow>
            <Reveal
              as="h2"
              delay={80}
              className="mt-3 text-3xl font-black leading-tight sm:text-4xl"
              style={{ color: "var(--c-text-primary)" }}
            >
              One Requirement Reaches Every Supplier That Matters
            </Reveal>
            <Reveal
              as="p"
              delay={160}
              className="mx-auto mt-6 max-w-xl text-base font-medium leading-relaxed lg:mx-0 sm:text-lg"
              style={{ color: "var(--c-text-secondary)" }}
            >
              Whether you're a developer scoping a full project or a site team
              chasing a single material order, Builder Bids puts your requirement
              in front of the sub-contractors, suppliers, and manpower agencies
              best placed to fulfil it — without the back-and-forth of sourcing
              each one yourself.
            </Reveal>

            <div className="mx-auto mt-9 max-w-xl space-y-3 lg:mx-0">
              {[
                "Post project scope, tender details, or a single material need — any size requirement fits",
                "Reach civil, MEP, finishing, and material suppliers already verified on our network",
                "Every bid stays visible and tracked until it's matched, not lost in an inbox",
              ].map((text, i) => (
                <Reveal key={text} index={i} step={80} delay={220} className="flex items-start justify-center gap-3 text-left lg:justify-start">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}>
                    <CheckCircle2 size={14} strokeWidth={2.5} />
                  </div>
                  <p className="text-sm font-semibold" style={{ color: "var(--c-text-primary)" }}>{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. How Builder Bids Work — genuine sequence, numbering is warranted  */
/* ------------------------------------------------------------------ */
function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 lg:py-28" style={{ backgroundColor: "var(--c-bg)" }}>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>How Builder Bids Work</Eyebrow>
          <Reveal as="h2" delay={80} className="mt-3 text-3xl font-black leading-tight sm:text-4xl" style={{ color: "var(--c-text-primary)" }}>
            From Requirement to Quotation, in Four Steps
          </Reveal>
          <Reveal as="p" delay={160} className="mt-6 text-base font-medium leading-relaxed sm:text-lg" style={{ color: "var(--c-text-secondary)" }}>
            Every builder bid moves through the same verified path — nothing skipped,
            nothing left to chase.
          </Reveal>
        </div>

        <div className="relative mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* connecting line on desktop, underscores that this is one continuous flow */}
          <div
            className="pointer-events-none absolute left-0 right-0 top-[38px] hidden lg:block"
            style={{ height: 1, backgroundColor: "var(--c-border)" }}
            aria-hidden="true"
          />
          {STEPS.map(({ icon: Icon, title, desc }, i) => (
            <Reveal
              key={title}
              index={i}
              step={110}
              className="relative rounded-2xl p-8 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md"
              style={{ border: "1px solid var(--c-border)", backgroundColor: "var(--c-surface)" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}
                >
                  <Icon size={24} strokeWidth={2} />
                </div>
                <span className="text-xs font-black tracking-widest" style={{ color: "#000000" }}>
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-extrabold" style={{ color: "var(--c-text-primary)" }}>{title}</h3>
              <p className="mt-3 text-sm font-medium leading-relaxed" style={{ color: "var(--c-text-secondary)" }}>{desc}</p>
            </Reveal>
          ))}
        </div>

        {/* quiet reassurance strip, mirrors the "real team" note on About */}
        <Reveal
          delay={480}
          className="mt-14 flex flex-col items-center justify-center gap-4 rounded-2xl px-6 py-5 text-center sm:flex-row sm:text-left"
          style={{ border: "1px solid var(--c-border)", backgroundColor: "var(--c-bg-muted)" }}
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}>
            <Clock3 size={20} strokeWidth={2} />
          </div>
          <div>
            <p className="text-sm font-bold" style={{ color: "var(--c-text-primary)" }}>Most bids are reviewed within 24–48 hours</p>
            <p className="mt-0.5 text-xs font-medium" style={{ color: "var(--c-text-secondary)" }}>Zero commission markup, zero hidden fees</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Why Choose Builder Bids — the case for using the platform         */
/*    Numbered 01–04 because each point is a distinct, ordered reason   */
/*    (matches the client-provided copy), not a process to follow.      */
/* ------------------------------------------------------------------ */
function WhyChooseBuilderBids() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden" style={{ backgroundColor: "var(--c-bg-muted)" }}>
      <AmbientShapes variant="light" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          {/* Left: sticky-feeling intro copy, sits beside the list rather than stacked above it */}
          <div className="lg:sticky lg:top-28">
            <Eyebrow>Why Choose Builder Bids?</Eyebrow>
            <Reveal as="h2" delay={80} className="mt-3 text-3xl font-black leading-tight sm:text-4xl" style={{ color: "var(--c-text-primary)" }}>
              A Smarter Way to Connect Projects With Verified Suppliers
            </Reveal>
            <Reveal as="p" delay={160} className="mt-6 text-base font-medium leading-relaxed sm:text-lg" style={{ color: "var(--c-text-secondary)" }}>
              Builder Bids makes it easier to turn your project requirements into
              competitive supplier quotations through a simple, transparent, and
              reliable process.
            </Reveal>
          </div>

          {/* Right: numbered row list — oversized ghost numerals, hairline dividers, no card borders */}
          <div>
            {WHY_BUILDER_BIDS.map(({ icon: Icon, title, desc }, i) => (
              <Reveal
                key={title}
                index={i}
                step={100}
                className="group relative flex gap-6 py-8"
                style={i === 0 ? {} : { borderTop: "1px solid var(--c-border)" }}
              >
                <span
                  className="select-none text-5xl font-black leading-none tracking-tighter transition-colors duration-300 sm:text-6xl"
                  style={{ color: "#000000" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
                      style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}
                    >
                      <Icon size={16} strokeWidth={2.4} />
                    </div>
                    <h3 className="text-lg font-extrabold" style={{ color: "var(--c-text-primary)" }}>{title}</h3>
                  </div>
                  <p className="mt-2.5 max-w-md text-sm font-medium leading-relaxed" style={{ color: "var(--c-text-secondary)" }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Call to Action — routes into the builder-bid registration form    */
/* ------------------------------------------------------------------ */
function BuilderCTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Reveal
        className="relative overflow-hidden rounded-3xl px-6 py-14 text-center shadow-lg sm:px-12 lg:px-20 lg:py-16"
        style={{ backgroundColor: "var(--c-dark)" }}
      >
        <AmbientShapes variant="dark" />
        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: "var(--c-text-inverse-muted)" }}>Get Started</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black leading-tight sm:text-4xl" style={{ color: "var(--c-text-inverse)" }}>
            Ready to Put Your Project in Front of Verified Suppliers?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm font-medium sm:text-base" style={{ color: "var(--c-text-inverse-muted)" }}>
            Registration takes a few minutes. Once submitted, your bid is reviewed
            and matched by a real coordinator — not left in a queue.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton as={Link} to="/BuilderBidRegistration">
              <Send size={18} className="rotate-45" />
              Go to Builder Bid Registration
            </PrimaryButton>
            <SecondaryButton as={Link} to="/contact" dark>
              Talk to a Coordinator
            </SecondaryButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}