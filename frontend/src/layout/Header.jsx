import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Building2,
  HardHat,
  UserSquare2,
  Users,
  Truck,
  LayoutGrid,
  Wrench,
  Briefcase,
  ClipboardList,
  FileText,
  Send,
  FileCheck,
} from "lucide-react";
const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About us", to: "/about" },
  {
    label: "Bids",
    menuTitle: "All Bids",
    children: [
      { label: "Builder Bids", to: "/bids/builder", icon: Building2 },
      { label: "Sub-Contractor Bids", to: "/bids/sub-contractor", icon: HardHat },
      { label: "Tender Submission", to: "/tender-submission", icon: Briefcase },
    ],
  },
  { label: "Procurement", to: "/procurement" },
  { label: "Man power", to: "/ManPower" },
  {
    label: "Registration",
    menuTitle: "All Registrations",
    children: [
      { label: "Builder Bid Registration", to: "/BuilderBidRegistration", icon: Building2 },
      { label: "Sub-Contractor Bid Registration", to: "/registration/sub-contractor-bid", icon: HardHat },
      { label: "Labour Requirement Registration", to: "/registration/manpower-requirement", icon: UserSquare2 },
      { label: "Labour Supply Registration", to: "/registration/manpower-supply", icon: Users },
      { label: "Material Supply Registration", to: "/registration/material-supply", icon: Truck },
      { label: "Equipment Rental Registration", to: "/registration/equipment-rental", icon: Wrench },
      { label: "Consultant Registration", to: "/registration/consultant", icon: Briefcase },
      { label: "Tender Submission", to: "/tender-submission", icon: Briefcase },
      { label: "Contractor Bid Submission", to: "/contractor-bid-submission", icon: Briefcase },
    ],
  },
  { label: "Contact us", to: "/contact" },
];

export default function Header({
  cartCount = 3,
  onOpenRequirementModal,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDesktopDropdown, setOpenDesktopDropdown] = useState(null);
  const [openMobileDropdown, setOpenMobileDropdown] = useState(null);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200/80 shadow-sm animate-fade-down">
      <div className="flex w-full items-center justify-between py-2 pl-0 pr-4 lg:pr-8">

        {/* Logo */}
        <NavLink
          to="/"
          className="ml-4 flex shrink-0 items-center lg:ml-8"
        >
          <img
            src="/product-images/build.png"
            alt="Build Bids India"
            className="h-24 w-auto object-contain"
          />
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 lg:flex xl:gap-16">
          {NAV_LINKS.map((link) => {
            if (link.children) {
              const isOpen = openDesktopDropdown === link.label;

              // Bids: only 2 items, show them side-by-side as a 2-column grid.
              // Registration: 9 items, give it a wider panel with 2 columns
              // so the list isn't one long single-column strip.
              const isBids = link.label === "Bids";
              const isRegistration = link.label === "Registration";

              const cols = "grid-cols-1";

              // Registration panel: automatically sized to fit the content snuggly
              // with a maximum fallback to prevent viewport overflow on narrow screens.
              const panelWidth = isRegistration
                ? "w-max max-w-[92vw]"
                : isBids
                ? "w-[300px]"
                : "w-[340px]";

              // Registration panel: centered directly under the trigger
              // button instead of being pushed off to one side.
              const panelAlign = isRegistration
                ? "left-1/2 -translate-x-1/2"
                : isBids
                ? "left-0 -translate-x-28"
                : "left-0";

              return (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setOpenDesktopDropdown(link.label)}
                  onMouseLeave={() => setOpenDesktopDropdown(null)}
                >
                  <button
                    type="button"
                    className={`relative flex items-center gap-1 py-2 text-[15px] font-bold transition-colors ${
                      isOpen ? "text-[#F1701A]" : "text-gray-700 hover:text-[#F1701A]"
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      className={`absolute ${panelAlign} top-full pt-3 ${panelWidth}`}
                    >
                      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl">
                        {/* Header row */}
                        <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50 px-10 py-3">
                          <LayoutGrid size={16} className="text-[#0E1F4B]" />
                          <span className="text-sm font-bold text-[#0E1F4B]">
                            {link.menuTitle}
                          </span>
                        </div>

                        {/* Grid of items */}
                        <div className={`grid ${cols} gap-1 py-3 px-4`}>
                          {link.children.map((child) => {
                            const Icon = child.icon;
                            return (
                              <NavLink
                                key={child.label}
                                to={child.to}
                                onClick={() => setOpenDesktopDropdown(null)}
                                className={({ isActive }) =>
                                  `flex items-center gap-3 rounded-lg px-6 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                                    isActive
                                      ? "bg-[#FFF3EA] text-[#F1701A]"
                                      : "text-gray-700 hover:bg-gray-50"
                                  }`
                                }
                              >
                                <span className="flex w-5 shrink-0 items-center justify-center">
                                  {Icon && (
                                    <Icon
                                      size={17}
                                      className="text-[#F1701A]"
                                    />
                                  )}
                                </span>
                                <span className="leading-snug">{child.label}</span>
                              </NavLink>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `relative py-2 text-[15px] font-bold transition-colors ${
                    isActive
                      ? "text-[#0E1F4B] after:absolute after:bottom-0 after:left-1/2 after:h-[3px] after:w-8 after:-translate-x-1/2 after:rounded-full after:bg-[#F1701A]"
                      : "text-gray-700 hover:text-[#F1701A]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop Right Side */}
        <div className="hidden items-center gap-6 lg:flex"></div>

        {/* Mobile Menu Button */}
        <button
          className="flex h-10 w-10 items-center justify-center text-[#0E1F4B] lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              if (link.children) {
                const isOpen = openMobileDropdown === link.label;
                return (
                  <div key={link.label}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMobileDropdown(isOpen ? null : link.label)
                      }
                      className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-[15px] font-bold ${
                        isOpen ? "text-[#F1701A]" : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="ml-3 flex flex-col gap-1 border-l-2 border-[#FFF3EA] pl-3">
                        {link.children.map((child) => {
                          const Icon = child.icon;
                          return (
                            <NavLink
                              key={child.label}
                              to={child.to}
                              onClick={() => {
                                setMobileOpen(false);
                                setOpenMobileDropdown(null);
                              }}
                              className={({ isActive }) =>
                                `flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold ${
                                  isActive
                                    ? "bg-[#FFF3EA] text-[#F1701A]"
                                    : "text-gray-600 hover:bg-gray-50"
                                }`
                              }
                            >
                              {Icon && <Icon size={16} className="shrink-0 text-[#F1701A]" />}
                              {child.label}
                            </NavLink>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 text-[15px] font-bold ${
                      isActive
                        ? "bg-[#FFF3EA] text-[#F1701A]"
                        : "text-gray-700 hover:bg-gray-50"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              );
            })}
          </nav>

        </div>
      )}
    </header>
  );
}
