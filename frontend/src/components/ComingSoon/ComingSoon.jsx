import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, Clock, HardHat, Bell } from "lucide-react";

export default function ComingSoon() {
  const location = useLocation();
  const pageName = location.pathname
    .split("/")
    .filter(Boolean)
    .map((s) => s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()))
    .join(" → ") || "This Page";

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0E1F4B 0%, #1a3270 50%, #0E1F4B 100%)" }}
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glowing orb */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(241,112,26,0.15) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-xl mx-auto space-y-8">
        {/* Icon badge */}
        <div className="flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#F1701A] shadow-2xl shadow-orange-500/30">
            <HardHat size={40} className="text-white" />
          </div>
        </div>

        {/* Tag */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#F1701A]/40 bg-[#F1701A]/10 px-4 py-1.5">
          <Clock size={13} className="text-[#F1701A]" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#F1701A]">
            Under Construction
          </span>
        </div>

        {/* Heading */}
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl font-black text-white leading-tight">
            Coming <span className="text-[#F1701A]">Soon</span>
          </h1>
          <p className="text-base font-semibold text-white/60 uppercase tracking-wider">
            {pageName}
          </p>
        </div>

        {/* Description */}
        <p className="text-white/70 text-base leading-relaxed">
          We're building this section to serve the construction ecosystem better.
          Our team at <span className="text-[#F1701A] font-semibold">Build Bid India</span> is
          working hard to bring this page live soon.
        </p>

        {/* Divider */}
        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-white/10" />
          <Bell size={14} className="text-white/30" />
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#F1701A] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all hover:bg-[#d65e10] hover:-translate-y-0.5"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:-translate-y-0.5"
          >
            Contact Us
          </Link>
        </div>

        {/* Footer note */}
        <p className="text-white/30 text-xs">
          © {new Date().getFullYear()} Build Bid India. All rights reserved.
        </p>
      </div>
    </div>
  );
}
