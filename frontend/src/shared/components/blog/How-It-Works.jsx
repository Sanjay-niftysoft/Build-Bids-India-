import { useEffect, useRef, useState } from "react";
import {
  Package,
  HardHat,
  ClipboardList,
  PhoneCall,
  BadgeCheck,
  Send,
  ArrowRight,
  CheckCircle2,
  Users,
  Boxes,
  ListChecks,
  ShieldCheck,
} from "lucide-react";

/* ==================================================================== */
/*  COLOR TOKENS — Build Bids India brand palette                        */
/*  Navy #0E1F4B, Orange #F97316, White. Same tokens as About.jsx so     */
/*  both pages stay visually identical.                                  */
/* ==================================================================== */
const ColorTokens = () => (
  <style>{`
    .bbi-hiw {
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

    .bbi-hiw * { -webkit-font-smoothing: antialiased; }
    .bbi-hiw { scroll-behavior: smooth; }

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
      .bbi-reveal { opacity: 1 !important; transform: none !important; transition: none !important; }
    }
  `}</style>
);

/* ==================================================================== */
/*  Scroll-reveal primitive — fade + translateY only. No blur.           */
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

/* ==================================================================== */
/*  Ambient shapes — flat, low-opacity, gentle drift. No blur filter.    */
/*                                                                        */
/*  Mobile fix: on narrow screens (< sm) these used to render at full    */
/*  desktop size (h-72/w-72 etc.) sitting right behind the centered      */
/*  hero copy, which is what made them look like messy overlapping       */
/*  circles in the 320px screenshots. Now: the two outlined ring shapes  */
/*  are hidden entirely below `sm` (they added clutter without much      */
/*  visual value at that size), and the two filled blobs shrink down     */
/*  and tuck further into the corners so they read as a quiet corner     */
/*  accent instead of a shape parked behind the text.                    */
/* ==================================================================== */
function AmbientShapes({ variant = "light" }) {
  const isDark = variant === "dark";
  const fillTone = isDark ? "#F97316" : "var(--c-accent)";
  const ringTone = isDark ? "rgba(255,255,255,0.14)" : "rgba(14,31,75,0.10)";

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden sm:block">
      <div
        className="bbi-drift absolute -top-16 right-[6%] h-72 w-72 rounded-full"
        style={{ backgroundColor: fillTone, opacity: isDark ? 0.08 : 0.04 }}
      />
      <div
        className="bbi-drift-slow absolute top-1/4 right-[18%] h-40 w-40 rounded-full"
        style={{ border: `1px solid ${ringTone}` }}
      />
      <div
        className="bbi-drift-slow absolute bottom-[-3.5rem] left-[8%] h-64 w-64 rounded-full"
        style={{ backgroundColor: fillTone, opacity: isDark ? 0.06 : 0.03 }}
      />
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

function PrimaryButton({ children, onClick, style = {}, ...rest }) {
  return (
    <button
      onClick={onClick}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--c-accent-strong)")}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--c-accent)")}
      className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold shadow-sm transition-all duration-300 ease-out hover:-translate-y-[3px] hover:shadow-md"
      style={{ backgroundColor: "var(--c-accent)", color: "var(--c-text-inverse)", ...style }}
      {...rest}
    >
      {children}
    </button>
  );
}

