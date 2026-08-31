import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  HardHat,
  ClipboardList,
  ShieldCheck,
  Handshake,
  ArrowRight,
  Send,
  CheckCircle2,
  Clock3,
  Users,
  UserCheck,
  CalendarClock,
} from "lucide-react";

/* ==================================================================== */
/*  COLOR TOKENS — same Build Bids India brand palette as About.jsx      */
/*  Navy #0E1F4B, Orange #F97316, White.                                  */
/* ==================================================================== */
const ColorTokens = () => (
  <style>{`
    .bbi-manpower {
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

    .bbi-manpower * { -webkit-font-smoothing: antialiased; }
    .bbi-manpower { scroll-behavior: smooth; }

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
/*  Ambient shapes — flat, low-opacity, gentle drift. Matches homepage    */
/*  hero (large circle top-right, ring, bottom-left blob, small ring).    */
/* ==================================================================== */
function AmbientShapes({ variant = "light" }) {
  const isDark = variant === "dark";
  const fillTone = isDark ? "#F97316" : "var(--c-accent)";
  const ringTone = isDark ? "rgba(255,255,255,0.14)" : "rgba(14,31,75,0.10)";

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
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
/*  Shared bits — same components as About.jsx / SubContractorBids.jsx   */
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
    icon: ClipboardList,
    title: "List Your Manpower Category",
    desc: "Tell us the trades you supply — masons, bar benders, electricians, plumbers, or general labour — along with headcount available and the regions you can deploy to.",
  },
  {
    icon: ShieldCheck,
    title: "We Verify Your Profile",
    desc: "Our team checks your documentation and past deployment history, then lists you in the verified manpower registry alongside active site requirements.",
  },
  {
    icon: Handshake,
    title: "Get Matched to Live Requirements",
    desc: "Builders and contractors with manpower needs matching your category and location are connected to you directly — no cold outreach needed.",
  },
  {
    icon: CheckCircle2,
    title: "Deploy & Get to Work",
    desc: "A dedicated coordinator supports the handoff, so your workforce can move from listing to site deployment without chasing follow-ups.",
  },
];

const WHY_MANPOWER = [
  {
    icon: ShieldCheck,
    title: "Verified Requirements",
    desc: "Get matched only with builders whose manpower requirements have been reviewed and verified — no chasing dead leads.",
  },
  {
    icon: Clock3,
    title: "Save Time & Effort",
    desc: "Skip the cold calls and site visits. List your categories once and let matching site requirements come to you.",
  },
  {
    icon: CalendarClock,
    title: "Steady Deployment Flow",
    desc: "Access a running list of active manpower requirements in your category and region, so your workforce stays booked and moving.",
  },
  {
    icon: Handshake,
    title: "Trusted Connections",
    desc: "Build direct relationships with builders and developers, and deploy your workforce with confidence in who you're dealing with.",
  },
];

/* ==================================================================== */
/*  Page                                                                  */
/* ==================================================================== */
export default function Manpower() {
  return (
    <div className="bbi-manpower bbi-page-enter w-full font-sans" style={{ backgroundColor: "var(--c-bg)", color: "var(--c-text-primary)" }}>
      <ColorTokens />
      <ManpowerHero />
      <SectionDivider />
      <ManpowerOverview />
      <HowItWorks />
      <WhyChooseManpower />
      <ManpowerCTA />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Hero — solid navy, centered, badge + two-line headline + CTAs,    */
/*    matching the homepage hero exactly (no background photo).         */
/* ------------------------------------------------------------------ */
function ManpowerHero() {
  return (
    <section className="relative overflow-hidden w-full" style={{ backgroundColor: "#1e1e1e" }}>
      {/* ── DESKTOP VIEW (>= 1280px) ── */}
      <div className="hidden xl:block relative py-12 lg:py-16 w-full">
        {/* Background Image */}
        <div className="absolute inset-0">
          <RevealImage duration={900} className="h-full w-full">
            <img
              src="/manpower-hero-bg.jpg"
              alt="Diverse construction workers team"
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
            <Users size={12} strokeWidth={2.5} />
            Manpower
          </Reveal>

          <Reveal
            as="h1"
            delay={90}
            className="mx-auto mt-4 max-w-3xl text-2xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: "var(--c-text-inverse)" }}
          >
            List Your Workforce,{" "}
            <span style={{ color: "#F97316" }}>Reach Verified Site Requirements</span>
          </Reveal>

          <Reveal delay={250} className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton as={Link} to="/registration/sub-contractor-bid">
              <Send size={18} className="rotate-45" />
              Submit a SubContractor Registration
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
            <Users size={12} strokeWidth={2.5} />
            Manpower
          </Reveal>

          <Reveal
            as="h1"
            delay={90}
            className="mt-3 text-2xl font-black leading-tight tracking-tight sm:text-3xl"
            style={{ color: "var(--c-text-inverse)" }}
          >
            List Your Workforce,{" "}
            <span style={{ color: "#F97316" }}>Reach Verified Site Requirements</span>
          </Reveal>

          <Reveal delay={250} className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-sm sm:max-w-none">
            <PrimaryButton as={Link} to="/registration/sub-contractor-bid" className="w-full sm:w-auto">
              <Send size={18} className="rotate-45" />
              Submit a Manpower Listing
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
            src="/manpower-hero-bg.jpg"
            alt="Diverse construction workers team"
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
/* 2. Overview — copy left, image right.                                */
/*                                                                       */
/*    Note: copy stays CENTERED through mobile *and* tablet, only       */
/*    switching to left-aligned at `lg` — because that's exactly when   */
/*    the grid actually splits into two columns. Left-aligning any      */
/*    earlier (e.g. at `sm`) left the text hugging the container's      */
/*    left edge on tablet widths where it's still full-width, which     */
/*    reads as "not centered."                                          */
/* ------------------------------------------------------------------ */
function ManpowerOverview() {
  return (
    <section className="relative py-20 lg:py-28" style={{ backgroundColor: "var(--c-bg)" }}>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          {/* Copy — centered on mobile and tablet, left-aligned from lg (where the grid actually splits) */}
          <div className="order-2 text-center lg:text-left lg:order-1">
            <Eyebrow>Built for Every Category</Eyebrow>
            <Reveal
              as="h2"
              delay={80}
              className="mt-3 text-3xl font-black leading-tight sm:text-4xl"
              style={{ color: "var(--c-text-primary)" }}
            >
              One Listing Puts Your Workforce in Front of Active Builders
            </Reveal>
            <Reveal
              as="p"
              delay={160}
              className="mx-auto mt-6 max-w-xl text-base font-medium leading-relaxed lg:mx-0 sm:text-lg"
              style={{ color: "var(--c-text-secondary)" }}
            >
              Whether you supply skilled trades, machine operators, or general
              labour, Builder Bids puts your workforce and capacity in front of
              developers and builders with live, verified requirements — so your
              next deployment doesn't depend on who you happen to know.
            </Reveal>

            <div className="mx-auto mt-9 max-w-xl space-y-3 lg:mx-0">
              {[
                "List your categories and available headcount once — no repeat paperwork per requirement",
                "Get matched only to requirements that fit your workforce and service region",
                "Stay visible in the registry so new requirements can reach you as they come in",
              ].map((text, i) => (
                <Reveal
                  key={text}
                  index={i}
                  step={80}
                  delay={220}
                  className="flex flex-col items-center gap-2 text-center lg:flex-row lg:items-start lg:gap-3 lg:text-left"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full lg:mt-0.5" style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}>
                    <CheckCircle2 size={14} strokeWidth={2.5} />
                  </div>
                  <p className="text-sm font-semibold" style={{ color: "var(--c-text-primary)" }}>{text}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Visual — aspect-ratio box + cover + slight zoom, no white bars */}
          <RevealImage className="order-1 lg:order-2">
            <div
              className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl sm:aspect-[16/11]"
              style={{ border: "1px solid var(--c-border)", backgroundColor: "var(--c-bg-muted)" }}
            >
              <img
                src="/man-power.png"
                alt="Workforce supervisor coordinating with site crew"
                className="h-full w-full scale-110 object-cover object-center"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  const fb = e.currentTarget.parentElement.querySelector(".manpower-overview-fallback");
                  if (fb) fb.style.display = "flex";
                }}
              />
              <div className="manpower-overview-fallback hidden absolute inset-0 h-full w-full items-center justify-center" style={{ backgroundColor: "var(--c-bg-muted)" }}>
                <Users size={56} strokeWidth={1.5} style={{ color: "var(--c-border)" }} />
              </div>
            </div>

            <div
              className="mt-5 flex items-center gap-4 rounded-2xl px-6 py-4 text-center sm:text-left"
              style={{ border: "1px solid var(--c-border)", backgroundColor: "var(--c-surface)" }}
            >
              <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:flex" style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}>
                <UserCheck size={20} strokeWidth={2} />
              </div>
              <div className="mx-auto sm:mx-0">
                <p className="text-sm font-bold" style={{ color: "var(--c-text-primary)" }}>One listing, reviewed by a real coordinator</p>
                <p className="mt-0.5 text-xs font-medium" style={{ color: "var(--c-text-secondary)" }}>Not an automated queue</p>
              </div>
            </div>
          </RevealImage>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. How Manpower Works — genuine sequence                             */
/* ------------------------------------------------------------------ */
function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 lg:py-28" style={{ backgroundColor: "var(--c-bg)" }}>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>How Manpower Listings Work</Eyebrow>
          <Reveal as="h2" delay={80} className="mt-3 text-3xl font-black leading-tight sm:text-4xl" style={{ color: "var(--c-text-primary)" }}>
            From Listing to Site Deployment, in Four Steps
          </Reveal>
          <Reveal as="p" delay={160} className="mt-6 text-base font-medium leading-relaxed sm:text-lg" style={{ color: "var(--c-text-secondary)" }}>
            Every manpower listing moves through the same verified path — nothing
            skipped, nothing left to chase.
          </Reveal>
        </div>

        <div className="relative mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
              <h3 className="mt-6 text-lg font-extrabold" style={{ color: "var(--c-text-secondary)" }}>{title}</h3>
              <p className="mt-3 text-sm font-medium leading-relaxed" style={{ color: "var(--c-text-secondary)" }}>{desc}</p>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={480}
          className="mt-14 flex flex-col items-center justify-center gap-4 rounded-2xl px-6 py-5 text-center sm:flex-row sm:text-left"
          style={{ border: "1px solid var(--c-border)", backgroundColor: "var(--c-bg-muted)" }}
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}>
            <HardHat size={20} strokeWidth={2} />
          </div>
          <div>
            <p className="text-sm font-bold" style={{ color: "var(--c-text-primary)" }}>Open to all categories — skilled, semi-skilled, and general labour</p>
            <p className="mt-0.5 text-xs font-medium" style={{ color: "var(--c-text-secondary)" }}>Zero commission markup, zero hidden fees</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Why Choose Manpower — editorial row-list layout, deliberately     */
/*    different from the boxed cards in HowItWorks above.               */
/* ------------------------------------------------------------------ */
function WhyChooseManpower() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden" style={{ backgroundColor: "var(--c-bg-muted)" }}>
      <AmbientShapes variant="light" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          {/* Left: intro copy, sticky on desktop so it stays in view beside the list */}
          <div className="lg:sticky lg:top-28">
            <Eyebrow>Why Choose Manpower Listings?</Eyebrow>
            <Reveal as="h2" delay={80} className="mt-3 text-3xl font-black leading-tight sm:text-4xl" style={{ color: "var(--c-text-primary)" }}>
              A Steady Way to Deploy Your Workforce
            </Reveal>
            <Reveal as="p" delay={160} className="mt-6 text-base font-medium leading-relaxed sm:text-lg" style={{ color: "var(--c-text-secondary)" }}>
              Manpower listings connect your workforce directly to verified
              builder requirements, so your next deployment is one registration
              away.
            </Reveal>
          </div>

          {/* Right: numbered row list — oversized ghost numerals, hairline dividers, no card borders */}
          <div>
            {WHY_MANPOWER.map(({ icon: Icon, title, desc }, i) => (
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
                    <h3 className="text-lg font-extrabold" style={{ color: "var(--c-text-secondary)" }}>{title}</h3>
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
/* 5. Call to Action — routes into the manpower registration form       */
/* ------------------------------------------------------------------ */
function ManpowerCTA() {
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
            Ready to Get Matched With Active Manpower Requirements?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm font-medium sm:text-base" style={{ color: "var(--c-text-inverse-muted)" }}>
            Registration takes a few minutes. Once verified, your workforce is
            matched by a real coordinator — not left in a queue.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton as={Link} to="/registration/sub-contractor-bid">
              <Send size={18} className="rotate-45" />
              Go to Sub Contractor Bid Registration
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