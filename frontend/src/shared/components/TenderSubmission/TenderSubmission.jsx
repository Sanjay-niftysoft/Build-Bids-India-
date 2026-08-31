import React, { useState } from 'react';
import { Building2, User, FileText, Upload, CheckCircle2, ClipboardList } from 'lucide-react';
import { Link } from 'react-router-dom';
import { submitTenderSubmission } from '../../../services/googleSheetsApi';
import MathCaptcha from '../shared/MathCaptcha';

const TENDER_CATEGORIES = [
  'Civil', 'Structural Steel', 'Piling', 'Interior', 'Painting', 'Electrical', 'Plumbing', 'HVAC',
  'Fire Fighting', 'Waterproofing', 'Aluminium', 'Glass', 'Fabrication', 'Landscaping', 'Road Works',
  'Flyovers', 'Scaffolding', 'Tiles', 'RMC', 'Solar', 'Wind', 'Other'
];

export default function TenderSubmission() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const [errors, setErrors] = useState({});
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);


  const [formData, setFormData] = useState({
    companyName: '',
    projectName: '',
    location: '',
    projectValue: '',
    tenderCategory: '',
    otherCategoryText: '',
    contactPerson: '',
    mobile: '',
    email: '',
    description: '',
    specialConditions: '',
    boqFile: null,
    drawingsFile: null,
    specificationsFile: null,
    publishDate: '',
    closingDate: '',
    workType: '',
    specification: '',
    quantity: '',
    unit: '',
    materialProduct: '',
    sizeDimensions: '',
    additionalReq: ''
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    if (type === 'file') {
      setFormData((prev) => ({ ...prev, [name]: e.target.files[0] }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
        ...(name === 'tenderCategory' && value !== 'Other' ? { otherCategoryText: '' } : {})
      }));
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    let tempErrors = {};
    let isValid = true;

    if (!formData.companyName.trim()) tempErrors.companyName = 'Company Name is required';
    if (!formData.projectName.trim()) tempErrors.projectName = 'Project Name is required';
    if (!formData.location.trim()) tempErrors.location = 'Location is required';
    if (!formData.contactPerson.trim()) tempErrors.contactPerson = 'Contact Person is required';

    const mobileRegex = /^[6-9]\d{9}$/;
    if (!formData.mobile.trim()) tempErrors.mobile = 'Mobile number is required';
    else if (!mobileRegex.test(formData.mobile)) tempErrors.mobile = 'Invalid 10-digit mobile number';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) tempErrors.email = 'Email is required';
    else if (!emailRegex.test(formData.email)) tempErrors.email = 'Invalid Email format';

    if (!formData.closingDate) tempErrors.closingDate = 'Tender Closing Date is required';

    if (formData.tenderCategory === 'Other' && (!formData.otherCategoryText || !formData.otherCategoryText.trim())) {
      tempErrors.otherCategoryText = 'Please specify the other category';
    }

    if (formData.projectValue && isNaN(formData.projectValue)) {
      tempErrors.projectValue = 'Project Value must be a valid number';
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
      if (formData.tenderCategory === 'Other' && formData.otherCategoryText) {
        finalFormData.tenderCategory = `Other: ${formData.otherCategoryText}`;
      }
      const result = await submitTenderSubmission(finalFormData);
      setReferenceId(result.id || 'TND000001');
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
            <p className="text-gray-500 text-sm mb-1">Tender ID:</p>
            <p className="text-2xl font-bold text-[#f1701a]">{referenceId}</p>
            <p className="text-xs text-gray-400 mt-1">Sheet Tab: Tender Register</p>
          </div>
          <p className="text-[#172033] mb-8 leading-relaxed">
            Your Tender Submission has been published on the platform database. Subcontractors will be notified to submit their bids.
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
          <h1 className="text-4xl font-bold text-[#0e1f4b] mb-3">Tender Submission</h1>
          <p className="text-[#172033] text-lg max-w-2xl mx-auto">
            Publish a new construction project / tender to receive competitive bids from verified contractors.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border border-[#D9E1EA] overflow-hidden p-8 sm:p-12 space-y-10 animate-fade-up">
          
          {submitError && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-xl">
              <p className="text-red-700 text-sm font-medium">{submitError}</p>
            </div>
          )}

          {/* Project Details */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <Building2 className="text-[#f1701a] w-6 h-6" /> Project Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Company Name <span className="text-red-500">*</span></label>
                <input type="text" name="companyName" value={formData.companyName} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.companyName ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Enter company name" />
                {errors.companyName && <p className="text-red-500 text-xs mt-1">{errors.companyName}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Project Name <span className="text-red-500">*</span></label>
                <input type="text" name="projectName" value={formData.projectName} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.projectName ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Enter project name" />
                {errors.projectName && <p className="text-red-500 text-xs mt-1">{errors.projectName}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Location <span className="text-red-500">*</span></label>
                <input type="text" name="location" value={formData.location} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.location ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="e.g. Mumbai, Maharashtra" />
                {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Project Value (INR)</label>
                <input type="number" name="projectValue" value={formData.projectValue} onChange={handleChange} min="0"
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.projectValue ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Estimated Project Budget" />
                {errors.projectValue && <p className="text-red-500 text-xs mt-1">{errors.projectValue}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Tender Category</label>
                <select name="tenderCategory" value={formData.tenderCategory} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all">
                  <option value="">Select Category</option>
                  {TENDER_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {formData.tenderCategory === 'Other' && (
                <div className="md:col-span-2 animate-fade-in">
                  <label className="block text-sm font-semibold text-[#172033] mb-2">Please specify other category <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    name="otherCategoryText" 
                    value={formData.otherCategoryText || ''} 
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.otherCategoryText ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} 
                    placeholder="Specify tender category" 
                  />
                  {errors.otherCategoryText && <p className="text-red-500 text-xs mt-1">{errors.otherCategoryText}</p>}
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Contact Person Name <span className="text-red-500">*</span></label>
                <input type="text" name="contactPerson" value={formData.contactPerson} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.contactPerson ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="Name of coordinator" />
                {errors.contactPerson && <p className="text-red-500 text-xs mt-1">{errors.contactPerson}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Mobile Number <span className="text-red-500">*</span></label>
                <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} maxLength="10"
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.mobile ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="10-digit mobile" />
                {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Email Address <span className="text-red-500">*</span></label>
                <input type="email" name="email" value={formData.email} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} placeholder="coordinator@email.com" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>
          </div>

          {/* Recommended Fields (Conditional) */}
          {formData.tenderCategory && (
            <div className="animate-fade-up duration-300">
              <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
                <ClipboardList className="text-[#f1701a] w-6 h-6" /> Recommended Fields
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-[#172033] mb-2">Work Type</label>
                  <input type="text" name="workType" value={formData.workType} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" 
                    placeholder="e.g. Wiring, Painting, Tiling" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#172033] mb-2">Specification</label>
                  <input type="text" name="specification" value={formData.specification} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" 
                    placeholder="e.g. Copper cable, ISI mark" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#172033] mb-2">Material / Product</label>
                  <input type="text" name="materialProduct" value={formData.materialProduct} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" 
                    placeholder="e.g. Copper Cable, 53 Grade Cement" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#172033] mb-2">Size / Dimensions</label>
                  <input type="text" name="sizeDimensions" value={formData.sizeDimensions} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" 
                    placeholder="e.g. 4 sq.mm, 10x10 ft" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#172033] mb-2">Quantity</label>
                  <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} min="0"
                    className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" 
                    placeholder="e.g. 500, 10" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#172033] mb-2">Unit</label>
                  <input type="text" name="unit" value={formData.unit} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" 
                    placeholder="e.g. Meter, Sq.Ft, Nos" />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-[#172033] mb-2">Additional Requirements</label>
                  <textarea name="additionalReq" value={formData.additionalReq} onChange={handleChange} rows="2"
                    className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" 
                    placeholder="Any ISI standards, brand preferences, or other requirements..." />
                </div>
              </div>
            </div>
          )}

          {/* Scope of Work */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <FileText className="text-[#f1701a] w-6 h-6" /> Scope & Specifications
            </h2>
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Detailed Description of Work</label>
                <textarea name="description" value={formData.description} onChange={handleChange} rows="4"
                  className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" placeholder="Outline specific task requirements..."></textarea>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Special Conditions</label>
                <textarea name="specialConditions" value={formData.specialConditions} onChange={handleChange} rows="3"
                  className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" placeholder="Payment terms, timeline restrictions..."></textarea>
              </div>
            </div>
          </div>

          {/* Upload Documents */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <Upload className="text-[#f1701a] w-6 h-6" /> Upload Drawings & BOQ
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { name: 'boqFile', label: 'Bill of Quantities (BOQ)' },
                { name: 'drawingsFile', label: 'Project Drawings' },
                { name: 'specificationsFile', label: 'Technical Specifications' }
              ].map((fileField) => (
                <div key={fileField.name} className="border-2 border-dashed border-[#D9E1EA] rounded-xl p-5 text-center hover:border-[#0e1f4b] bg-white transition-all">
                  <label className="cursor-pointer block">
                    <Upload className={`w-8 h-8 mx-auto mb-2 ${formData[fileField.name] ? 'text-green-500' : 'text-gray-400'}`} />
                    <span className="block text-sm font-semibold text-[#172033] mb-1">{fileField.label}</span>
                    <span className="block text-xs text-gray-500 mb-3 truncate">
                      {formData[fileField.name] ? formData[fileField.name].name : 'PDF, CAD or Excel up to 10MB'}
                    </span>
                    <input type="file" name={fileField.name} onChange={handleChange} className="hidden" accept=".pdf,.dwg,.dxf,.xls,.xlsx,.zip" />
                    <span className="inline-block bg-[#F7F9FC] border border-[#D9E1EA] rounded-lg px-3 py-1.5 text-xs font-semibold text-[#0e1f4b] hover:bg-gray-100 transition-colors">
                      {formData[fileField.name] ? 'Replace' : 'Choose File'}
                    </span>
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Dates */}
          <div>
            <h2 className="text-2xl font-bold text-[#0e1f4b] mb-6 flex items-center gap-2 border-b pb-3">
              <FileText className="text-[#f1701a] w-6 h-6" /> Timeline Dates
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Tender Publish Date</label>
                <input type="date" name="publishDate" value={formData.publishDate} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-2 focus:ring-[#0e1f4b]/20 transition-all" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#172033] mb-2">Tender Closing Date <span className="text-red-500">*</span></label>
                <input type="date" name="closingDate" value={formData.closingDate} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border focus:ring-2 transition-all ${errors.closingDate ? 'border-red-500 focus:ring-red-200' : 'border-[#D9E1EA] focus:border-[#0e1f4b] focus:ring-[#0e1f4b]/20'}`} />
                {errors.closingDate && <p className="text-red-500 text-xs mt-1">{errors.closingDate}</p>}
              </div>
            </div>
          </div>

          {/* Captcha Security Check */}
          <div className="pt-4">
            <MathCaptcha onVerify={setIsCaptchaVerified} />
          </div>

          {/* Submit */}
          <div className="pt-6 border-t border-[#D9E1EA] flex justify-end">
            <button type="submit" disabled={isSubmitting || !isCaptchaVerified} className="flex items-center gap-2 bg-[#f1701a] hover:bg-[#d65e10] text-white px-10 py-4 rounded-xl font-bold transition-all shadow-lg hover-lift disabled:bg-gray-400 disabled:cursor-not-allowed">
              {isSubmitting ? 'Publishing...' : 'Submit Tender'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