function SecondaryButton({ children, dark = false, ...rest }) {
  return (
    <button
      className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold transition-all duration-300 ease-out hover:-translate-y-[2px]"
      style={{
        color: dark ? "var(--c-text-inverse)" : "var(--c-text-primary)",
        border: `1px solid ${dark ? "rgba(255,255,255,0.22)" : "var(--c-border)"}`,
        backgroundColor: dark ? "rgba(255,255,255,0.05)" : "var(--c-surface)",
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

/* ==================================================================== */
/*  Data                                                                  */
/*  Step copy matches the "How It Works" section on the home page        */
/*  exactly, so the two pages never contradict each other.               */
/* ==================================================================== */
const STEPS = [
  { step: "01", icon: Package, title: "Choose Category", desc: "Browse product or manpower or constractors categories on the platform and find the one that matches your need." },
  { step: "02", icon: ClipboardList, title: "Submit Enquiry", desc: "Fill in the quick enquiry form with your requirement — no account or login needed." },
  { step: "03", icon: PhoneCall, title: "Our Team Connects", desc: "Our team reviews your submission and reaches out promptly to confirm the details." },
  { step: "04", icon: BadgeCheck, title: "Receive Best Quotation", desc: "Get the best offer from a verified supplier or workforce and proceed with confidence." },
];

const SOURCING_PATH = [
  "Tell us what you need — materials, manpower, or both",
  "We match you with verified suppliers or workers",
  "Compare quotations and confirm the right fit",
];

const SUPPLYING_PATH = [
  "List what you have available — stock, equipment, or a crew",
  "Our team reviews and verifies your listing",
  "Get matched to active requirements near you",
];

/* ==================================================================== */
/*  Page                                                                  */
/* ==================================================================== */
export default function HowItWorks({ onOpenModal = () => {} }) {
  return (
    <div className="bbi-hiw bbi-page-enter w-full font-sans" style={{ backgroundColor: "var(--c-bg)", color: "var(--c-text-primary)" }}>
      <ColorTokens />
      <HowItWorksHero onOpenModal={onOpenModal} />
      <SectionDivider />
      <ProcessSteps />
      <TwoPaths onOpenModal={onOpenModal} />
      <HowItWorksCTA onOpenModal={onOpenModal} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Hero                                                              */
/* ------------------------------------------------------------------ */
function HowItWorksHero({ onOpenModal }) {
  return (
    <section className="relative overflow-hidden py-14 lg:py-20" style={{ backgroundColor: "var(--c-dark)" }}>
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />
      <AmbientShapes variant="dark" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal
          as="span"
          className="inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em]"
          style={{ color: "var(--c-text-inverse)", border: "1px solid rgba(255,255,255,0.16)", backgroundColor: "rgba(255,255,255,0.05)" }}
        >
          How It Works
        </Reveal>

        <Reveal
  as="h1"
  delay={90}
  className="mt-6 text-4xl font-black leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl"
  style={{ color: "var(--c-text-inverse)" }}
>
  From Requirement to Quotation
  <br />
  <span className="inline-block" style={{ color: "#F97316" }}>
    in Four Simple Steps
  </span>
</Reveal>


        <Reveal
          as="p"
          delay={180}
          className="mx-auto mt-6 max-w-2xl text-base font-medium leading-relaxed sm:text-lg"
          style={{ color: "var(--c-text-inverse-muted)" }}
        >
          No logins, no bidding wars — just a straightforward path from
          submitting what you need (or what you have) to getting matched by
          our team.
        </Reveal>

        <Reveal delay={280} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <PrimaryButton onClick={() => onOpenModal("product")}>
            <Send size={16} className="rotate-45" />
            Submit a Requirement
          </PrimaryButton>
          <a
            href="#process"
            className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold transition-all duration-300 ease-out hover:-translate-y-[2px]"
            style={{ color: "var(--c-text-inverse)", border: "1px solid rgba(255,255,255,0.22)", backgroundColor: "rgba(255,255,255,0.05)" }}
          >
            See the Process
            <ArrowRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Process Steps — a real sequence, so numbering earns its place     */
/* ------------------------------------------------------------------ */
function ProcessSteps() {
  return (
    <section id="process" className="relative py-20 lg:py-28" style={{ backgroundColor: "var(--c-bg)" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>The Process</Eyebrow>
          <Reveal as="h2" delay={80} className="mt-3 text-3xl font-black leading-tight sm:text-4xl" style={{ color: "var(--c-text-primary)" }}>
            Four Steps, Start to Finish
          </Reveal>
          <Reveal as="p" delay={160} className="mt-6 text-base font-medium leading-relaxed sm:text-lg" style={{ color: "var(--c-text-secondary)" }}>
            The same simple flow whether you're sourcing materials, hiring a
            crew, or submitting a bulk enquiry.
          </Reveal>
        </div>

        <div className="relative mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ step, icon: Icon, title, desc }, i) => (
            <Reveal
              key={step}
              index={i}
              step={110}
              className="group relative flex flex-col items-center rounded-2xl p-7 text-center shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md"
              style={{ border: "1px solid var(--c-border)", backgroundColor: "var(--c-surface)" }}
            >
              {i < STEPS.length - 1 && (
                <div
                  className="absolute left-[calc(50%+44px)] top-14 hidden h-[1.5px] w-[calc(100%-44px)] lg:block"
                  style={{ backgroundColor: "var(--c-border)" }}
                />
              )}
              <div
                className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl transition-transform duration-300 ease-out group-hover:scale-105 group-hover:-translate-y-0.5"
                style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}
              >
                <Icon size={28} strokeWidth={2} />
              </div>
              <span className="mt-4 text-xs font-black tracking-[0.18em]" style={{ color: "var(--c-accent)" }}>
                STEP {step}
              </span>
              <h3 className="mt-2 text-base font-extrabold" style={{ color: "var(--c-text-primary)" }}>{title}</h3>
              <p className="mt-2 text-sm font-medium leading-relaxed" style={{ color: "var(--c-text-secondary)" }}>{desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Two Paths — sourcing vs supplying, side by side                   */
/* ------------------------------------------------------------------ */
function TwoPaths({ onOpenModal }) {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden" style={{ backgroundColor: "var(--c-bg-muted)" }}>
      <AmbientShapes variant="light" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Two Ways to Use BBI</Eyebrow>
          <Reveal as="h2" delay={80} className="mt-3 text-3xl font-black leading-tight sm:text-4xl" style={{ color: "var(--c-text-primary)" }}>
            Whether You're Sourcing or Supplying
          </Reveal>
          <Reveal as="p" delay={160} className="mt-6 text-base font-medium leading-relaxed sm:text-lg" style={{ color: "var(--c-text-secondary)" }}>
            Builders and contractors submit what they need. Suppliers and
            labour list what they have. Both follow the same three steps.
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Sourcing path */}
          <Reveal
            index={0}
            step={100}
            className="rounded-2xl p-8 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md lg:p-10"
            style={{ border: "1px solid var(--c-border)", backgroundColor: "var(--c-surface)" }}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}>
                <HardHat size={24} strokeWidth={2} />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em]" style={{ color: "var(--c-accent)" }}>For Builders & Contractors</p>
                <h3 className="text-lg font-extrabold" style={{ color: "var(--c-text-primary)" }}>If You're Sourcing</h3>
              </div>
            </div>
            <ul className="mt-6 space-y-3">
              {SOURCING_PATH.map((text, i) => (
                <li key={text} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-black" style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}>
                    {i + 1}
                  </div>
                  <p className="text-sm font-semibold" style={{ color: "var(--c-text-primary)" }}>{text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <PrimaryButton onClick={() => onOpenModal("product")}>
                <Send size={16} className="rotate-45" />
                Submit a Requirement
              </PrimaryButton>
            </div>
          </Reveal>

          {/* Supplying path */}
          <Reveal
            index={1}
            step={100}
            className="rounded-2xl p-8 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md lg:p-10"
            style={{ border: "1px solid var(--c-border)", backgroundColor: "var(--c-surface)" }}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}>
                <Users size={24} strokeWidth={2} />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em]" style={{ color: "var(--c-accent)" }}>For Suppliers & Labour</p>
                <h3 className="text-lg font-extrabold" style={{ color: "var(--c-text-primary)" }}>If You're Supplying</h3>
              </div>
            </div>
            <ul className="mt-6 space-y-3">
              {SUPPLYING_PATH.map((text, i) => (
                <li key={text} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-black" style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}>
                    {i + 1}
                  </div>
                  <p className="text-sm font-semibold" style={{ color: "var(--c-text-primary)" }}>{text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <SecondaryButton onClick={() => onOpenModal("manpower")}>
                <ListChecks size={16} />
                List Your Availability
              </SecondaryButton>
            </div>
          </Reveal>
        </div>

        {/* Trust strip */}
        <Reveal
          delay={100}
          className="mt-10 grid grid-cols-1 gap-6 rounded-2xl p-6 sm:grid-cols-3"
          style={{ border: "1px solid var(--c-border)", backgroundColor: "var(--c-surface)" }}
        >
          {[
            { icon: ShieldCheck, text: "Every listing and requirement reviewed by our team" },
            { icon: Boxes, text: "Materials and manpower handled the same simple way" },
            { icon: CheckCircle2, text: "No online payment needed to submit or respond" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--c-accent-soft)", color: "var(--c-accent)" }}>
                <Icon size={18} strokeWidth={2.2} />
              </div>
              <p className="pt-1.5 text-sm font-bold" style={{ color: "var(--c-text-primary)" }}>{text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Call to Action                                                    */
/* ------------------------------------------------------------------ */
function HowItWorksCTA({ onOpenModal }) {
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
            Your First Step Takes Two Minutes
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm font-medium sm:text-base" style={{ color: "var(--c-text-inverse-muted)" }}>
            Submit your requirement or list your availability now — our team
            takes it from there.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton onClick={() => onOpenModal("product")}>
              <Send size={18} className="rotate-45" />
              Post a Requirement
            </PrimaryButton>
            <SecondaryButton dark onClick={() => onOpenModal("manpower")}>
              List Your Availability
            </SecondaryButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
