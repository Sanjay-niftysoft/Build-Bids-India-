import React, { useState } from 'react';
import { Building2, User, Phone, Mail, MapPin, Users, CheckCircle2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { submitManpowerRequirementRegistration } from '../../../services/googleSheetsApi';
import MathCaptcha from '../shared/MathCaptcha';

const LABOUR_CATEGORIES = [
  'Mason', 'Carpenter', 'Bar Bender', 'Steel Fixer', 'Electrician', 'Welder', 'Plumber',
  'Painter', 'Tile Mason', 'Scaffolding', 'Shuttering', 'Helper', 'Machine Operator', 'Other'
];

export default function ManpowerRequirementRegistration() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);

  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    mobile: '',
    whatsApp: '',
    email: '',
    siteAddress: '',
    categories: [],
    otherCategoryText: '',
    numWorkersNeeded: '',
    expectedRate: '',
    duration: '',
    neededImmediately: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      let newCats = [...formData.categories];
      if (checked) {
        newCats.push(value);
      } else {
        newCats = newCats.filter((c) => c !== value);
      }
      setFormData((prev) => ({
        ...prev,
        categories: newCats,
        ...(value === 'Other' && !checked ? { otherCategoryText: '' } : {})
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    let tempErrors = {};
    let isValid = true;

    if (!formData.companyName.trim()) tempErrors.companyName = 'Company Name is required';
    if (!formData.contactPerson.trim()) tempErrors.contactPerson = 'Contact Person is required';

    const mobileRegex = /^[6-9]\d{9}$/;
    if (!formData.mobile.trim()) tempErrors.mobile = 'Mobile number is required';
    else if (!mobileRegex.test(formData.mobile)) tempErrors.mobile = 'Invalid 10-digit mobile number';

    if (!formData.whatsApp.trim()) tempErrors.whatsApp = 'WhatsApp number is required';
    else if (!mobileRegex.test(formData.whatsApp)) tempErrors.whatsApp = 'Invalid 10-digit WhatsApp number';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) tempErrors.email = 'Email is required';
    else if (!emailRegex.test(formData.email)) tempErrors.email = 'Invalid Email format';

    if (!formData.siteAddress.trim()) tempErrors.siteAddress = 'Site/Project location address is required';

    if (formData.categories.includes('Other') && (!formData.otherCategoryText || !formData.otherCategoryText.trim())) {
      tempErrors.otherCategoryText = 'Please specify the other category';
    }

    if (!formData.numWorkersNeeded || isNaN(formData.numWorkersNeeded) || parseInt(formData.numWorkersNeeded) <= 0) {
      tempErrors.numWorkersNeeded = 'Valid positive count is required';
    }

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const finalFormData = { ...formData };
      if (formData.categories.includes('Other') && formData.otherCategoryText) {
        finalFormData.categories = formData.categories.map(c => 
          c === 'Other' ? `Other: ${formData.otherCategoryText}` : c
        );
      }
      const result = await submitManpowerRequirementRegistration(finalFormData);
      setReferenceId(result.id || 'REQ000001');
      setSubmitSuccess(true);
      window.scrollTo(0, 0);
    } catch (error) {
      setSubmitError(error.message || 'Submission failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-[#F7F9FC] flex flex-col items-center justify-center p-6 animate-fade-up">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-lg w-full text-center border border-[#D9E1EA]">
          <CheckCircle2 className="w-20 h-20 text-[#f1701a] mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-[#0e1f4b] mb-4">Requirement Submitted Successfully</h2>
          <div className="bg-[#F7F9FC] p-4 rounded-lg mb-6 border border-[#D9E1EA]">
            <p className="text-gray-500 text-sm mb-1">Requirement ID:</p>
            <p className="text-2xl font-bold text-[#f1701a]">{referenceId}</p>
            <p className="text-xs text-gray-400 mt-1">Sheet Tab: Manpower Requirements</p>
          </div>
          <p className="text-[#172033] mb-8 leading-relaxed">
            Your manpower requirement has been logged. We will match you with labor suppliers in your project area.
          </p>
          <Link 
            to="/" 
            className="inline-flex items-center justify-center w-full bg-[#0e1f4b] hover:bg-[#f1701a] text-white px-8 py-4 rounded-xl font-medium transition-colors hover-lift"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F9FC] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-down">
          <h1 className="text-4xl font-bold text-[#0e1f4b] mb-3">Labour Requirement Registration</h1>
          <p className="text-[#172033] text-lg max-w-2xl mx-auto">
            Log your site labour requirement to find verified labour supply agencies.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border border-[#D9E1EA] overflow-hidden p-8 sm:p-12 space-y-10 animate-fade-up">
          
          {/* Company Details */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <Building2 className="text-[#f1701a] w-6 h-6" /> Builder / Client Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Company Name <span className="text-red-500">*</span></label>
                <input type="text" name="companyName" value={formData.companyName} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.companyName ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Enter company name" />
                {errors.companyName && <p className="text-red-500 text-xs mt-1">{errors.companyName}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Contact Person <span className="text-red-500">*</span></label>
                <input type="text" name="contactPerson" value={formData.contactPerson} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.contactPerson ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Enter coordinator's name" />
                {errors.contactPerson && <p className="text-red-500 text-xs mt-1">{errors.contactPerson}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-[#172033] mb-2">Project Site Address <span className="text-red-500">*</span></label>
                <textarea name="siteAddress" value={formData.siteAddress} onChange={handleChange} rows="3"
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.siteAddress ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Full location address of construction site"></textarea>
                {errors.siteAddress && <p className="text-red-500 text-xs mt-1">{errors.siteAddress}</p>}
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <User className="text-[#f1701a] w-6 h-6" /> Contact Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Mobile Number <span className="text-red-500">*</span></label>
                <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} maxLength="10"
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.mobile ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="10-digit mobile" />
                {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">WhatsApp Number <span className="text-red-500">*</span></label>
                <input type="tel" name="whatsApp" value={formData.whatsApp} onChange={handleChange} maxLength="10"
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.whatsApp ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="10-digit WhatsApp" />
                {errors.whatsApp && <p className="text-red-500 text-xs mt-1">{errors.whatsApp}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Email Address <span className="text-red-500">*</span></label>
                <input type="email" name="email" value={formData.email} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="admin@builder.com" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>
          </div>

          {/* Requirements Details */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <Users className="text-[#f1701a] w-6 h-6" /> Requirement Details
            </h2>
            <div className="mb-6">
              <label className="block text-sm font-semibold text-[#172033] mb-3">Labour Categories Needed</label>
              <div className="grid grid-cols-1 min-[480px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {LABOUR_CATEGORIES.map(cat => (
                  <label key={cat} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${formData.categories.includes(cat) ? 'border-[#f1701a] bg-[#fff3ea]' : 'border-[#D9E1EA] hover:border-gray-300'}`}>
                    <input type="checkbox" name="categories" value={cat} checked={formData.categories.includes(cat)} onChange={handleChange} className="w-5 h-5 accent-[#f1701a]" />
                    <span className="text-sm font-medium text-[#172033]">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {formData.categories.includes('Other') && (
              <div className="mb-6 animate-fade-in">
                <label className="block text-sm font-semibold text-[#172033] mb-2">Please specify other category <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  name="otherCategoryText" 
                  value={formData.otherCategoryText || ''} 
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.otherCategoryText ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} 
                  placeholder="e.g. Scaffolding Helper, Welder Assistant" 
                />
                {errors.otherCategoryText && <p className="text-red-500 text-xs mt-1">{errors.otherCategoryText}</p>}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Number of Workers Needed <span className="text-red-500">*</span></label>
                <input type="number" name="numWorkersNeeded" value={formData.numWorkersNeeded} onChange={handleChange} min="1"
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.numWorkersNeeded ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Headcount required" />
                {errors.numWorkersNeeded && <p className="text-red-500 text-xs mt-1">{errors.numWorkersNeeded}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Expected Daily Rate (INR/day)</label>
                <input type="number" name="expectedRate" value={formData.expectedRate} onChange={handleChange} min="0"
                  className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" placeholder="Rate budget per worker" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Needed Immediately?</label>
                <div className="flex gap-4 mt-2">
                  {['Yes', 'No'].map(opt => (
                    <label key={opt} className={`flex-1 flex items-center justify-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${formData.neededImmediately === opt ? 'border-[#0e1f4b] bg-blue-50/50' : 'border-[#D9E1EA] hover:border-gray-300'}`}>
                      <input type="radio" name="neededImmediately" value={opt} checked={formData.neededImmediately === opt} onChange={handleChange} className="w-4 h-4 accent-[#0e1f4b]" />
                      <span className="text-sm font-semibold">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-semibold text-[#172033] mb-2">Project Duration / Remarks</label>
              <input type="text" name="duration" value={formData.duration} onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" placeholder="e.g. 3 Months, 15 Days" />
            </div>
          </div>

          {/* Captcha Security Check */}
          <div className="pt-4">
            <MathCaptcha onVerify={setIsCaptchaVerified} />
          </div>

          {/* Submit */}
          <div className="pt-6 border-t border-[#D9E1EA] space-y-4">
            {submitError && (
              <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}
            <div className="flex justify-end">
              <button type="submit" disabled={isSubmitting || !isCaptchaVerified} className="flex items-center gap-2 bg-[#f1701a] hover:bg-[#d65e10] text-white px-10 py-4 rounded-xl font-bold transition-all shadow-lg hover-lift disabled:bg-gray-400 disabled:cursor-not-allowed">
                {isSubmitting ? (
                  <><svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg>Submitting...</>
                ) : 'Submit Requirement'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
