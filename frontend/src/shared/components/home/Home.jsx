import { useState, useEffect, useCallback, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  Building2,
  HardHat,
  Users,
  Package,
  ClipboardCheck,
  Handshake,
  Target,
  Eye,
  Compass,
  CheckCircle2,
  Quote,
  Star,
  Send,
  Layers,
  Boxes,
  Ruler,
  Zap,
  Droplets,
  Wrench,
  ShieldCheck,
  Truck,
  Paintbrush,
  HardDrive,
  UserCog,
  Hammer,
  Flame,
  ClipboardList,
  UserCheck,
  Cog,
  X,
} from "lucide-react";



/* ------------------------------------------------------------------ */
/* Scroll Reveal Component                                            */
/* ------------------------------------------------------------------ */
function useReveal(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Reveal({ as: Tag = "div", children, className = "", delay = 0, style = {}, ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 600ms cubic-bezier(.16,1,.3,1) ${delay}ms, transform 600ms cubic-bezier(.16,1,.3,1) ${delay}ms`,
        fontFamily: "'Poppins', sans-serif",
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Data Definitions — 3 Colors Only: #0E1F4B, #FFFFFF, #F1701A       */
/* ------------------------------------------------------------------ */

const HERO_SLIDES = [
  {
    title: "Submit Your Construction Project Requirement",
    highlight: "in Four Simple Steps",
    text: "Post your residential, commercial, or industrial project needs once. Our procurement desk routes your requirement directly to verified suppliers and contractors across India.",
    ctaText: "Submit Builder Bid",
    modalType: "Builder Bid",
    icon: Building2,
    badgeText: "Direct Builder Connect",
    bgImage: "/img2.png",
  },
  {
    title: "Submit Your Site Material & Labour Requirement",
    highlight: "in Four Simple Steps",
    text: "Executing a specialized package? Raise your site-level material or labour requirement and let Build Bid India source verified suppliers directly for your site schedule.",
    ctaText: "Submit Sub-Contractor Bid",
    modalType: "Sub-Contractor Bid",
    icon: HardHat,
    badgeText: "Fast Site Sourcing",
    bgImage: "/india.png",
  },
  {
    title: "Register Your Available Workforce & Skilled Trades",
    highlight: "in Four Simple Steps",
    text: "List your available masons, bar benders, electricians, and engineers. We match your workforce directly against incoming builder and contractor requirements.",
    ctaText: "Register Manpower Supply",
    modalType: "Manpower Supply Registration",
    icon: Users,
    badgeText: "Verified Labour Network",
    bgImage: "/img3.png",
  },
];

/* Dedicated image constants — each section pulls its own distinct visual,
   never reused from the hero banner or from another section. */
const BUILDER_BID_IMAGE = "/builder-bid-section.png";
const SUBCONTRACTOR_BID_IMAGE = "/subcontractor-bid-section.png";
const MANPOWER_BID_IMAGE = "/manpower-bid-section.png";

const OUR_BIDS_DATA = [
  {
    id: "builder-bids",
    title: "Builder / Company Bids",
    badge: "FOR BUILDERS & DEVELOPERS",
    modalType: "Builder Bid",
    image: "./builder.png",
    what: "For developers and construction companies handling large, multi-phase projects — Builder Bids cover your entire material and manpower scope under one dedicated procurement file, reviewed personally by our team rather than a generic listing.",
    how: "Share your BOQ once, and a dedicated account coordinator takes it from there — cross-checking quantities, confirming supplier credentials, and lining up quotations so you're comparing real, verified offers instead of chasing vendors yourself.",
    keywords: [
      "Zero Commission",
      "Verified Suppliers",
      "Direct Connect",
      "Fast Tender Support",
      "Transparent Process",
    ],
  },
  {
    id: "subcontractor-bids",
    title: "Sub-Contractor Bids",
    badge: "FOR CONTRACTORS & SITE TEAMS",
    modalType: "Sub-Contractor Bid",
    image: "./sub-const.png",
    what: "Built for the reality of site execution — when a specific package needs materials or crew fast, and a full tendering cycle simply isn't an option. This channel is for civil, MEP, finishing, and structural teams working against a live schedule.",
    how: "Flag the shortage with your site location and deadline, and our desk pulls from suppliers already active in that region — cutting the usual back-and-forth so you're not losing site-days waiting on a quote.",
    keywords: [
      "Rapid Procurement",
      "Quick Connections",
      "Reliable Service",
      "Genuine Suppliers",
      "Dedicated Support",
    ],
  },
];

const MANPOWER_BIDS_DATA = {
  title: "Manpower Bids & Workforce Sourcing",
  modalType: "Manpower Bid",
  image: "/manpower.png",
  what: "A dedicated channel for sourcing construction workforce — separate from material procurement — built for the specific pace at which labour shortages actually happen: suddenly, and usually mid-project.",
  who: "Project Managers, Contractors, Site Engineers, and Builders requiring site crews ranging from 5 to 500+ workers.",
  how: "Tell us the trade, headcount, and site location. Your requirement is checked against our registry of active labour contractors and crew leads, and a coordinator follows through until the crew is actually on-site.",
  benefits: [
    { icon: Zap, title: "Fast Connect", desc: "Instant matching with available crews — same-day response, no waiting on cold calls." },
    { icon: Users, title: "Scalable Workforce", desc: "From a 5-person crew to a 500+ strong deployment, without middleman markups." },
    { icon: ShieldCheck, title: "Trusted & Verified", desc: "Every supplier's background and crew capability is checked before you connect." },
    { icon: Compass, title: "Pan India Coverage", desc: "Access a wide network of contractors and labour suppliers across India." },
    { icon: Handshake, title: "Dedicated Support", desc: "A real coordinator stays with you from requirement to on-site placement." },
    { icon: ClipboardCheck, title: "Transparent Process", desc: "Clear communication and status updates from submission to final placement." },
  ],
};

const SUPPLIER_NETWORK_DATA = [
  {
    title: "Manpower Supply Network",
    subtitle: "Register your available workforce",
    icon: Users,
    modalType: "Manpower Supply Registration",
    about: "Designed for labour contractors, manpower agencies, and trade crew leaders to register available workforce categories for live construction deployments.",
    how: "Submit workforce availability → Team verifies crew size and trade skills → Your profile is cataloged in the Manpower Registry → Matched with active builder requirements.",
  },
  {
    title: "Material Supply Network",
    subtitle: "Register your construction products",
    icon: Package,
    modalType: "Material Supply Registration",
    about: "A dedicated channel for manufacturers, authorized distributors, and stockists to supply cement, steel, bricks, chemicals, and machinery to vetted buyers.",
    how: "Register product catalog & supply capacity → Team reviews pricing & supply regions → Catalog added to Material Registry → Instant connection on matching buyer bids.",
  },
];

const PROCUREMENT_PRODUCTS = [
  { name: "Cement", spec: "OPC 43/53, PPC, White Cement", icon: Layers, count: "50+ Brands" },
  { name: "Steel", spec: "TMT Rebars Fe500D, Structural Steel", icon: Ruler, count: "Verified Mills" },
  { name: "Bricks", spec: "Red Clay, Fly Ash, AAC Blocks", icon: Boxes, count: "Direct Kilns" },
  { name: "Sand", spec: "River Sand, M-Sand, P-Sand", icon: Layers, count: "Quarry Direct" },
  { name: "Paint", spec: "Emulsions, Primers, Waterproofing", icon: Paintbrush, count: "Top Brands" },
  { name: "Plumbing", spec: "CPVC, UPVC, Drainage & Fittings", icon: Droplets, count: "IS Certified" },
  { name: "Electrical", spec: "Armoured Cables, Wires, Switchgear", icon: Zap, count: "Industrial Grade" },
  { name: "Hardware", spec: "Fasteners, Anchors, Formwork Props", icon: Wrench, count: "Bulk Supply" },
  { name: "Safety Equipment", spec: "Helmets, Harnesses, Netting, Boots", icon: ShieldCheck, count: "Certified" },
  { name: "Machinery", spec: "Excavators, Mixers, Cranes, Lifts", icon: Truck, count: "Rental & Sale" },
];

const PROCUREMENT_MANPOWER = [
  { name: "Engineers", spec: "Civil, Mechanical, Electrical, QA/QC", icon: HardDrive, tag: "Technical" },
  { name: "Supervisors", spec: "Site Foremen, Safety Officers, Surveyors", icon: UserCog, tag: "Management" },
  { name: "Masons", spec: "Brickwork, Plastering, Tile Laying", icon: Hammer, tag: "Skilled" },
  { name: "Carpenters", spec: "Shuttering, Formwork, Interior Fit-Out", icon: Hammer, tag: "Skilled" },
  { name: "Electricians", spec: "High Tension, Wiring, Panel Board", icon: Zap, tag: "Licensed" },
  { name: "Plumbers", spec: "Sanitary Lines, High-Rise Piping", icon: Droplets, tag: "Skilled" },
  { name: "Welders", spec: "Arc, MIG, Structural Fabrication", icon: Flame, tag: "Certified" },
  { name: "Painters", spec: "Exterior Emulsion, Texture, Epoxy", icon: Paintbrush, tag: "Skilled" },
  { name: "Helpers", spec: "Material Loading, Concrete Pouring, Site Cleanup", icon: UserCheck, tag: "Unskilled" },
  { name: "Machine Operators", spec: "JCB, Crane, Excavator, Batching Plant", icon: Cog, tag: "Certified" },
];

const WHY_CHOOSE = [
  {
    icon: Send,
    title: "Easy Requirement Submission",
    desc: "One structured digital form for builders, sub-contractors, and suppliers. No scattered phone calls or lost messages.",
  },
  {
    icon: HardHat,
    title: "Construction-Focused Platform",
    desc: "Built exclusively for civil, commercial, and industrial construction ecosystems — not a generic multi-category marketplace.",
  },
  {
    icon: Package,
    title: "Procurement Desk Support",
    desc: "Our human procurement team manually verifies and routes every BOQ requirement to matching certified suppliers.",
  },
  {
    icon: Users,
    title: "Vetted Manpower Network",
    desc: "Direct access to registered labor contractors and trade crews across India, categorized by skill level and capacity.",
  },
  {
    icon: ClipboardCheck,
    title: "Organized Data Management",
    desc: "Every submission is stored in structured Google Sheet tabs, ensuring full transparency, auditability, and zero data loss.",
  },
  {
    icon: Handshake,
    title: "Dedicated Support Team",
    desc: "A real project manager is assigned to facilitate connections between buyer and seller until final contract closure.",
  },
];

const TESTIMONIALS = [
  {
    name: "Rajesh Kumar",
    role: "Managing Director",
    company: "RK Infrastructure",
    text: "Build Bid India eliminated the headache of cold-calling material suppliers. We posted our 400-ton steel and cement requirement, and their team matched us with verified distributors within 48 hours. Saved us nearly 6% on procurement costs.",
    rating: 5,
    tag: "BUILDER BID",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250"
  },
  {
    name: "Priya Mehta",
    role: "Lead Sub-Contractor",
    company: "Mehta Structural Works",
    text: "When our site faced a sudden shortage of 25 shuttering carpenters and masons, traditional agencies were taking weeks. Build Bid India's Manpower registry connected us with a reliable labour contractor in Pune the very next morning.",
    rating: 5,
    tag: "MANPOWER BID",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250"
  },
];

/* ------------------------------------------------------------------ */
/* Main Home Component                                                 */
/* ------------------------------------------------------------------ */
export default function Home() {
  const navigate = useNavigate();

  const openModal = (contextType) => {
    // Map every modalType used on the home page to its correct route
    const ROUTE_MAP = {
      "Builder Bid":                    "/BuilderBidRegistration",
      "Sub-Contractor Bid":             "/registration/sub-contractor-bid",
      "Manpower Bid":                   "/registration/manpower-requirement",
      "Manpower Supply Registration":   "/registration/manpower-supply",
      "Material Supply Registration":   "/registration/material-supply",
      "Equipment Rental Registration":  "/registration/equipment-rental",
      "Consultant Registration":        "/registration/consultant",
      "Tender Submission":              "/tender-submission",
      "Contractor Bid Submission":      "/contractor-bid-submission",
    };
    const route = ROUTE_MAP[contextType];
    if (route) {
      navigate(route);
    } else {
      // fallback — should not happen if all modalTypes are mapped
      navigate("/");
    }
  };

  return (
    <div className="w-full bg-[#FFFFFF] font-sans text-[#0E1F4B] antialiased selection:bg-[#F1701A] selection:text-white font-poppins">
      {/* 1. Hero Slider Section with Auto-Moving Fast Smooth Image Transition */}
      <HeroSliderSection onOpenModal={openModal} />

      {/* 2. About Build Bid India */}
      <AboutSection onOpenModal={openModal} />

      {/* 3. Our Bids */}
      <OurBidsSection onOpenModal={openModal} />

      {/* 4. Manpower Bids */}
      <ManpowerBidsSection onOpenModal={openModal} />

      {/* 5. Supplier Network */}
      <SupplierNetworkSection onOpenModal={openModal} />

      {/* 6. Procurement Categories */}
      <ProcurementCategoriesSection onOpenModal={openModal} />

      {/* 7. Why Choose Build Bid India */}
      <WhyChooseSection />

      {/* 8. Testimonials */}
      <TestimonialsSection />

      {/* 9. Call to Action */}
      <CTASection onOpenModal={openModal} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Hero Slider Section (Auto background image smooth cross-fade)  */
/* ------------------------------------------------------------------ */

function HeroSliderSection({ onOpenModal }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 2000); // 1.5s auto transition
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const activeSlide = HERO_SLIDES[currentSlide];

  return (
    <section
      className="relative overflow-hidden bg-[#0E1F4B] text-white flex flex-col justify-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ── DESKTOP: Full-bleed background images (hidden on mobile) ── */}
      <div className="absolute inset-0 z-0 overflow-hidden hidden sm:block">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-all duration-[1500ms] ease-in-out ${currentSlide === idx ? "opacity-100 scale-100 z-10" : "opacity-0 scale-105 z-0"
              }`}
          >
            <img
              src={slide.bgImage}
              alt={slide.title}
              className="h-full w-full object-cover object-center"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20 z-10" />
      </div>

      {/* ── MOBILE: stacked — text on top, image below ── */}
      <div className="block sm:hidden">
        {/* Text content */}
        <div className="px-5 pt-10 pb-6 text-center">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={idx}
              className={`space-y-4 transition-all duration-500 ${currentSlide === idx ? "block" : "hidden"}`}
            >
              <span className="inline-block rounded bg-[#F1701A]/20 border border-[#F1701A]/40 px-3 py-1 text-[11px] font-bold text-[#F1701A] uppercase tracking-wider">
                {slide.badgeText}
              </span>
              <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-white">
                {slide.title}
              </h1>
              <p className="text-sm font-medium leading-relaxed text-white/80">
                {slide.text}
              </p>
              <div className="flex flex-col items-center gap-3 pt-2">
                <button
                  onClick={() => onOpenModal(slide.modalType)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded bg-[#F1701A] px-6 py-3 text-sm font-bold text-white shadow-md"
                >
                  <Send size={14} className="rotate-45" />
                  {slide.ctaText}
                </button>
                <a
                  href="#our-bids"
                  className="inline-flex w-full items-center justify-center gap-2 rounded border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white"
                >
                  Explore Bids <ChevronRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Image shown BELOW text on mobile — full-bleed, fully covers the frame */}
        <div className="relative w-full overflow-hidden" style={{ height: "260px" }}>
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-all duration-[1500ms] ease-in-out ${currentSlide === idx ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
            >
              <img
                src={slide.bgImage}
                alt={slide.title}
                className="block h-full w-full object-cover object-center"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F4B]/60 to-transparent" />
            </div>
          ))}
        </div>

        {/* Mobile slider controls */}
        <div className="flex items-center justify-center gap-3 py-4 -mt-5 relative z-10">
          <button onClick={prevSlide} aria-label="Previous Slide"
            className="flex h-7 w-7 items-center justify-center rounded border border-white/40 bg-black/20 text-white">
            <ChevronLeft size={14} />
          </button>
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((_, idx) => (
              <button key={idx} onClick={() => setCurrentSlide(idx)} aria-label={`Slide ${idx + 1}`}
                className={`h-1 rounded-full transition-all duration-500 ${currentSlide === idx ? "w-8 bg-[#F1701A]" : "w-4 bg-white/50"}`}
              />
            ))}
          </div>
          <button onClick={nextSlide} aria-label="Next Slide"
            className="flex h-7 w-7 items-center justify-center rounded border border-white/40 bg-black/20 text-white">
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* ── DESKTOP: Text + controls (hidden on mobile) ── */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full flex-grow flex-col justify-center animate-fade-up [animation-delay:150ms] hidden sm:flex py-20 lg:py-24 min-h-[580px] lg:min-h-[680px]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 relative">
            <div className="grid">
              {HERO_SLIDES.map((slide, idx) => (
                <div
                  key={idx}
                  className={`col-start-1 row-start-1 space-y-6 transition-all duration-700 ease-in-out ${currentSlide === idx ? "opacity-100 z-10 translate-y-0 pointer-events-auto" : "opacity-0 z-0 translate-y-2 pointer-events-none"
                    }`}
                >
                  <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
                    {slide.title}{" "}
                  </h1>
                  <p className="max-w-xl text-sm font-semibold leading-relaxed text-white/95 drop-shadow sm:text-base">
                    {slide.text}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => onOpenModal(slide.modalType)}
                      className="inline-flex items-center gap-2 rounded bg-[#F1701A] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:bg-[#d65e10] hover:-translate-y-0.5"
                    >
                      <Send size={16} className="rotate-45" />
                      {slide.ctaText}
                    </button>
                    <a
                      href="#our-bids"
                      className="inline-flex items-center gap-2 rounded border border-white bg-white/20 px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#0E1F4B] hover:-translate-y-0.5 backdrop-blur-sm"
                    >
                      Explore Bids
                      <ChevronRight size={16} />
                    </a>
                  </div>
                  <div className="pt-6 flex flex-wrap items-center gap-6 text-[11px] sm:text-xs text-white font-bold drop-shadow">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 size={16} className="text-[#F1701A]" />
                      <span>Verified Direct Connect</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 size={16} className="text-[#F1701A]" />
                      <span>Zero Commission Markup</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 size={16} className="text-[#F1701A]" />
                      <span>Google Sheet Registry</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Desktop slider controls */}
      <div className="relative z-20 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 mt-auto pt-0 flex items-center justify-end gap-4 pb-4 hidden sm:flex">
        <button onClick={prevSlide} aria-label="Previous Slide"
          className="flex h-8 w-8 items-center justify-center rounded border border-white/40 bg-black/20 text-white backdrop-blur-sm transition-colors hover:bg-black/40 hover:border-white/60">
          <ChevronLeft size={16} />
        </button>
        <div className="flex items-center gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <button key={idx} onClick={() => setCurrentSlide(idx)} aria-label={`Go to slide ${idx + 1}`}
              className={`relative h-1 transition-all duration-500 rounded-full ${currentSlide === idx ? "w-10 bg-[#F1701A]" : "w-6 bg-white/60 hover:bg-white"}`}
            />
          ))}
        </div>
        <button onClick={nextSlide} aria-label="Next Slide"
          className="flex h-8 w-8 items-center justify-center rounded border border-white/40 bg-black/20 text-white backdrop-blur-sm transition-colors hover:bg-black/40 hover:border-white/60">
          <ChevronRight size={16} />
        </button>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. About Build Bid India (SEO-optimized copy)                      */
