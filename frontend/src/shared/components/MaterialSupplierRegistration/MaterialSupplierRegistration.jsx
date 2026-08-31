import React, { useState } from 'react';
import { Building2, User, Phone, Mail, Award, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { submitMaterialSupplierRegistration } from '../../../services/googleSheetsApi';
import MathCaptcha from '../shared/MathCaptcha';

const MATERIALS = [
  'Cement', 'Steel', 'Sand', 'Aggregates', 'Ready Mix Concrete', 'Tiles',
  'Plumbing', 'Electrical', 'Paint', 'Hardware', 'Doors', 'Windows', 'Others'
];

export default function MaterialSupplierRegistration() {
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
    email: '',
    gstNumber: '',
    materials: [],
    otherMaterialText: '',
    catalogue: null,
    priceList: null,
    gstCertificate: null
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      let newMaterials = [...formData.materials];
      if (checked) {
        newMaterials.push(value);
      } else {
        newMaterials = newMaterials.filter((m) => m !== value);
      }
      setFormData((prev) => ({
        ...prev,
        materials: newMaterials,
        ...(value === 'Others' && !checked ? { otherMaterialText: '' } : {})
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
    if (!formData.contactPerson.trim()) tempErrors.contactPerson = 'Contact Person Name is required';

    const mobileRegex = /^[6-9]\d{9}$/;
    if (!formData.mobile.trim()) tempErrors.mobile = 'Mobile number is required';
    else if (!mobileRegex.test(formData.mobile)) tempErrors.mobile = 'Invalid 10-digit mobile number';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) tempErrors.email = 'Email is required';
    else if (!emailRegex.test(formData.email)) tempErrors.email = 'Invalid Email format';

    if (formData.gstNumber.trim()) {
      const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
      if (!gstRegex.test(formData.gstNumber.toUpperCase())) {
        tempErrors.gstNumber = 'Invalid GST format (e.g. 22AAAAA0000A1Z5)';
      }
    }

    if (formData.materials.includes('Others') && (!formData.otherMaterialText || !formData.otherMaterialText.trim())) {
      tempErrors.otherMaterialText = 'Please specify the other materials';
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
      if (formData.materials.includes('Others') && formData.otherMaterialText) {
        finalFormData.materials = formData.materials.map(m => 
          m === 'Others' ? `Others: ${formData.otherMaterialText}` : m
        );
      }
      const result = await submitMaterialSupplierRegistration(finalFormData);
      setReferenceId(result.id || 'MAT000001');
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
            <p className="text-gray-500 text-sm mb-1">Material Supplier Reference ID:</p>
            <p className="text-2xl font-bold text-[#f1701a]">{referenceId}</p>
            <p className="text-xs text-gray-400 mt-1">Sheet Tab: Material Suppliers</p>
          </div>
          <p className="text-[#172033] mb-8 leading-relaxed">
            Your registration as a material supplier has been submitted successfully. Builders will see your listings once verified.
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
          <h1 className="text-4xl font-bold text-[#0e1f4b] mb-3">Material Supplier Registration</h1>
          <p className="text-[#172033] text-lg max-w-2xl mx-auto">
            Become a registered supplier on Builder Bid India and sell materials to builders directly.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border border-[#D9E1EA] overflow-hidden p-8 sm:p-12 space-y-10 animate-fade-up">
          
          {/* Supplier Details */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <Building2 className="text-[#f1701a] w-6 h-6" /> Company Details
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
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.contactPerson ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Enter contact person's name" />
                {errors.contactPerson && <p className="text-red-500 text-xs mt-1">{errors.contactPerson}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">GST Number</label>
                <input type="text" name="gstNumber" value={formData.gstNumber} onChange={handleChange} style={{textTransform: 'uppercase'}}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.gstNumber ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="e.g. 22AAAAA0000A1Z5" />
                {errors.gstNumber && <p className="text-red-500 text-xs mt-1">{errors.gstNumber}</p>}
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <User className="text-[#f1701a] w-6 h-6" /> Contact Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Mobile Number <span className="text-red-500">*</span></label>
                <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} maxLength="10"
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.mobile ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="10-digit mobile" />
                {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Email Address <span className="text-red-500">*</span></label>
                <input type="email" name="email" value={formData.email} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="sales@company.com" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>
          </div>

          {/* Materials */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <Award className="text-[#f1701a] w-6 h-6" /> Materials Supplied
            </h2>
            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {MATERIALS.map(m => (
                <label key={m} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${formData.materials.includes(m) ? 'border-[#f1701a] bg-[#fff3ea]' : 'border-[#D9E1EA] hover:border-gray-300'}`}>
                  <input type="checkbox" name="materials" value={m} checked={formData.materials.includes(m)} onChange={handleChange} className="w-5 h-5 accent-[#f1701a]" />
                  <span className="text-sm font-medium text-[#172033]">{m}</span>
                </label>
              ))}
            </div>

            {formData.materials.includes('Others') && (
              <div className="mt-4 animate-fade-in">
                <label className="block text-sm font-semibold text-[#172033] mb-2">Please specify other materials <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  name="otherMaterialText" 
                  value={formData.otherMaterialText || ''} 
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.otherMaterialText ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} 
                  placeholder="e.g. Geo-textiles, specialized adhesives" 
                />
                {errors.otherMaterialText && <p className="text-red-500 text-xs mt-1">{errors.otherMaterialText}</p>}
              </div>
            )}
          </div>

          {/* Documents */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <Upload className="text-[#f1701a] w-6 h-6" /> Uploads
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { name: 'catalogue', label: 'Catalogue' },
                { name: 'priceList', label: 'Price List' },
                { name: 'gstCertificate', label: 'GST Certificate' }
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
