import { useState, useEffect, useRef, createContext, useContext } from "react";
import {
  Mail,
  Phone,
  MessageCircle,
  Send,
  ArrowRight,
  CheckCircle2,
  Clock3,
  MapPin,
  ShieldCheck,
  Check,
  Building2,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Working drop-in versions of ./Reveal and ./StaggerGroup.            */
/* Same call signature as the rest of the site (as, direction, delay,  */
/* index, duration, className) — swap for your real imports when you   */
/* paste this in, or keep these, they behave the same way.             */
/*                                                                      */
/* How it works: each Reveal watches itself with IntersectionObserver. */
/* The moment it scrolls into view it fades/slides in once, and never  */
/* re-hides — so as you scroll down, each element (and each item in a  */
/* StaggerGroup, one after another via `step`) animates in right as    */
/* it reaches the viewport instead of everything appearing at once.    */
/* ------------------------------------------------------------------ */
const StaggerContext = createContext(0);

function StaggerGroup({ as: Tag = "div", step = 80, className = "", children }) {
  return (
    <StaggerContext.Provider value={step}>
      <Tag className={className}>{children}</Tag>
    </StaggerContext.Provider>
  );
}

const REVEAL_HIDDEN_TRANSFORM = {
  up: "translateY(28px)",
  down: "translateY(-28px)",
  left: "translateX(28px)",
  right: "translateX(-28px)",
  zoom: "scale(0.94)",
};

function Reveal({
  as: Tag = "div",
  direction = "up",
  delay = 0,
  index = null,
  duration = 700,
  className = "",
  style: styleProp,
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const step = useContext(StaggerContext);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Respect reduced-motion users: show immediately, skip the animation
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const totalDelay = delay + (index != null ? index * step : 0);
  const hidden = REVEAL_HIDDEN_TRANSFORM[direction] || REVEAL_HIDDEN_TRANSFORM.up;

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate(0,0) scale(1)" : hidden,
        transition: `opacity ${duration}ms cubic-bezier(0.16,1,0.3,1) ${totalDelay}ms, transform ${duration}ms cubic-bezier(0.16,1,0.3,1) ${totalDelay}ms`,
        willChange: "opacity, transform",
        ...styleProp,
      }}
      {...rest}
    />
  );
}

