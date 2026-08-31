import React, { useState } from 'react';
import { Building2, User, Phone, Mail, MapPin, Award, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { submitContractorRegistration } from '../../../services/googleSheetsApi';
import MathCaptcha from '../shared/MathCaptcha';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir', 'Puducherry'
];

const SPECIALIZATIONS = [
  'Civil', 'Structural Steel', 'Piling', 'Interior', 'Painting', 'Electrical', 'Plumbing', 'HVAC',
  'Fire Fighting', 'Waterproofing', 'Aluminium', 'Glass', 'Fabrication', 'Landscaping', 'Road Works',
  'Flyovers', 'Scaffolding', 'Tiles', 'RMC', 'Solar', 'Wind', 'Other'
];

const EXPERIENCE_YEARS = ['0–3', '3–5', '5–10', '10+'];
const PROJECT_VALUES = ['Under ₹10L', '₹10–50L', '₹50L–₹2Cr', 'Above ₹2Cr'];

export default function ContractorRegistration() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);

  const [formData, setFormData] = useState({
    companyName: '',
    proprietorName: '',
    gstNumber: '',
    panNumber: '',
    address: '',
    state: '',
    city: '',
    mobile: '',
    whatsApp: '',
    email: '',
    specializations: [],
    otherSpecializationText: '',
    yearsInBusiness: '',
    avgProjectValue: '',
    completedProjects: '',
    gstCertificate: null,
    panDoc: null,
    companyProfile: null,
    experienceCert: null,
    workPhotos: null
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      let newSpecs = [...formData.specializations];
      if (checked) {
        newSpecs.push(value);
      } else {
        newSpecs = newSpecs.filter((s) => s !== value);
      }
      setFormData((prev) => ({
        ...prev,
        specializations: newSpecs,
        ...(value === 'Other' && !checked ? { otherSpecializationText: '' } : {})
      }));
    } else if (type === 'file') {
      setFormData((prev) => ({ ...prev, [name]: e.target.files[0] }));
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
    if (!formData.proprietorName.trim()) tempErrors.proprietorName = 'Proprietor / Director name is required';
    
    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    if (!formData.gstNumber.trim()) tempErrors.gstNumber = 'GST Number is required';
    else if (!gstRegex.test(formData.gstNumber.toUpperCase())) tempErrors.gstNumber = 'Invalid GST format (e.g. 22AAAAA0000A1Z5)';

    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!formData.panNumber.trim()) tempErrors.panNumber = 'PAN Number is required';
    else if (!panRegex.test(formData.panNumber.toUpperCase())) tempErrors.panNumber = 'Invalid PAN format';

    if (!formData.address.trim()) tempErrors.address = 'Address is required';
    if (!formData.state) tempErrors.state = 'State is required';

    const mobileRegex = /^[6-9]\d{9}$/;
    if (!formData.mobile.trim()) tempErrors.mobile = 'Mobile number is required';
    else if (!mobileRegex.test(formData.mobile)) tempErrors.mobile = 'Invalid 10-digit mobile number';

    if (!formData.whatsApp.trim()) tempErrors.whatsApp = 'WhatsApp number is required';
    else if (!mobileRegex.test(formData.whatsApp)) tempErrors.whatsApp = 'Invalid 10-digit WhatsApp number';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) tempErrors.email = 'Email is required';
    else if (!emailRegex.test(formData.email)) tempErrors.email = 'Invalid Email format';

    if (formData.specializations.includes('Other') && (!formData.otherSpecializationText || !formData.otherSpecializationText.trim())) {
      tempErrors.otherSpecializationText = 'Please specify the other specialization';
    }

    if (formData.completedProjects && (isNaN(formData.completedProjects) || parseInt(formData.completedProjects) < 0)) {
      tempErrors.completedProjects = 'Must be a valid positive number';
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
      if (formData.specializations.includes('Other') && formData.otherSpecializationText) {
        finalFormData.specializations = formData.specializations.map(s => 
          s === 'Other' ? `Other: ${formData.otherSpecializationText}` : s
        );
      }
      const result = await submitContractorRegistration(finalFormData);
      setReferenceId(result.id || 'CONT000001');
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
            <p className="text-gray-500 text-sm mb-1">Registration Reference ID:</p>
            <p className="text-2xl font-bold text-[#f1701a]">{referenceId}</p>
            <p className="text-xs text-gray-400 mt-1">Sheet Tab: Contractor Master</p>
          </div>
          <p className="text-[#172033] mb-8 leading-relaxed">
            Your contractor registration has been received. Our team will verify the details and documents and get back to you shortly.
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
          <h1 className="text-4xl font-bold text-[#0e1f4b] mb-3">BBI – Contractor Registration Form</h1>
          <p className="text-[#172033] text-lg max-w-2xl mx-auto">
            Please register as a subcontractor to start bidding on projects. Fill in the details below.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border border-[#D9E1EA] overflow-hidden p-8 sm:p-12 space-y-10 animate-fade-up">
          
          {/* Company Details */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <Building2 className="text-[#f1701a] w-6 h-6" /> Company Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Company Name <span className="text-red-500">*</span></label>
                <input type="text" name="companyName" value={formData.companyName} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.companyName ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Enter official company name" />
                {errors.companyName && <p className="text-red-500 text-xs mt-1">{errors.companyName}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Proprietor / Director Name <span className="text-red-500">*</span></label>
                <input type="text" name="proprietorName" value={formData.proprietorName} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.proprietorName ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Enter owner or director name" />
                {errors.proprietorName && <p className="text-red-500 text-xs mt-1">{errors.proprietorName}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">GST Number <span className="text-red-500">*</span></label>
                <input type="text" name="gstNumber" value={formData.gstNumber} onChange={handleChange} style={{textTransform: 'uppercase'}}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.gstNumber ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="e.g. 22AAAAA0000A1Z5" />
                {errors.gstNumber && <p className="text-red-500 text-xs mt-1">{errors.gstNumber}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">PAN Number <span className="text-red-500">*</span></label>
                <input type="text" name="panNumber" value={formData.panNumber} onChange={handleChange} style={{textTransform: 'uppercase'}}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.panNumber ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="e.g. ABCDE1234F" />
                {errors.panNumber && <p className="text-red-500 text-xs mt-1">{errors.panNumber}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-[#172033] mb-2">Office Address <span className="text-red-500">*</span></label>
                <textarea name="address" value={formData.address} onChange={handleChange} rows="3"
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.address ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Full office address"></textarea>
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">State <span className="text-red-500">*</span></label>
                <select name="state" value={formData.state} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.state ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`}>
                  <option value="">Select State</option>
                  {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">City</label>
                <input type="text" name="city" value={formData.city} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" placeholder="Enter City" />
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
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="company@email.com" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>
          </div>

          {/* Specialization */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <Award className="text-[#f1701a] w-6 h-6" /> Areas of Specialization
            </h2>
            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {SPECIALIZATIONS.map(spec => (
                <label key={spec} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${formData.specializations.includes(spec) ? 'border-[#f1701a] bg-[#fff3ea]' : 'border-[#D9E1EA] hover:border-gray-300'}`}>
                  <input type="checkbox" name="specializations" value={spec} checked={formData.specializations.includes(spec)} onChange={handleChange} className="w-5 h-5 accent-[#f1701a]" />
                  <span className="text-sm font-medium text-[#172033]">{spec}</span>
                </label>
              ))}
            </div>

            {formData.specializations.includes('Other') && (
              <div className="mt-4 animate-fade-in">
                <label className="block text-sm font-semibold text-[#172033] mb-2">Please specify other specialization <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  name="otherSpecializationText" 
                  value={formData.otherSpecializationText || ''} 
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.otherSpecializationText ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} 
                  placeholder="e.g. Smart-home automation, specialized insulation" 
                />
                {errors.otherSpecializationText && <p className="text-red-500 text-xs mt-1">{errors.otherSpecializationText}</p>}
              </div>
            )}
          </div>

          {/* Experience Details */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <Award className="text-[#f1701a] w-6 h-6" /> Experience & Scale
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-3">Years in Business</label>
                <div className="flex flex-col gap-2">
                  {EXPERIENCE_YEARS.map(y => (
                    <label key={y} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${formData.yearsInBusiness === y ? 'border-[#0e1f4b] bg-blue-50/50' : 'border-[#D9E1EA] hover:border-gray-300'}`}>
                      <input type="radio" name="yearsInBusiness" value={y} checked={formData.yearsInBusiness === y} onChange={handleChange} className="w-4 h-4 accent-[#0e1f4b]" />
                      <span className="text-sm font-medium">{y} years</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-3">Average Project Value</label>
                <div className="flex flex-col gap-2">
                  {PROJECT_VALUES.map(v => (
                    <label key={v} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${formData.avgProjectValue === v ? 'border-[#0e1f4b] bg-blue-50/50' : 'border-[#D9E1EA] hover:border-gray-300'}`}>
                      <input type="radio" name="avgProjectValue" value={v} checked={formData.avgProjectValue === v} onChange={handleChange} className="w-4 h-4 accent-[#0e1f4b]" />
                      <span className="text-sm font-medium">{v}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Number of Completed Projects</label>
                <input type="number" name="completedProjects" value={formData.completedProjects} onChange={handleChange} min="0"
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.completedProjects ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="e.g. 15" />
                {errors.completedProjects && <p className="text-red-500 text-xs mt-1">{errors.completedProjects}</p>}
              </div>
            </div>
          </div>

          {/* Upload Documents */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <Upload className="text-[#f1701a] w-6 h-6" /> Document & Media Uploads
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { name: 'gstCertificate', label: 'GST Certificate' },
                { name: 'panDoc', label: 'PAN Document' },
                { name: 'companyProfile', label: 'Company Profile' },
                { name: 'experienceCert', label: 'Experience Certificates' },
                { name: 'workPhotos', label: 'Work Photos' }
              ].map((fileField) => (
                <div key={fileField.name} className="border-2 border-dashed border-[#D9E1EA] rounded-xl p-5 text-center hover:border-[#0e1f4b] bg-white transition-all">
                  <label className="cursor-pointer block">
                    <Upload className={`w-8 h-8 mx-auto mb-2 ${formData[fileField.name] ? 'text-green-500' : 'text-gray-400'}`} />
                    <span className="block text-sm font-semibold text-[#172033] mb-1">{fileField.label}</span>
                    <span className="block text-xs text-gray-500 mb-3 truncate">
                      {formData[fileField.name] ? formData[fileField.name].name : 'PDF, JPG or PNG up to 5MB'}
                    </span>
                    <input type="file" name={fileField.name} onChange={handleChange} className="hidden" accept=".pdf,.jpg,.jpeg,.png,.zip" />
                    <span className="inline-block bg-[#F7F9FC] border border-[#D9E1EA] rounded-lg px-3 py-1.5 text-xs font-semibold text-[#0e1f4b] hover:bg-gray-100 transition-colors">
                      {formData[fileField.name] ? 'Replace' : 'Choose File'}
                    </span>
                  </label>
                </div>
              ))}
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
