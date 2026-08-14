import { Phone, Mail, MapPin } from "lucide-react";

const PRODUCT_CATEGORIES = [
  "Building Materials",
  "Cement & Concrete",
  "Bricks & Blocks",
  "Sand & Aggregates",
];

const MANPOWER_CATEGORIES = [
  "Civil Workers",
  "Masons",
  "Carpenters",
  "Bar Benders",
  "Steel Fixers",
];

export default function Footer() {
  return (
    <footer className="bg-navy-800 text-navy-100">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 md:grid-cols-6 lg:px-8">
        <div className="md:col-span-2">
          <span className="block text-xl font-extrabold tracking-tight text-white">
            BUILD BIDS <span className="text-brick">INDIA</span>
          </span>
          <p className="mt-4 text-sm leading-6 text-navy-100/80">
            Connecting contractors with verified skilled manpower for every
            site — reliable workers, fair rates, and on-time deployment.
          </p>
        </div>

        

        <div className="md:col-span-1">
          <FooterCol
            title="Quick Links"
            items={["Home", "Categories", "Procurement", "How It Works", "About Us", "Contact Us"]}
          />
        </div>

        <div className="md:col-span-2 grid grid-cols-2 gap-8">
  {/* Products */}
  <div>
    <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
      Procurement
    </h4>

    <ul className="space-y-3 text-sm text-navy-100/80">
      {PRODUCT_CATEGORIES.map((item) => (
        <li key={item} className="cursor-pointer hover:text-brick">
          {item}
        </li>
      ))}

      <li>
        <a
          href="/procurement"
          className="font-medium text-brick hover:underline"
        >
          View More →
        </a>
      </li>
    </ul>
  </div>    

  {/* Manpower */}
  <div>
    <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
      Man Power
    </h4>

    <ul className="space-y-3 text-sm text-navy-100/80">
      {MANPOWER_CATEGORIES.map((item) => (
        <li key={item} className="cursor-pointer hover:text-brick">
          {item}
        </li>
      ))}

      <li>
        <a
          href="/manpower"
          className="font-medium text-brick hover:underline"
        >
          View More →
        </a>
      </li>
    </ul>
  </div>
</div>

        <div className="md:col-span-1">
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
            Contact
          </h4>
          <ul className="space-y-3 text-sm text-navy-100/80">
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-brick" /> +91 9444281410
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-brick" /> surshkk@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-brick" /> Chennai, Tamil Nadu
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-navy-100/60">
        © {new Date().getFullYear()}Build Bids India. <a href="https://www.lowcostwebdesign.in/">All rights reserved.Developed by Low Cost Web Design</a>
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
          <li key={item} className="cursor-pointer hover:text-brick">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
