import React, { useState } from 'react';
import { Building2, User, Phone, DollarSign, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { submitContractorBid } from '../../../services/googleSheetsApi';
import MathCaptcha from '../shared/MathCaptcha';

export default function ContractorBidSubmission() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);

  const [formData, setFormData] = useState({
    tenderNumber: '',
    contractorName: '',
    contactPerson: '',
    mobile: '',
    email: '',
    bidAmount: '',
    completionPeriod: '',
    validity: '',
    remarks: '',
    commercialBid: null,
    technicalBid: null,
    boq: null
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    if (type === 'file') {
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

    if (!formData.tenderNumber.trim()) tempErrors.tenderNumber = 'Tender Number is required';
    if (!formData.contractorName.trim()) tempErrors.contractorName = 'Contractor Name is required';
    if (!formData.contactPerson.trim()) tempErrors.contactPerson = 'Contact Person is required';

    const mobileRegex = /^[6-9]\d{9}$/;
    if (!formData.mobile.trim()) tempErrors.mobile = 'Mobile number is required';
    else if (!mobileRegex.test(formData.mobile)) tempErrors.mobile = 'Invalid 10-digit mobile number';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) tempErrors.email = 'Email is required';
    else if (!emailRegex.test(formData.email)) tempErrors.email = 'Invalid Email format';

    if (!formData.bidAmount || isNaN(formData.bidAmount) || parseFloat(formData.bidAmount) <= 0) {
      tempErrors.bidAmount = 'Valid bid amount is required';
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
      const result = await submitContractorBid(formData);
      setReferenceId(result.id || 'BID000001');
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
          <h2 className="text-3xl font-bold text-[#0e1f4b] mb-4">Submission Completed Successfully</h2>
          <div className="bg-[#F7F9FC] p-4 rounded-lg mb-6 border border-[#D9E1EA]">
            <p className="text-gray-500 text-sm mb-1">Bid ID:</p>
            <p className="text-2xl font-bold text-[#f1701a]">{referenceId}</p>
            <p className="text-xs text-gray-400 mt-1">Sheet Tab: Bid Register</p>
          </div>
          <p className="text-[#172033] mb-8 leading-relaxed">
            Your Contractor Bid has been successfully submitted against the tender. It will be reviewed by the project owner.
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
          <h1 className="text-4xl font-bold text-[#0e1f4b] mb-3">Contractor Bid Submission</h1>
          <p className="text-[#172033] text-lg max-w-2xl mx-auto">
            Submit a competitive quotation/bid proposal for an active tender on Build Bid India.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border border-[#D9E1EA] overflow-hidden p-8 sm:p-12 space-y-10 animate-fade-up">
          
          {/* Bid details */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <Building2 className="text-[#f1701a] w-6 h-6" /> Bid Target & Entity
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Tender Number <span className="text-red-500">*</span></label>
                <input type="text" name="tenderNumber" value={formData.tenderNumber} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.tenderNumber ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="e.g. TDR202612345" />
                {errors.tenderNumber && <p className="text-red-500 text-xs mt-1">{errors.tenderNumber}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Contractor Name <span className="text-red-500">*</span></label>
                <input type="text" name="contractorName" value={formData.contractorName} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.contractorName ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Your company name" />
                {errors.contractorName && <p className="text-red-500 text-xs mt-1">{errors.contractorName}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Contact Person Name <span className="text-red-500">*</span></label>
                <input type="text" name="contactPerson" value={formData.contactPerson} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.contactPerson ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Enter contact name" />
                {errors.contactPerson && <p className="text-red-500 text-xs mt-1">{errors.contactPerson}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Mobile Number <span className="text-red-500">*</span></label>
                <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} maxLength="10"
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.mobile ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="10-digit mobile" />
                {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-[#172033] mb-2">Email Address <span className="text-red-500">*</span></label>
                <input type="email" name="email" value={formData.email} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Enter email address" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>
          </div>

          {/* Pricing & Terms */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <DollarSign className="text-[#f1701a] w-6 h-6" /> Quotation & Terms
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Bid Amount (INR) <span className="text-red-500">*</span></label>
                <input type="number" name="bidAmount" value={formData.bidAmount} onChange={handleChange} min="1"
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.bidAmount ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Total proposed amount" />
                {errors.bidAmount && <p className="text-red-500 text-xs mt-1">{errors.bidAmount}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Completion Period</label>
                <input type="text" name="completionPeriod" value={formData.completionPeriod} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" placeholder="e.g. 6 Months" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Validity of Bid</label>
                <input type="text" name="validity" value={formData.validity} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" placeholder="e.g. 90 Days" />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-semibold text-[#172033] mb-2">Remarks</label>
              <textarea name="remarks" value={formData.remarks} onChange={handleChange} rows="3"
                className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" placeholder="Add additional terms or exclusions here..."></textarea>
            </div>
          </div>

          {/* Upload Documents */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <Upload className="text-[#f1701a] w-6 h-6" /> Bid Proposal Uploads
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { name: 'commercialBid', label: 'Commercial Bid' },
                { name: 'technicalBid', label: 'Technical Bid' },
                { name: 'boq', label: 'Filled BOQ' }
              ].map((fileField) => (
                <div key={fileField.name} className="border-2 border-dashed border-[#D9E1EA] rounded-xl p-5 text-center hover:border-[#0e1f4b] bg-white transition-all">
                  <label className="cursor-pointer block">
                    <Upload className={`w-8 h-8 mx-auto mb-2 ${formData[fileField.name] ? 'text-green-500' : 'text-gray-400'}`} />
                    <span className="block text-sm font-semibold text-[#172033] mb-1">{fileField.label}</span>
                    <span className="block text-xs text-gray-500 mb-3 truncate">
                      {formData[fileField.name] ? formData[fileField.name].name : 'PDF, Word or Excel up to 5MB'}
                    </span>
                    <input type="file" name={fileField.name} onChange={handleChange} className="hidden" accept=".pdf,.doc,.docx,.xls,.xlsx,.zip" />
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
                ) : 'Submit Bid'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
