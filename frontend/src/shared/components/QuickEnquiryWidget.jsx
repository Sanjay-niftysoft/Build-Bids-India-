import { useState } from "react";
import { MessageCircle, X, Send, Check } from "lucide-react";

export default function QuickEnquiryWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    requirement: "",
  });

  const WHATSAPP_NUMBER = "919444281410";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Format the WhatsApp message content
    const message = 
      `Quick Enquiry - Build Bids India\n\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Requirement: ${formData.requirement}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    // Show success state and close modal after a brief delay
    setSubmitted(true);
    setTimeout(() => {
      setIsOpen(false);
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        requirement: "",
      });
    }, 2000);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed right-6 bottom-8 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#F1701A] text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-[#d65e10] focus:outline-none group"
        aria-label="Open Quick Enquiry"
      >
        <span className="absolute right-16 top-1/2 -translate-y-1/2 scale-0 rounded-lg bg-[#0E1F4B] px-3 py-1.5 text-xs font-semibold text-white shadow-md transition-all duration-200 group-hover:scale-100 whitespace-nowrap">
          Quick Enquiry
        </span>
        <span className="absolute inset-0 rounded-full bg-[#F1701A] opacity-75 animate-ping -z-10 group-hover:animate-none"></span>
        <MessageCircle size={28} className="transition-transform duration-300 group-hover:rotate-12" />
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1F4B]/60 p-4 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-2xl transition-all duration-300 transform scale-100">
            
            {/* Modal Header Decoration */}
            <div className="h-2 bg-[#F1701A]" />

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            {/* Modal Body */}
            <div className="p-6 sm:p-8">
              {!submitted ? (
                <>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EA] text-[#F1701A]">
                      <MessageCircle size={22} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#0E1F4B]">Quick Enquiry</h3>
                      <p className="text-xs text-slate-500">Submit your requirements directly to us</p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0E1F4B] mb-1">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Ramesh Verma"
                        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-[#F1701A] focus:ring-1 focus:ring-[#F1701A]/20"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0E1F4B] mb-1">
                        Email ID <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. ramesh@company.com"
                        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-[#F1701A] focus:ring-1 focus:ring-[#F1701A]/20"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0E1F4B] mb-1">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-[#F1701A] focus:ring-1 focus:ring-[#F1701A]/20"
                      />
                    </div>

                    {/* Requirement */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0E1F4B] mb-1">
                        Your Requirement <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="requirement"
                        required
                        rows={3}
                        value={formData.requirement}
                        onChange={handleChange}
                        placeholder="Describe what you need (materials, workers, machines, timelines, site location...)"
                        className="w-full resize-none rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-[#F1701A] focus:ring-1 focus:ring-[#F1701A]/20"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F1701A] py-3 text-center font-bold text-white shadow-lg shadow-orange-500/20 transition-all hover:bg-[#d65e10] hover:shadow-xl hover:shadow-orange-500/30 focus:outline-none"
                    >
                      <Send size={16} />
                      Send to WhatsApp
                    </button>
                  </form>
                </>
              ) : (
                <div className="flex flex-col items-center py-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-500 animate-scaleIn">
                    <Check size={36} strokeWidth={2.5} />
                  </div>
                  <h4 className="mt-4 text-xl font-bold text-[#0E1F4B]">Connecting to WhatsApp...</h4>
                  <p className="mt-2 text-sm text-slate-500 max-w-xs">
                    Please send the pre-filled message in the chat window to submit your enquiry.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
