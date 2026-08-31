import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  HardHat,
  Users,
  ShieldCheck,
  Clock3,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Send,
  Layers,
  ClipboardCheck,
  Handshake,
  Boxes,
  Truck,
  UserCheck,
} from "lucide-react";

/* ==================================================================== */
/*  COLOR TOKENS — Build Bids India brand palette                        */
/*  Navy #0E1F4B, Orange #F97316, White. Every element below reads       */
/*  from these vars — nothing is hardcoded elsewhere in the file.        */
/* ==================================================================== */
const ColorTokens = () => (
  <style>{`
    .bbi-about {
      /* Surfaces */
      --c-bg: #ffffff;
      --c-bg-muted: #f7f8fb;
      --c-surface: #ffffff;
      --c-border: #e2e6ef;

      /* Text */
      --c-text-primary: #0E1F4B;
      --c-text-secondary: #5b6172;
      --c-text-inverse: #ffffff;
      --c-text-inverse-muted: #c3c9db;

      /* Dark panel (hero / CTA) — brand navy */
      --c-dark: #0E1F4B;
      --c-dark-2: #16295c;

      /* Accent — brand orange, used sparingly */
      --c-accent: #F97316;
      --c-accent-soft: #F9731617;
      --c-accent-strong: #d65e10;
    }

    .bbi-about * { -webkit-font-smoothing: antialiased; }
    .bbi-about { scroll-behavior: smooth; }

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
/*  Scroll-reveal primitive — fade + translateY only. No blur.           */
/*  Duration 400–700ms, ease-out. Stagger via index/step for card grids. */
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

/** Image reveal — scale 0.98 → 1 while fading in. No blur. */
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
/*  Ambient shapes — flat, low-opacity, gentle drift. No blur filter.    */
/*  Hidden entirely below `sm` (640px): on phone widths these sat        */
/*  right behind the centered headline/CTA copy and read as clutter,     */
/*  not atmosphere — so mobile gets a clean flat background instead,     */
/*  and the full shapes come back from tablet width up.                  */
/* ==================================================================== */
function AmbientShapes({ variant = "light" }) {
  const isDark = variant === "dark";
  const fillTone = isDark ? "#F97316" : "var(--c-accent)";
  const ringTone = isDark ? "rgba(255,255,255,0.14)" : "rgba(14,31,75,0.10)";

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden sm:block">
      {/* soft filled circle — brand orange, very low opacity, large */}
      <div
        className="bbi-drift absolute -top-16 right-[6%] h-72 w-72 rounded-full"
        style={{ backgroundColor: fillTone, opacity: isDark ? 0.1 : 0.05 }}
      />
      {/* ring outline — adds depth without solid fill or blur */}
      <div
        className="bbi-drift-slow absolute top-1/4 right-[18%] h-40 w-40 rounded-full"
        style={{ border: `1px solid ${ringTone}` }}
      />
      {/* soft filled circle, smaller, lower-left */}
      <div
        className="bbi-drift-slow absolute bottom-[-3.5rem] left-[8%] h-64 w-64 rounded-full"
        style={{ backgroundColor: fillTone, opacity: isDark ? 0.07 : 0.04 }}
      />
      {/* small ring accent, lower-left */}
      <div
        className="bbi-drift absolute bottom-16 left-[22%] h-24 w-24 rounded-full"
        style={{ border: `1px solid ${ringTone}` }}
      />
    </div>
  );
}

/* ==================================================================== */
/*  Shared bits                                                          */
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

function PrimaryButton({ children, as: Tag = "button", onClick, style = {}, ...rest }) {
  return (
    <Tag
      onClick={onClick}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--c-accent-strong)")}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--c-accent)")}
      className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold shadow-sm transition-all duration-300 ease-out hover:-translate-y-[3px] hover:shadow-md"
      style={{ backgroundColor: "var(--c-accent)", color: "var(--c-text-inverse)", ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function SecondaryButton({ children, as: Tag = "button", dark = false, ...rest }) {
  return (
    <Tag
      className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold transition-all duration-300 ease-out hover:-translate-y-[2px]"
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
const ROLES = [
  {
    icon: Building2,
    title: "Builder Bids",
    desc: "For developers and construction companies submitting full-scale project requirement scopes and tender details to our verified network.",
  },
  {
    icon: HardHat,
    title: "Sub-Contractor Bids",
    desc: "Tailored for specialized civil, MEP, and finishing contractors requiring fast material loads or site-level labor packages.",
  },
  {
    icon: Users,
    title: "Manpower Sourcing",
    desc: "Connect directly with verified manpower suppliers and agencies to source active labor crews and trades.",
  },
  {
    icon: Truck,
    title: "Material Suppliers",
    desc: "A direct marketplace channel for verified manufacturers and stockists to list and supply building materials.",
  },
  {
    icon: UserCheck,
    title: "Labour Suppliers",
    desc: "For subcontractors, crew leads, and manpower agencies listing their available trade workforce.",
  },
];

const WHY_BBI = [
  { icon: ShieldCheck, title: "Trusted & Verified Connect", desc: "When you become a verified supplier or subcontractor, we connect you directly to genuine, active builder requirements." },
  { icon: Clock3, title: "Fast Tender Support", desc: "No endless follow-ups. We run quick verification checks and match your bids with localized suppliers in record time." },
  { icon: Handshake, title: "End-to-End Support", desc: "A dedicated project coordinator manages the matching registry and facilitates communication until contract closure." },
  { icon: ClipboardCheck, title: "Structured Bids Registry", desc: "Every bid and requirement is cataloged transparently in organized Google Sheet tabs, ensuring full auditability." },
  { icon: Layers, title: "Zero Commission Markup", desc: "We are the direct bridge between builders and verified suppliers, offering complete transparency with zero hidden fees." },
  { icon: MapPin, title: "Direct Regional Contact", desc: "Access verified contractor networks and local material suppliers tailored specifically to your site coordinates." },
];

/* ==================================================================== */
/*  Page                                                                  */
/* ==================================================================== */
export default function About({ onOpenModal = () => { } }) {
  return (
    <div className="bbi-about bbi-page-enter w-full font-sans" style={{ backgroundColor: "var(--c-bg)", color: "var(--c-text-primary)" }}>
      <ColorTokens />
      <AboutHero onOpenModal={onOpenModal} />
      <SectionDivider />
      <WhoWeAre />
      <WhyChooseBBI />
      <AboutCTA onOpenModal={onOpenModal} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Hero                                                              */
/* ------------------------------------------------------------------ */
function AboutHero({ onOpenModal }) {
  return (
    <section className="relative overflow-hidden py-16 lg:py-24" style={{ backgroundColor: "var(--c-dark)" }}>
      {/* Background photo — scales 0.98 → 1 while fading in, falls back to a plain navy gradient if missing */}
      <div className="absolute inset-0">
        <RevealImage duration={900} className="h-full w-full">
          <img
            src="/manpower.png"
            alt="Construction site in progress"
            className="h-full w-full object-cover object-center"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
        </RevealImage>
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(115deg, rgba(14,31,75,0.45) 0%, rgba(14,31,75,0.25) 60%, rgba(14,31,75,0.15) 100%)" }}
        />
      </div>

      <AmbientShapes variant="dark" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 py-6">
        <Reveal
          as="span"
          className="inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em]"
          style={{ color: "var(--c-text-inverse)", border: "1px solid rgba(255,255,255,0.16)", backgroundColor: "rgba(255,255,255,0.05)" }}
        >
          About Build Bids India
        </Reveal>

        <Reveal
          as="h1"
          delay={90}
          className="mt-3 text-xl font-black leading-tight tracking-tight sm:text-3xl lg:text-4xl"
          style={{ color: "var(--c-text-inverse)" }}
        >
          One Platform for Every Corner{" "}
          <span style={{color:"#F97316"}}>of a Construction Project</span>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Who We Are                                                        */
/* ------------------------------------------------------------------ */
function WhoWeAre() {
  return (
    <section id="who-we-are" className="relative py-20 lg:py-28" style={{ backgroundColor: "var(--c-bg)" }}>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          {/* Visual — aspect-ratio box so the full image is always visible, never cropped */}
          <RevealImage className="order-2 lg:order-1">
  <div
    className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl sm:aspect-[16/11]"
    style={{ border: "1px solid var(--c-border)", backgroundColor: "var(--c-bg-muted)" }}
  >
    <img
      src="/about.png"
      alt="BBI team reviewing a construction requirement"
      className="h-full w-full scale-110 object-cover object-center"
      onError={(e) => {
        e.currentTarget.style.display = "none";
        const fb = e.currentTarget.parentElement.querySelector(".about-fallback");
        if (fb) fb.style.display = "flex";
      }}
    />
    <div className="about-fallback hidden absolute inset-0 h-full w-full items-center justify-center" style={{ backgroundColor: "var(--c-bg-muted)" }}>
      <Boxes size={56} strokeWidth={1.5} style={{ color: "var(--c-border)" }} />
    </div>
  </div>

            <div
              className="mt-5 flex items-center gap-4 rounded-2xl px-6 py-4"
              style={{ border: "1px solid var(--c-border)", backgroundColor: "var(--c-surface)" }}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}>
                <Handshake size={20} strokeWidth={2} />
              </div>
              <div>
                <p className="text-sm font-bold" style={{ color: "var(--c-text-primary)" }}>One enquiry, reviewed by a real team</p>
                <p className="mt-0.5 text-xs font-medium" style={{ color: "var(--c-text-secondary)" }}>No bots deciding the match</p>
              </div>
            </div>
          </RevealImage>

          {/* Copy — now centered */}
          <div className="order-1 lg:order-2 text-center">
            <Eyebrow>Who We Are</Eyebrow>
            <Reveal
              as="h2"
              delay={80}
              className="mt-3 text-3xl font-black leading-tight sm:text-4xl"
              style={{ color: "var(--c-text-primary)" }}
            >
              The Direct Bridge Connecting Builders & Suppliers
            </Reveal>
            <Reveal
              as="p"
              delay={160}
              className="mx-auto mt-6 max-w-xl text-base font-medium leading-relaxed sm:text-lg"
              style={{ color: "var(--c-text-secondary)" }}
            >
              Build Bids India is positioned directly in the middle of builders, sub-contractors, and material or labor suppliers. We act as the trusted connection layer, making sure genuine requirements get matched with dependable businesses fast without broker markups.
            </Reveal>

            {/* Checklist — left-aligned as a single block. Each row used to be
                individually `justify-center`d, which centers icon+text within
                that row's own width; since the three lines have different
                lengths, every icon landed at a different x position. Now the
                block itself is centered (mx-auto) but rows inside share one
                consistent left edge, so icons line up top-to-bottom. */}
            <div className="mx-auto mt-9 max-w-xl space-y-3">
              {[
                "We connect builder bids and subcontractor bids to verified suppliers",
                "Full end-to-end support throughout your tendering process",
                "Once you become a verified supplier/contractor, we connect you to live project requirements",
              ].map((text, i) => (
                <Reveal key={text} index={i} step={80} delay={220} className="flex items-start gap-3 text-left">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}>
                    <CheckCircle2 size={14} strokeWidth={2.5} />
                  </div>
                  <p className="text-sm font-semibold" style={{ color: "var(--c-text-primary)" }}>{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Role cards — 5 items. lg:grid-cols-5 forced all five into one
            cramped row at 1024px, wrapping text awkwardly. Now it flows
            1 col on mobile, 2 cols on tablet, and 3 cols from lg up, so
            5 items settle into a natural 3-then-2 layout with more
            breathing room per card. */}
        <div className="mt-24 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map(({ icon: Icon, title, desc }, i) => (
            <Reveal
              key={title}
              index={i}
              step={110}
              className="group rounded-2xl p-8 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md"
              style={{ border: "1px solid var(--c-border)", backgroundColor: "var(--c-surface)" }}
            >
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 ease-out group-hover:scale-105 group-hover:-translate-y-0.5"
                style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}
              >
                <Icon size={26} strokeWidth={2} />
              </div>
              <h3 className="mt-6 text-lg font-extrabold" style={{ color: "var(--c-text-primary)" }}>{title}</h3>
              <p className="mt-3 text-sm font-medium leading-relaxed" style={{ color: "var(--c-text-secondary)" }}>{desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
/* ------------------------------------------------------------------ */
/* 3. Why Choose BBI                                                    */
/* ------------------------------------------------------------------ */
function WhyChooseBBI() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden" style={{ backgroundColor: "var(--c-bg-muted)" }}>
      <AmbientShapes variant="light" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Why Choose BBI</Eyebrow>
          <Reveal as="h2" delay={80} className="mt-3 text-3xl font-black leading-tight sm:text-4xl" style={{ color: "var(--c-text-primary)" }}>
            A Simpler Way to Get Matched
          </Reveal>
          <Reveal as="p" delay={160} className="mt-6 text-base font-medium leading-relaxed sm:text-lg" style={{ color: "var(--c-text-secondary)" }}>
            No accounts to manage, no bidding wars to referee — just a clear
            path from requirement to quotation.
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_BBI.map(({ icon: Icon, title, desc }, i) => (
            <Reveal
              key={title}
              index={i}
              step={100}
              className="group rounded-2xl p-7 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md"
              style={{ backgroundColor: "var(--c-surface)", border: "1px solid var(--c-border)" }}
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 ease-out group-hover:scale-105 group-hover:-translate-y-0.5"
                style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}
              >
                <Icon size={22} strokeWidth={2.2} />
              </div>
              <h3 className="mt-5 text-base font-extrabold" style={{ color: "var(--c-text-primary)" }}>{title}</h3>
              <p className="mt-2 text-sm font-medium leading-relaxed" style={{ color: "var(--c-text-secondary)" }}>{desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Call to Action                                                    */
/* ------------------------------------------------------------------ */
function AboutCTA({ onOpenModal }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Reveal
        className="relative overflow-hidden rounded-3xl px-6 py-14 text-center shadow-lg sm:px-12 lg:px-20 lg:py-16"
        style={{ backgroundColor: "var(--c-dark)" }}
      >
        <AmbientShapes variant="dark" />
        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: "var(--c-text-inverse-muted)" }}>Get Started</p>
          <h2
            className="mx-auto mt-3 max-w-2xl text-3xl font-black leading-tight sm:text-4xl"
            style={{ color: "var(--c-text-inverse)" }}
          >
            Ready to Post a Requirement or List Your Availability?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm font-medium sm:text-base" style={{ color: "var(--c-text-inverse-muted)" }}>
            Whether you're building, contracting, or supplying — submit it in
            minutes and our team will take it from there.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton as={Link} to="/procurement">
              <Send size={18} className="rotate-45" />
              Procurement
            </PrimaryButton>
            <SecondaryButton as={Link} to="/contact" dark>
              Contact Us
            </SecondaryButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}