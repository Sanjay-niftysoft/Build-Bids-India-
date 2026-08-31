import React, { useState } from 'react';
import { Building2, User, Phone, Mail, MapPin, Users, Award, CheckCircle2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { submitLabourSupplierRegistration } from '../../../services/googleSheetsApi';
import MathCaptcha from '../shared/MathCaptcha';

const LABOUR_CATEGORIES = [
  'Mason', 'Carpenter', 'Bar Bender', 'Steel Fixer', 'Electrician', 'Welder', 'Plumber',
  'Painter', 'Tile Mason', 'Scaffolding', 'Shuttering', 'Helper', 'Machine Operator', 'Other'
];

export default function LabourSupplierRegistration() {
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
    address: '',
    categories: [],
    otherCategoryText: '',
    numWorkers: '',
    dailyRate: '',
    availableImmediately: '',
    areasServed: ''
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

    if (!formData.companyName.trim()) tempErrors.companyName = 'Company / Agency Name is required';
    if (!formData.contactPerson.trim()) tempErrors.contactPerson = 'Contact Person is required';

    const mobileRegex = /^[6-9]\d{9}$/;
    if (!formData.mobile.trim()) tempErrors.mobile = 'Mobile number is required';
    else if (!mobileRegex.test(formData.mobile)) tempErrors.mobile = 'Invalid 10-digit mobile number';

    if (!formData.whatsApp.trim()) tempErrors.whatsApp = 'WhatsApp number is required';
    else if (!mobileRegex.test(formData.whatsApp)) tempErrors.whatsApp = 'Invalid 10-digit WhatsApp number';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) tempErrors.email = 'Email is required';
    else if (!emailRegex.test(formData.email)) tempErrors.email = 'Invalid Email format';

    if (formData.categories.includes('Other') && (!formData.otherCategoryText || !formData.otherCategoryText.trim())) {
      tempErrors.otherCategoryText = 'Please specify the other category';
    }

    if (formData.numWorkers && (isNaN(formData.numWorkers) || parseInt(formData.numWorkers) < 0)) {
      tempErrors.numWorkers = 'Must be a valid positive number';
    }
    if (formData.dailyRate && (isNaN(formData.dailyRate) || parseFloat(formData.dailyRate) < 0)) {
      tempErrors.dailyRate = 'Must be a valid positive number';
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
      const result = await submitLabourSupplierRegistration(finalFormData);
      setReferenceId(result.id || 'LAB000001');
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
          <h2 className="text-3xl font-bold text-[#0e1f4b] mb-4">Registration Submitted Successfully</h2>
          <div className="bg-[#F7F9FC] p-4 rounded-lg mb-6 border border-[#D9E1EA]">
            <p className="text-gray-500 text-sm mb-1">Labour Supplier Reference ID:</p>
            <p className="text-2xl font-bold text-[#f1701a]">{referenceId}</p>
            <p className="text-xs text-gray-400 mt-1">Sheet Tab: Labour Master</p>
          </div>
          <p className="text-[#172033] mb-8 leading-relaxed">
            Your labour supplier registration has been successfully received. We will connect you to builders in need of manpower soon.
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
          <h1 className="text-4xl font-bold text-[#0e1f4b] mb-3">Labour Supplier Registration</h1>
          <p className="text-[#172033] text-lg max-w-2xl mx-auto">
            Register your agency to supply experienced construction labour to builders.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border border-[#D9E1EA] overflow-hidden p-8 sm:p-12 space-y-10 animate-fade-up">
          
          {/* Agency Details */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <Building2 className="text-[#f1701a] w-6 h-6" /> Agency Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Company / Agency Name <span className="text-red-500">*</span></label>
                <input type="text" name="companyName" value={formData.companyName} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.companyName ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Enter agency name" />
                {errors.companyName && <p className="text-red-500 text-xs mt-1">{errors.companyName}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Contact Person Name <span className="text-red-500">*</span></label>
                <input type="text" name="contactPerson" value={formData.contactPerson} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.contactPerson ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Enter contact person's name" />
                {errors.contactPerson && <p className="text-red-500 text-xs mt-1">{errors.contactPerson}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-[#172033] mb-2">Office Address</label>
                <textarea name="address" value={formData.address} onChange={handleChange} rows="2"
                  className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" placeholder="Full office address"></textarea>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <User className="text-[#f1701a] w-6 h-6" /> Contact Details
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
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="agency@email.com" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>
          </div>

          {/* Labour Capability */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <Users className="text-[#f1701a] w-6 h-6" /> Labour Capabilities
            </h2>
            <div className="mb-6">
              <label className="block text-sm font-semibold text-[#172033] mb-3">Labour Categories Provided</label>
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
                <label className="block text-sm font-semibold text-[#172033] mb-2">Number of Workers Available</label>
                <input type="number" name="numWorkers" value={formData.numWorkers} onChange={handleChange} min="0"
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.numWorkers ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Total crew size" />
                {errors.numWorkers && <p className="text-red-500 text-xs mt-1">{errors.numWorkers}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Daily Rate (INR per worker)</label>
                <input type="number" name="dailyRate" value={formData.dailyRate} onChange={handleChange} min="0"
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.dailyRate ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Average daily rate" />
                {errors.dailyRate && <p className="text-red-500 text-xs mt-1">{errors.dailyRate}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Available Immediately?</label>
                <div className="flex gap-4 mt-2">
                  {['Yes', 'No'].map(opt => (
                    <label key={opt} className={`flex-1 flex items-center justify-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${formData.availableImmediately === opt ? 'border-[#0e1f4b] bg-blue-50/50' : 'border-[#D9E1EA] hover:border-gray-300'}`}>
                      <input type="radio" name="availableImmediately" value={opt} checked={formData.availableImmediately === opt} onChange={handleChange} className="w-4 h-4 accent-[#0e1f4b]" />
                      <span className="text-sm font-semibold">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-semibold text-[#172033] mb-2">Areas Served</label>
              <input type="text" name="areasServed" value={formData.areasServed} onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" placeholder="Cities or regions your agency operates in (e.g. Mumbai, Pune)" />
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
                ) : 'Submit Registration'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
