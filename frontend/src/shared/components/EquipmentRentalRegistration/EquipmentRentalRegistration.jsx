import React, { useState } from 'react';
import { Building2, User, Phone, CheckCircle2, ShieldAlert, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { submitEquipmentRentalRegistration } from '../../../services/googleSheetsApi';
import MathCaptcha from '../shared/MathCaptcha';

const EQUIPMENTS = [
  'Excavator', 'Crane', 'JCB', 'Roller', 'Transit Mixer',
  'Boom Lift', 'Scissor Lift', 'Generator', 'Compressor', 'Scaffolding'
];

export default function EquipmentRentalRegistration() {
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
    selectedEquipment: [],
    equipmentDetails: {} // format: { 'JCB': { qty: '', rate: '', operator: 'Yes' } }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleEquipmentToggle = (item) => {
    let newSelected = [...formData.selectedEquipment];
    let newDetails = { ...formData.equipmentDetails };

    if (newSelected.includes(item)) {
      newSelected = newSelected.filter((e) => e !== item);
      delete newDetails[item];
    } else {
      newSelected.push(item);
      newDetails[item] = { qty: '', rate: '', operator: 'Yes' };
    }

    setFormData((prev) => ({
      ...prev,
      selectedEquipment: newSelected,
      equipmentDetails: newDetails
    }));

    if (errors.selectedEquipment) {
      setErrors((prev) => ({ ...prev, selectedEquipment: '' }));
    }
  };

  const handleDetailChange = (item, field, value) => {
    setFormData((prev) => {
      const updatedDetails = {
        ...prev.equipmentDetails,
        [item]: {
          ...prev.equipmentDetails[item],
          [field]: value
        }
      };
      return { ...prev, equipmentDetails: updatedDetails };
    });

    const errorKey = `${item}_${field}`;
    if (errors[errorKey]) {
      setErrors((prev) => ({ ...prev, [errorKey]: '' }));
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

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) tempErrors.email = 'Email is required';
    else if (!emailRegex.test(formData.email)) tempErrors.email = 'Invalid Email format';

    if (formData.selectedEquipment.length === 0) {
      tempErrors.selectedEquipment = 'Please select at least one equipment';
    }

    formData.selectedEquipment.forEach((item) => {
      const detail = formData.equipmentDetails[item] || {};
      if (!detail.qty || isNaN(detail.qty) || parseInt(detail.qty) <= 0) {
        tempErrors[`${item}_qty`] = 'Quantity must be positive';
      }
      if (!detail.rate || !detail.rate.trim()) {
        tempErrors[`${item}_rate`] = 'Rental rate is required';
      }
    });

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
      const result = await submitEquipmentRentalRegistration(formData);
      setReferenceId(result.id || 'EQP000001');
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
            <p className="text-gray-500 text-sm mb-1">Equipment Reference ID:</p>
            <p className="text-2xl font-bold text-[#f1701a]">{referenceId}</p>
            <p className="text-xs text-gray-400 mt-1">Sheet Tab: Equipment Rentals</p>
          </div>
          <p className="text-[#172033] mb-8 leading-relaxed">
            Your equipment rental registration has been saved. Your fleet will be matched with projects requiring equipment rentals.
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
          <h1 className="text-4xl font-bold text-[#0e1f4b] mb-3">Equipment Rental Registration</h1>
          <p className="text-[#172033] text-lg max-w-2xl mx-auto">
            Register your heavy machinery, plant equipment or scaffolding assets for rent.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border border-[#D9E1EA] overflow-hidden p-8 sm:p-12 space-y-10 animate-fade-up">
          
          {/* Company Details */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <Building2 className="text-[#f1701a] w-6 h-6" /> Partner Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Company Name <span className="text-red-500">*</span></label>
                <input type="text" name="companyName" value={formData.companyName} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.companyName ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Company Name" />
                {errors.companyName && <p className="text-red-500 text-xs mt-1">{errors.companyName}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Contact Person <span className="text-red-500">*</span></label>
                <input type="text" name="contactPerson" value={formData.contactPerson} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.contactPerson ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Name" />
                {errors.contactPerson && <p className="text-red-500 text-xs mt-1">{errors.contactPerson}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Mobile Number <span className="text-red-500">*</span></label>
                <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} maxLength="10"
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.mobile ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Mobile Number" />
                {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Email Address <span className="text-red-500">*</span></label>
                <input type="email" name="email" value={formData.email} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="company@email.com" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>
          </div>

          {/* Equipment Selection */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <CheckCircle2 className="text-[#f1701a] w-6 h-6" /> Select Fleet Equipment
            </h2>
            {errors.selectedEquipment && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-red-700 text-sm font-semibold">
                <ShieldAlert className="w-5 h-5 text-red-500" /> {errors.selectedEquipment}
              </div>
            )}
            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {EQUIPMENTS.map(item => {
                const isSelected = formData.selectedEquipment.includes(item);
                return (
                  <button type="button" key={item} onClick={() => handleEquipmentToggle(item)}
                    className={`p-4 rounded-xl border text-center transition-all cursor-pointer font-semibold text-sm ${isSelected ? 'border-[#f1701a] bg-[#fff3ea] text-[#f1701a]' : 'border-[#D9E1EA] bg-white text-gray-700 hover:border-gray-300'}`}>
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Equipment Sub-fields */}
          {formData.selectedEquipment.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-[#0e1f4b] mb-6">Equipment Detail Specifications</h3>
              <div className="space-y-6">
                {formData.selectedEquipment.map((item) => {
                  const details = formData.equipmentDetails[item] || {};
                  return (
                    <div key={item} className="p-6 bg-[#F7F9FC] rounded-2xl border border-[#D9E1EA] animate-fade-in flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="w-full md:w-1/4">
                        <span className="text-lg font-bold text-[#0e1f4b]">{item}</span>
                      </div>
                      
                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-gray-500 mb-1">Quantity <span className="text-red-500">*</span></label>
                          <input type="number" value={details.qty || ''} onChange={(e) => handleDetailChange(item, 'qty', e.target.value)} min="1"
                            className={`w-full px-3 py-2 text-sm rounded-lg border bg-white focus:ring-2 ${errors[`${item}_qty`] ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b]'}`} placeholder="e.g. 2" />
                          {errors[`${item}_qty`] && <p className="text-red-500 text-xxs mt-0.5">{errors[`${item}_qty`]}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-500 mb-1">Rental Rate (e.g. per Day / Month) <span className="text-red-500">*</span></label>
                          <input type="text" value={details.rate || ''} onChange={(e) => handleDetailChange(item, 'rate', e.target.value)}
                            className={`w-full px-3 py-2 text-sm rounded-lg border bg-white focus:ring-2 ${errors[`${item}_rate`] ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b]'}`} placeholder="e.g. ₹5000/day" />
                          {errors[`${item}_rate`] && <p className="text-red-500 text-xxs mt-0.5">{errors[`${item}_rate`]}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-500 mb-1">Operator Included?</label>
                          <div className="flex gap-2">
                            {['Yes', 'No'].map((opt) => (
                              <button type="button" key={opt} onClick={() => handleDetailChange(item, 'operator', opt)}
                                className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all ${details.operator === opt ? 'bg-[#0e1f4b] text-white border-[#0e1f4b]' : 'bg-white text-gray-600 border-[#D9E1EA] hover:bg-gray-50'}`}>
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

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