/* ------------------------------------------------------------------ */
function AboutSection({ onOpenModal }) {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FFFFFF] relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
          {/* Left Column: Visual Stack */}
          <div className="lg:col-span-5 relative">
            <div className="relative overflow-hidden rounded-3xl border border-[#0E1F4B]/15 bg-[#0E1F4B] shadow-xl">
              <img
                src="/img.png"
                alt="Build Bid India — Trusted Construction Procurement Team"
                className="h-[260px] w-full object-cover object-center sm:h-[420px] lg:h-[480px]"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F4B]/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs font-bold text-white sm:text-[#F1701A] uppercase tracking-wider">INDIA'S TRUSTED CONSTRUCTION NETWORK</span>
                <p className="mt-1 text-xl font-bold text-white">Reliable Procurement. Better Projects.</p>
              </div>
            </div>

            {/* Overlapping Badge */}
            <div className="absolute -bottom-6 -right-6 hidden sm:flex items-center gap-4 rounded-2xl border border-[#0E1F4B]/15 bg-white p-5 shadow-xl max-w-xs">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EA] text-[#F1701A]">
                <Handshake size={26} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0E1F4B]">Verified Suppliers. Direct Connections.</p>
                <p className="text-xs text-[#0E1F4B]/70 font-medium">Zero commission, zero middlemen, full transparency</p>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative */}
          <div className="lg:col-span-7 space-y-6 text-center sm:text-left">
            <Reveal>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0E1F4B] sm:text-4xl lg:text-5xl leading-tight">
                India's Trusted Construction Procurement Network
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <p className="text-base font-medium leading-relaxed text-[#0E1F4B]/80 sm:text-lg">
                Build Bid India is a trusted procurement platform connecting genuine buyers with
                verified suppliers and verified contractors across the country. We built a secure
                platform that removes middlemen from construction sourcing — giving builders,
                contractors, and suppliers a direct, transparent process for every requirement,
                backed by fast response and quick bid matching from our dedicated support team.
              </p>
            </Reveal>

            {/* Vision, Mission, Objective Cards Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 pt-2 text-left">
              <div className="rounded-2xl border border-[#0E1F4B]/15 bg-white p-5 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E1F4B] text-white mb-3 mx-auto sm:mx-0">
                  <Eye size={20} />
                </div>
                <h3 className="text-base font-bold text-[#0E1F4B] text-center sm:text-left">Our Vision</h3>
                <p className="mt-1 text-xs text-[#0E1F4B]/70 leading-relaxed font-medium text-center sm:text-left">
                  To be India's most trusted network for verified suppliers, contractors, and
                  skilled construction manpower.
                </p>
              </div>

              <div className="rounded-2xl border border-[#0E1F4B]/15 bg-white p-5 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1701A] text-white mb-3 mx-auto sm:mx-0">
                  <Target size={20} />
                </div>
                <h3 className="text-base font-bold text-[#0E1F4B] text-center sm:text-left">Our Mission</h3>
                <p className="mt-1 text-xs text-[#0E1F4B]/70 leading-relaxed font-medium text-center sm:text-left">
                  Deliver instant matching between genuine project requirements and reliable,
                  quality-assured suppliers — fast.
                </p>
              </div>

              <div className="rounded-2xl border border-[#0E1F4B]/15 bg-white p-5 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E1F4B] text-white mb-3 mx-auto sm:mx-0">
                  <Compass size={20} />
                </div>
                <h3 className="text-base font-bold text-[#0E1F4B] text-center sm:text-left">Platform Objective</h3>
                <p className="mt-1 text-xs text-[#0E1F4B]/70 leading-relaxed font-medium text-center sm:text-left">
                  A secure platform with organized registries ensuring zero commission,
                  full transparency, and dependable procurement outcomes.
                </p>
              </div>
            </div>

            <Reveal delay={200} className="pt-4 flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-start gap-4">
              <Link
                to="/about"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#0E1F4B] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:bg-[#F1701A] hover:-translate-y-0.5"
              >
                Learn More About Us
                <ArrowRight size={16} />
              </Link>

              <button
                onClick={() => onOpenModal("Builder Bid")}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#0E1F4B]/20 bg-white px-7 py-3.5 text-sm font-bold text-[#0E1F4B] transition-all duration-300 hover:bg-[#0E1F4B] hover:text-white"
              >
                Submit Project Requirement
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Our Bids                                                        */
/* ------------------------------------------------------------------ */
function OurBidsSection({ onOpenModal }) {
  return (
    <section id="our-bids" className="py-20 lg:py-28 bg-[#FFFFFF] border-t border-[#0E1F4B]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0E1F4B]/20 bg-white px-4 py-1.5 text-xs font-bold text-[#0E1F4B]">
            <Building2 size={14} className="text-[#F1701A]" />
            STRUCTURED PROCUREMENT CHANNELS
          </div>
          <h2 className="text-3xl font-extrabold text-[#0E1F4B] sm:text-4xl lg:text-5xl">
            Our Bidding Channels
          </h2>
          <p className="text-base text-[#0E1F4B]/80 font-medium leading-relaxed">
            Whether you are running a full-scale housing development or executing a specialized site package, submit your requirement for verified sourcing in four simple steps.
          </p>
        </div>

        <div className="mt-20 space-y-24">
          {OUR_BIDS_DATA.map((bid, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={bid.id}
                className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
              >
                {/* Text Content */}
                <Reveal
                  className={`lg:col-span-7 space-y-5 text-center sm:text-left ${isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                >
                  <h3 className="text-2xl font-extrabold text-[#0E1F4B] sm:text-3xl lg:text-4xl leading-tight">
                    {bid.title}
                  </h3>

                  <p className="text-base text-[#0E1F4B]/80 font-medium leading-relaxed">
                    {bid.what}
                  </p>

                  <p className="text-base text-[#0E1F4B]/80 font-medium leading-relaxed">
                    {bid.how}
                  </p>

                  {/* Keyword tags — plain text, no card */}
                  <div className="flex flex-wrap justify-center sm:justify-start gap-x-2 gap-y-2 pt-1">
                    {bid.keywords.map((kw, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0E1F4B]">
                        <CheckCircle2 size={14} className="text-[#F1701A]" />
                        {kw}
                        {i < bid.keywords.length - 1 && <span className="hidden sm:inline text-[#0E1F4B]/20 pl-1">|</span>}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3">
                    <button
                      onClick={() => onOpenModal(bid.modalType)}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#0E1F4B] px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#F1701A] hover:-translate-y-0.5"
                    >
                      Submit {bid.title}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </Reveal>

                {/* Image */}
                <Reveal
                  delay={100}
                  className={`lg:col-span-5 ${isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                >
                  <div className="relative overflow-hidden rounded-3xl border border-[#0E1F4B]/15 bg-[#0E1F4B] shadow-xl">
                    <img
                      src={bid.image}
                      alt={`${bid.title} — Build Bid India`}
                      className="h-[240px] w-full object-cover object-center sm:h-[340px] lg:h-[380px]"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F4B]/80 via-transparent to-transparent" />
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Manpower Bids                                                   */
/* ------------------------------------------------------------------ */
function ManpowerBidsSection({ onOpenModal }) {
  const data = MANPOWER_BIDS_DATA;

  return (
    <section className="relative overflow-hidden text-white">
      {/* Full-bleed background image — desktop/tablet only.
          On mobile a busy dark-overlay background reads as broken/illegible,
          so instead we stack: text first, then a clean full-cover image below,
          matching the pattern used in the hero and Our Bids sections. */}
      <div className="absolute inset-0 z-0 hidden sm:block">
        <img
          src={data.image}
          alt="Manpower Bids — Construction Workforce Sourcing"
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E1F4B]/95 via-[#0E1F4B]/70 to-[#0E1F4B]/20" />
      </div>

      {/* Solid mobile background so text stays readable without the image behind it */}
      <div className="absolute inset-0 z-0 bg-[#0E1F4B] sm:hidden" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-start gap-10 sm:gap-12 lg:grid-cols-12">
          {/* Left Narrative */}
          <Reveal className="lg:col-span-6 space-y-5 text-center sm:text-left">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl leading-tight">
              {data.title}
            </h2>

            <p className="text-base text-white/85 font-medium leading-relaxed max-w-xl mx-auto sm:mx-0">
              {data.what}
            </p>

            <p className="text-base text-white/75 font-medium leading-relaxed max-w-xl mx-auto sm:mx-0">
              {data.how} Built for {data.who.toLowerCase()}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-start gap-4">
              <button
                onClick={() => onOpenModal(data.modalType)}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-[#F1701A] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#d65e10] hover:-translate-y-0.5"
              >
                <Users size={18} />
                Submit Manpower Requirement
              </button>

              <button
                onClick={() => onOpenModal("Manpower Supply Registration")}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-[#0E1F4B] hover:-translate-y-0.5"
              >
                <UserCheck size={18} />
                Become a Supplier
              </button>
            </div>

            {/* Mobile-only image — full-bleed cover, placed below the text content */}
            <div className="relative -mx-4 mt-2 h-[220px] w-[calc(100%+2rem)] overflow-hidden sm:hidden">
              <img
                src={data.image}
                alt="Manpower Bids — Construction Workforce Sourcing"
                className="block h-full w-full object-cover object-center"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1F4B] via-[#0E1F4B]/20 to-transparent" />
            </div>
          </Reveal>

          {/* Right: White Overlay Card with Benefits Grid */}
          <Reveal delay={150} className="lg:col-span-6">
            <div className="rounded-3xl bg-white/95 backdrop-blur-sm p-6 sm:p-8 shadow-2xl">
              <p className="text-xs font-bold text-[#F1701A] uppercase tracking-wider mb-5 text-center sm:text-left">Why Use Manpower Bids?</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
                {data.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F1701A]/10 text-[#F1701A]">
                      <benefit.icon size={17} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#0E1F4B]">{benefit.title}</h4>
                      <p className="mt-1 text-xs text-[#0E1F4B]/70 font-medium leading-relaxed">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Supplier Network                                                */
/* ------------------------------------------------------------------ */
function SupplierNetworkSection({ onOpenModal }) {
  return (
    <section id="supplier-network" className="py-20 lg:py-28 bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0E1F4B]/20 bg-white px-4 py-1.5 text-xs font-bold text-[#0E1F4B]">
            <Compass size={14} className="text-[#F1701A]" />
            REGISTRY CHANNELS FOR VENDORS & SUPPLIERS
          </div>
          <h2 className="text-3xl font-extrabold text-[#0E1F4B] sm:text-4xl lg:text-5xl">
            Supplier & Workforce Network
          </h2>
          <p className="text-base text-[#0E1F4B]/80 font-medium leading-relaxed">
            Register your supply capabilities or available workforce teams to get matched directly with builder requirements across India.
          </p>
        </Reveal>

        {/* Two Premium Supplier Cards */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {SUPPLIER_NETWORK_DATA.map((item, idx) => (
            <Reveal
              key={idx}
              delay={idx * 150}
              className="rounded-3xl border border-[#0E1F4B]/15 bg-white p-6 sm:p-8 lg:p-10 shadow-sm transition-all duration-300 hover:border-[#F1701A] hover:shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left sm:justify-between border-b border-[#0E1F4B]/10 pb-6 mb-6 gap-4 sm:gap-0">
                  <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left gap-3 sm:gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0E1F4B] text-white">
                      <item.icon size={26} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#F1701A] uppercase tracking-wider">{item.subtitle}</p>
                      <h3 className="text-2xl font-bold text-[#0E1F4B]">{item.title}</h3>
                    </div>
                  </div>
                </div>

                <div className="space-y-6 text-center sm:text-left">
                  <div>
                    <h4 className="font-bold text-[#0E1F4B]/60 text-xs uppercase tracking-wider">About Channel</h4>
                    <p className="mt-1 text-sm text-[#0E1F4B]/80 leading-relaxed font-medium">{item.about}</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-[#0E1F4B]/60 text-xs uppercase tracking-wider">How It Works</h4>
                    <p className="mt-1 text-sm text-[#0E1F4B]/80 leading-relaxed font-medium">{item.how}</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-[#0E1F4B]/10">
                <button
                  onClick={() => onOpenModal(item.modalType)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F1701A] px-7 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-[#d65e10]"
                >
                  Register for {item.title.split(" ")[0]} Supply
                  <ArrowRight size={18} />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Procurement Categories                                          */
/* ------------------------------------------------------------------ */
function ProcurementCategoriesSection({ onOpenModal }) {
  const [activeTab, setActiveTab] = useState("products");

  return (
    <section id="procurement-categories" className="py-20 lg:py-28 bg-[#FFFFFF] border-t border-[#0E1F4B]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <Reveal className="text-center sm:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0E1F4B]/20 bg-white px-4 py-1.5 text-xs font-bold text-[#0E1F4B] mb-3">
              <Package size={14} className="text-[#F1701A]" />
              FULL-SPECTRUM DIRECTORY
            </div>
            <h2 className="text-3xl font-extrabold text-[#0E1F4B] sm:text-4xl lg:text-5xl">
              Procurement Categories
            </h2>
            <p className="mt-2 text-base text-[#0E1F4B]/80 font-medium max-w-xl mx-auto sm:mx-0">
              Select between building materials and technical construction manpower trades.
            </p>
          </Reveal>

          {/* Filter Tabs */}
          <Reveal delay={100} className="flex flex-col sm:flex-row items-stretch sm:items-center rounded-2xl bg-[#0E1F4B]/5 p-1.5 border border-[#0E1F4B]/15 w-full sm:w-auto">
            <button
              onClick={() => setActiveTab("products")}
              className={`flex items-center justify-center gap-2 rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-bold transition-all ${activeTab === "products" ? "bg-[#0E1F4B] text-white shadow-md" : "text-[#0E1F4B] hover:text-[#F1701A]"
                }`}
            >
              <Package size={16} />
              <span>Products ({PROCUREMENT_PRODUCTS.length})</span>
            </button>
            <button
              onClick={() => setActiveTab("manpower")}
              className={`flex items-center justify-center gap-2 rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-bold transition-all mt-1 sm:mt-0 ${activeTab === "manpower" ? "bg-[#0E1F4B] text-white shadow-md" : "text-[#0E1F4B] hover:text-[#F1701A]"
                }`}
            >
              <Users size={16} />
              <span>Manpower ({PROCUREMENT_MANPOWER.length})</span>
            </button>
          </Reveal>
        </div>

        {/* Tab Content Grid */}
        {activeTab === "products" ? (
          <div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROCUREMENT_PRODUCTS.slice(0, 8).map((prod, pIdx) => (
                <Reveal
                  key={pIdx}
                  delay={(pIdx % 4) * 80}
                  className="group flex flex-col items-center text-center sm:items-start sm:text-left justify-between rounded-2xl border border-[#0E1F4B]/15 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F1701A] hover:shadow-lg"
                >
                  <div className="flex flex-col items-center sm:items-start">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF3EA] text-[#F1701A] transition-colors group-hover:bg-[#F1701A] group-hover:text-white">
                      <prod.icon size={22} />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#0E1F4B]">{prod.name}</h3>
                    <p className="mt-1 text-xs text-[#0E1F4B]/70 font-medium leading-relaxed">{prod.spec}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#0E1F4B]/10 w-full">
                    <span className="text-[11px] font-bold text-[#0E1F4B]/60">{prod.count}</span>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={200} className="mt-12 text-center">
              <Link
                to="/procurement"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F1701A] px-8 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-[#0E1F4B] hover:-translate-y-0.5"
              >
                See More Categories
                <ArrowRight size={18} />
              </Link>
            </Reveal>
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROCUREMENT_MANPOWER.slice(0, 8).map((mp, mIdx) => (
                <Reveal
                  key={mIdx}
                  delay={(mIdx % 4) * 80}
                  className="group flex flex-col items-center text-center sm:items-start sm:text-left justify-between rounded-2xl border border-[#0E1F4B]/15 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F1701A] hover:shadow-lg"
                >
                  <div className="flex flex-col items-center sm:items-start w-full">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0E1F4B]/10 text-[#0E1F4B] transition-colors group-hover:bg-[#0E1F4B] group-hover:text-white">
                      <mp.icon size={22} />
                    </div>
                    <div className="mt-4 flex flex-col items-center gap-1 sm:flex-row sm:items-center sm:justify-between w-full">
                      <h3 className="text-lg font-bold text-[#0E1F4B]">{mp.name}</h3>
                      <span className="text-[10px] uppercase font-bold text-[#0E1F4B] bg-[#0E1F4B]/10 px-2 py-0.5 rounded">
                        {mp.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#0E1F4B]/70 font-medium leading-relaxed">{mp.spec}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#0E1F4B]/10 w-full">
                    <span className="text-[11px] font-bold text-[#F1701A]">Available Crews</span>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={200} className="mt-12 text-center">
              <Link
                to="/procurement"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F1701A] px-8 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-[#0E1F4B] hover:-translate-y-0.5"
              >
                See More Categories
                <ArrowRight size={18} />
              </Link>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Why Choose Build Bid India                                      */
/* ------------------------------------------------------------------ */
function WhyChooseSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] border-t border-[#0E1F4B]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0E1F4B]/20 bg-white px-4 py-1.5 text-xs font-bold text-[#0E1F4B]">
            <ShieldCheck size={14} className="text-[#F1701A]" />
            PLATFORM ADVANTAGES
          </div>
          <h2 className="text-3xl font-extrabold text-[#0E1F4B] sm:text-4xl lg:text-5xl">
            Why Choose Build Bid India?
          </h2>
          <p className="text-base text-[#0E1F4B]/80 font-medium leading-relaxed">
            We solve traditional construction procurement hassles through structured digital registries and human verification desks.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE.map((item, idx) => (
            <Reveal
              key={idx}
              delay={idx * 150}
              className="rounded-3xl border border-[#0E1F4B]/15 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F1701A] hover:shadow-xl text-center sm:text-left"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0E1F4B] text-white mb-6 mx-auto sm:mx-0">
                <item.icon size={26} />
              </div>
              <h3 className="text-xl font-bold text-[#0E1F4B]">{item.title}</h3>
              <p className="mt-3 text-sm text-[#0E1F4B]/80 leading-relaxed font-medium">{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Testimonials Section — 3-card grid                              */
/* ------------------------------------------------------------------ */
function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#F8FAFC] text-[#0E1F4B] relative overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Avenix
          </span>
          <h2 className="text-4xl font-extrabold text-[#0E1F4B] sm:text-5xl">
            Testimonial
          </h2>
          <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-500 max-w-2xl mx-auto">
            Read how builders, contractors, and material suppliers across India are transforming their procurement cycles and saving costs using Build Bid India's direct connection platform.
          </p>
        </div>

        {/* 2-Card Grid with Overlapping Portraits.
            The avatar overhangs the card's left edge via a negative offset,
            so on md/tablet widths (where side padding is tightest) that
            offset is scaled down to keep the photo from running off-screen. */}
        <div className="grid gap-y-12 gap-x-10 sm:gap-x-12 md:grid-cols-2 max-w-5xl mx-auto pt-4 px-6 sm:px-8 md:px-4 lg:px-0">
          {TESTIMONIALS.slice(0, 2).map((t, idx) => (
            <Reveal
              key={idx}
              delay={idx * 150}
              className="relative bg-white rounded-3xl p-8 shadow-[0_15px_30px_-5px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col sm:flex-row items-center gap-6 sm:pl-14 md:pl-16 lg:pl-20 mt-10 sm:mt-0"
            >
              {/* Overlapping Avatar Image */}


              {/* Card Details */}
              <div className="flex-grow space-y-3 text-center sm:text-left">
                <div>
                  <h4 className="text-xl font-bold text-[#0E1F4B]">{t.name}</h4>
                  <p className="text-sm font-semibold text-slate-400">
                    {t.role}
                  </p>
                </div>

                {/* Stars */}
                <div className="flex items-center justify-center sm:justify-start gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#F1701A" className="text-[#F1701A]" />
                  ))}
                  <span className="ml-2 text-[10px] font-bold uppercase tracking-widest text-[#F1701A] bg-[#F1701A]/10 border border-[#F1701A]/20 rounded-full px-2 py-0.5">
                    {t.tag}
                  </span>
                </div>

                {/* Testimonial Quote */}
                <p className="text-sm sm:text-base font-semibold leading-relaxed text-[#0E1F4B]/80 italic">
                  "{t.text}"
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 9. Call to Action (CTA)                                            */
/* ------------------------------------------------------------------ */
function CTASection({ onOpenModal }) {
  return (
    <section className="py-20 lg:py-24 bg-[#FFFFFF] relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean solid dark blue CTA container with NO background dot grid */}
        <div className="rounded-3xl bg-[#0E1F4B] p-8 sm:p-10 lg:p-16 text-white text-center shadow-2xl relative overflow-hidden border border-[#0E1F4B]">
          <Reveal className="relative max-w-3xl mx-auto space-y-6">
            <span className="inline-block rounded-full bg-[#F1701A]/20 border border-[#F1701A] px-4 py-1.5 text-xs font-bold text-[#F1701A] uppercase tracking-wider">
              START YOUR PROCUREMENT
            </span>

            <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl leading-tight">
              Ready to Submit Your Construction Requirement?
            </h2>

            <p className="text-base text-white/90 font-medium leading-relaxed max-w-2xl mx-auto">
              Whether you need bulk building materials, skilled trade manpower, or want to register as an authorized supplier, submit your details today.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => onOpenModal("Builder Bid")}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#F1701A] px-8 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-[#d65e10] hover:-translate-y-0.5"
              >
                Submit a Bid
                <ArrowRight size={18} />
              </button>

              {/* <button
                onClick={() => onOpenModal("Material Supply Registration")}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-bold text-[#0E1F4B] transition-all hover:bg-slate-100 hover:-translate-y-0.5"
              >
                Register Now
              </button> */}

              <Link
                to="/contact"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-8 py-4 text-base font-bold text-white transition-all hover:bg-white/20"
              >
                Contact Us
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Interactive Requirement Submission Modal                          */
/* ------------------------------------------------------------------ */
function RequirementModal({ contextType, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    category: "",
    details: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1F4B]/80 p-4 backdrop-blur-sm animate-fadeIn font-poppins">
      <div className="relative w-full max-w-lg rounded-3xl border border-[#0E1F4B]/20 bg-white p-6 sm:p-8 shadow-2xl">
        <button
          onClick={onClose}
          aria-label="Close Modal"
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl bg-[#0E1F4B]/10 text-[#0E1F4B] hover:bg-[#0E1F4B]/20 transition-colors"
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <div>
            <h3 className="text-2xl font-extrabold text-[#0E1F4B]">
              {contextType || "Requirement Submission"}
            </h3>

            <p className="mt-1 text-xs text-[#0E1F4B]/70 font-medium">
              Your details will be reviewed and logged in our dedicated Google Sheet tab.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0E1F4B] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Ramesh Verma"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#0E1F4B]/20 px-4 py-3 text-sm focus:border-[#F1701A] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0E1F4B] mb-1">
                    Company / Firm Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    placeholder="e.g. Verma Builders"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#0E1F4B]/20 px-4 py-3 text-sm focus:border-[#F1701A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0E1F4B] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#0E1F4B]/20 px-4 py-3 text-sm focus:border-[#F1701A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0E1F4B] mb-1">
                  Category / Product Scope
                </label>
                <input
                  type="text"
                  name="category"
                  placeholder="e.g. Cement, Steel, Masons, Shuttering"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#0E1F4B]/20 px-4 py-3 text-sm focus:border-[#F1701A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0E1F4B] mb-1">
                  Requirement Details & Quantity
                </label>
                <textarea
                  name="details"
                  rows={3}
                  placeholder="Describe your site location, quantities, and timelines..."
                  value={formData.details}
                  onChange={handleChange}
                  className="w-full resize-none rounded-xl border border-[#0E1F4B]/20 px-4 py-3 text-sm focus:border-[#F1701A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#F1701A] py-4 text-center font-bold text-white shadow-lg transition-all hover:bg-[#d65e10]"
              >
                Submit {contextType || "Requirement"}
              </button>
            </form>
          </div>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF3EA] text-[#F1701A]">
              <CheckCircle2 size={36} />
            </div>

            <h3 className="text-2xl font-bold text-[#0E1F4B]">
              Submission Received!
            </h3>

            <p className="text-sm text-[#0E1F4B]/80 leading-relaxed max-w-sm mx-auto font-medium">
              Your requirement has been logged in our Google Sheet tab registry. Our Build Bid India team will review your specifications and contact you shortly.
            </p>

            <button
              onClick={onClose}
              className="mt-4 rounded-xl bg-[#0E1F4B] px-8 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#F1701A]"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
