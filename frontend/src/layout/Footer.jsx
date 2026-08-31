import { Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About us", to: "/about" },
  { label: "Builder bids", to: "/bids/builder" },
  { label: "Sub - Contractor Bids", to: "/bids/sub-contractor" },
  { label: "Manpower Bids", to: "/ManPower" },
  { label: "Procurement", to: "/procurement" },
  { label: "Contact Us", to: "/contact" },
];

const REGISTRATION_LINKS = [
  { label: "Builder Bid", to: "/BuilderBidRegistration" },
  { label: "Sub-Contractor Bid", to: "/registration/sub-contractor-bid" },
  { label: "Labour Requirement", to: "/registration/manpower-requirement" },
  { label: "Labour Supply", to: "/registration/manpower-supply" },
  { label: "Material Supply", to: "/registration/material-supply" },
  { label: "Equipment Rental", to: "/registration/equipment-rental" },
  { label: "Consultant", to: "/registration/consultant" },
];

const SUBMISSION_LINKS = [
  { label: "Tender Submission", to: "/tender-submission" },
  { label: "Contractor Bid", to: "/contractor-bid-submission" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-800 text-navy-100">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-y-10 gap-x-6 px-4 py-16 sm:px-6 lg:px-8">
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <Link to="/" className="inline-block bg-white p-3 rounded-xl shadow-sm hover:opacity-95 transition-opacity">
            <img
              src="/product-images/build.png"
              alt="Build Bids India"
              className="h-20 w-auto object-contain"
            />
          </Link>
          <p className="mt-6 text-sm leading-6 text-navy-100/80">
            Connecting contractors with verified skilled manpower for every
            site — reliable workers, fair rates, and on-time deployment.
          </p>
        </div>

        <div className="col-span-6 sm:col-span-4 md:col-span-3 lg:col-span-2">
          <FooterCol
            title="Quick Links"
            items={QUICK_LINKS}
          />
        </div>

        <div className="col-span-6 sm:col-span-4 md:col-span-3 lg:col-span-2">
          <FooterCol
            title="Registrations"
            items={REGISTRATION_LINKS}
          />
        </div>

        <div className="col-span-6 sm:col-span-4 md:col-span-6 lg:col-span-2">
          <FooterCol
            title="Submissions"
            items={SUBMISSION_LINKS}
          />
        </div>

        <div className="col-span-12 sm:col-span-12 md:col-span-6 lg:col-span-2">
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
            Contact
          </h4>
          <ul className="space-y-3 text-sm text-navy-100/80">
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5 shrink-0 text-brick" />
              <a href="tel:+919444281410" className="hover:text-white transition-colors break-words">
                +91 9444281410
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-0.5 shrink-0 text-brick" />
              <a href="mailto:admin@buildbidsindia.com" className="hover:text-white transition-colors break-all">
                admin@buildbidsindia.com
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-brick" />
              <span className="break-words">Chennai, Tamil Nadu</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-navy-100/60">
        © {new Date().getFullYear()} Build Bids India. All rights reserved.{" "}
        <a href="https://www.lowcostwebdesign.in/" target="_blank" rel="noopener noreferrer">Developed by Low Cost Web Design</a>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }) {
  return (
    <div>
      <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
        {title}
      </h4>
      <ul className="space-y-3 text-sm text-navy-100/80">
        {items.map((item) => (
          <li key={item.label || item} className="cursor-pointer hover:text-brick">
            {item.to ? (
              <Link to={item.to} className="block w-full">
                {item.label}
              </Link>
            ) : (
              <span className="block w-full">{item}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}