/* Word-by-word text reveal — for the hero headline only. Splits a      */
/* string into words and staggers each one in on scroll, so the        */
/* sentence assembles itself rather than fading in as one block.       */
function RevealText({ text, className = "", step = 55, baseDelay = 0 }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <Reveal
          as="span"
          key={`${word}-${i}`}
          direction="up"
          duration={520}
          delay={baseDelay + i * step}
          className={`inline-block mr-[0.28em] ${className}`}
        >
          {word}
        </Reveal>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Contact details — single source of truth                            */
/* ------------------------------------------------------------------ */
const CONTACT = {
  email: "surshkk@gmail.com",
  phoneDisplay: "+91 94447 72510",
  phoneTel: "+919444772510",
  whatsappNumber: "919444772510", // country code + number, no symbols
};

const CONTACT_METHODS = [
  {
    icon: Phone,
    label: "Call Us",
    value: CONTACT.phoneDisplay,
    href: `tel:${CONTACT.phoneTel}`,
    cta: "Tap to call",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: CONTACT.phoneDisplay,
    href: `https://wa.me/${CONTACT.whatsappNumber}`,
    cta: "Chat instantly",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    cta: "Send an email",
  },
];

const ENQUIRY_TYPES = ["Building Materials", "Construction Manpower", "General Enquiry", "Partnership / Supplier"];

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */
export default function ContactPage() {
  return (
    <div className="w-full overflow-x-hidden bg-white font-sans text-gray-900">
      <ContactHero />
      <ContactDetailsSection />
      <ContactFormSection />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                 */
/* ------------------------------------------------------------------ */
function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-[#0E1F4B] py-14 sm:py-20 lg:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(#1e2f63_1px,transparent_1px)] [background-size:26px_26px] opacity-50 pointer-events-none" />
      <div className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-[#F1701A]/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-[#F1701A]/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal
          as="span"
          className="inline-block rounded-full border border-[#F1701A]/40 bg-[#F1701A]/10 px-3.5 py-1.5 text-[10px] font-black tracking-[0.18em] text-[#F97316] uppercase backdrop-blur-sm sm:px-4 sm:text-xs"
        >
          Get In Touch
        </Reveal>

        <h1 className="mt-5 text-[28px] font-black leading-[1.18] tracking-tight text-white sm:text-5xl sm:leading-[1.12] lg:text-[52px]">
          <RevealText text="Let's Talk About Your" className="text-white" baseDelay={80} />{" "}
          <RevealText text="Next Project" className="text-[#F97316]" baseDelay={80 + 4 * 55} />
        </h1>

        <Reveal
          as="p"
          className="mx-auto mt-5 max-w-xl px-1 text-sm font-medium leading-relaxed text-slate-300 sm:mt-6 sm:text-lg"
        >
          Whether it&rsquo;s materials, manpower, or a quick question — reach out
          and our team will get back to you with the best quotation, fast.
        </Reveal>

        <Reveal as="div" className="mx-auto mt-8 flex w-full max-w-xs flex-col items-stretch gap-3 sm:mt-9 sm:max-w-none sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
          <a
            href="#contact-form"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F1701A] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_30px_rgba(241,112,26,0.4)] transition-all duration-300 hover:bg-[#d65e10] hover:-translate-y-0.5 hover:shadow-[0_14px_35px_rgba(241,112,26,0.5)] active:scale-[0.98] sm:w-auto sm:text-base"
          >
            <Send size={17} className="rotate-45 shrink-0" />
            Send a Message
          </a>
          <a
            href={`https://wa.me/${CONTACT.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5 active:scale-[0.98] sm:w-auto sm:text-base"
          >
            <MessageCircle size={18} className="shrink-0" />
            Chat on WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact details — three quick-contact cards                         */
/* ------------------------------------------------------------------ */
function ContactDetailsSection() {
  return (
    <section className="bg-slate-50/70 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal as="div" className="mx-auto max-w-xl text-center">
          <p className="text-xs font-black tracking-[0.2em] text-[#F1701A] uppercase sm:text-sm">REACH US DIRECTLY</p>
          <h2 className="relative mt-3 inline-block text-3xl font-black text-[#0E1F4B] sm:text-4xl">
            Three Ways to Connect
            <span className="absolute left-1/2 -bottom-2.5 h-[3px] w-12 -translate-x-1/2 rounded-full bg-[#F1701A]" />
          </h2>
          <p className="mt-6 text-sm font-semibold text-slate-500 sm:text-base">
            Pick whichever works best — a real person responds within 24 hours.
          </p>
        </Reveal>

        <StaggerGroup as="div" className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {CONTACT_METHODS.map(({ icon: Icon, label, value, href, cta }) => (
            <Reveal
              as="a"
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F1701A]/40 hover:shadow-xl sm:p-7"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF3EA] text-[#F1701A] transition-colors group-hover:bg-[#F1701A] group-hover:text-white">
                <Icon size={26} strokeWidth={2} />
              </div>
              <p className="mt-5 text-xs font-black uppercase tracking-wide text-slate-400">{label}</p>
              <p className="mt-1.5 text-lg font-black text-[#0E1F4B]">{value}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#F1701A]">
                {cta} <ArrowRight size={13} />
              </span>
            </Reveal>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact form — builds a WhatsApp deep link on submit                */
/* ------------------------------------------------------------------ */
function ContactFormSection() {
  const [submitted, setSubmitted] = useState(false);
  const [saveError, setSaveError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const entry = {
      name: formData.get("name") || "",
      phone: formData.get("phone") || "",
      email: formData.get("email") || "",
      category: formData.get("category") || "",
      message: formData.get("message") || "",
      submittedAt: new Date().toISOString(),
    };

    // Persist the enquiry (best-effort — never blocks the WhatsApp handoff)
    try {
      if (window.storage) {
        await window.storage.set(`contact:${Date.now()}`, JSON.stringify(entry), true);
      }
      setSaveError(false);
    } catch (err) {
      console.error("Could not persist enquiry:", err);
      setSaveError(true);
    }

    // Build a pre-filled WhatsApp message and hand it off immediately.
    // Browsers don't allow a page to send a WhatsApp message silently —
    // this opens the chat with everything already typed in, one tap from sent.
    const waText =
      `New enquiry from the website%0A%0A` +
      `*Name:* ${encodeURIComponent(entry.name)}%0A` +
      `*Phone:* ${encodeURIComponent(entry.phone)}%0A` +
      (entry.email ? `*Email:* ${encodeURIComponent(entry.email)}%0A` : "") +
      `*Category:* ${encodeURIComponent(entry.category || "Not specified")}%0A` +
      `*Message:* ${encodeURIComponent(entry.message || "-")}`;

    const waUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${waText}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setSubmitted(true);
  };

  return (
    <section id="contact-form" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="grid grid-cols-1 overflow-hidden rounded-3xl shadow-2xl lg:grid-cols-5">
        {/* Left info panel */}
        <Reveal
          as="div"
          className="relative flex flex-col justify-between overflow-hidden bg-[#0E1F4B] p-6 sm:p-8 lg:col-span-2 lg:p-10"
        >
          <div className="absolute inset-0 bg-[radial-gradient(#1e2f63_1px,transparent_1px)] [background-size:22px_22px] opacity-40 pointer-events-none" />
          <div className="absolute -right-14 -top-14 h-56 w-56 rounded-full bg-[#F1701A]/20 blur-3xl pointer-events-none" />

          <div className="relative">
            <p className="text-xs font-black tracking-[0.2em] text-[#F97316] uppercase">CONTACT INFO</p>
            <h3 className="mt-3 text-2xl font-black leading-tight text-white sm:text-3xl">
              We&rsquo;re Just a Message Away
            </h3>
            <p className="mt-4 text-sm font-medium leading-relaxed text-slate-300">
              Fill in the form and it opens straight into a WhatsApp chat with
              your details ready to send — no back and forth needed.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F97316]">
                  <Phone size={17} strokeWidth={2.2} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Phone / WhatsApp</p>
                  <p className="text-sm font-bold text-white">{CONTACT.phoneDisplay}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F97316]">
                  <Mail size={17} strokeWidth={2.2} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Email</p>
                  <p className="text-sm font-bold text-white">{CONTACT.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F97316]">
                  <Clock3 size={17} strokeWidth={2.2} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Response Time</p>
                  <p className="text-sm font-bold text-white">Within 24 hours, every time</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-10 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-sm">
            <ShieldCheck size={20} className="shrink-0 text-[#F97316]" />
            <p className="text-xs font-semibold text-slate-200">
              Your details go straight to our team — no spam, no cold calls.
            </p>
          </div>
        </Reveal>

        {/* Right form panel */}
        <div className="bg-white p-6 sm:p-8 lg:col-span-3 lg:p-10">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <Check size={34} strokeWidth={3} />
              </div>
              <h3 className="mt-5 text-2xl font-black text-[#0E1F4B]">Almost There!</h3>
              <p className="mt-2 max-w-sm text-sm font-medium text-slate-500">
                We&rsquo;ve opened WhatsApp with your enquiry pre-filled — just hit
                send in the chat window to reach our team.
              </p>
              {saveError && (
                <p className="mt-2 text-xs font-semibold text-amber-600">
                  (Note: this entry couldn&rsquo;t be saved for the demo — it will
                  work once connected to a live backend.)
                </p>
              )}
              <a
                href={`https://wa.me/${CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#F1701A] px-7 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#d65e10] hover:-translate-y-0.5"
              >
                <MessageCircle size={16} />
                Open WhatsApp Again
              </a>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-3 text-xs font-bold text-slate-400 underline underline-offset-2 hover:text-slate-600"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <>
              <h3 className="text-2xl font-black text-[#0E1F4B]">Send Us Your Requirement</h3>
              <p className="mt-2 text-sm font-medium text-slate-500">
                Takes less than a minute — we&rsquo;ll take it from there.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-700">Full Name *</label>
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="e.g. Rajesh Kumar"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium transition-colors focus:border-[#F1701A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-700">Phone Number *</label>
                    <input
                      required
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium transition-colors focus:border-[#F1701A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">Email (Optional)</label>
                  <input
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium transition-colors focus:border-[#F1701A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">Enquiry Type</label>
                  <select
                    name="category"
                    defaultValue=""
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium transition-colors focus:border-[#F1701A] focus:outline-none"
                  >
                    <option value="" disabled>Select a category</option>
                    {ENQUIRY_TYPES.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">Message *</label>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    placeholder="Tell us what you need — materials, quantity, manpower, project location, timeline..."
                    className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium transition-colors focus:border-[#F1701A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F1701A] py-3.5 text-center text-sm font-bold text-white shadow-lg transition-all duration-300 hover:bg-[#d65e10] hover:-translate-y-0.5 active:scale-[0.99]"
                >
                  <MessageCircle size={16} />
                  Send via WhatsApp
                </button>
                <p className="text-center text-[11px] font-semibold text-slate-400">
                  Opens WhatsApp with your message ready — just tap send.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
