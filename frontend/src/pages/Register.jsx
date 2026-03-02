import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { registrationsAPI } from '../utils/api';
import { User, Phone, MapPin, GraduationCap, Plus, Trash2, ArrowLeft, CheckCircle, Sparkles, Mail, Eye, EyeOff, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

const Register = () => {
  const [formData, setFormData] = useState({
    nameEnglish: '',
    nameBangla: '',
    fatherName: '',
    motherName: '',
    dateOfBirth: '',
    gender: '',
    nidOrBirth: '',
    mobile: '',
    guardianMobile: '',
    permanentAddress: '',
    presentAddress: '',
    education: [{ examName: '', passingYear: '', result: '', board: '', rollNumber: '', registrationNumber: '' }],
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { label: 'Personal', icon: User },
    { label: 'Contact', icon: Phone },
    { label: 'Address', icon: MapPin },
    { label: 'Education', icon: GraduationCap },
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEducationChange = (index, field, value) => {
    const newEducation = [...formData.education];
    newEducation[index][field] = value;
    setFormData({ ...formData, education: newEducation });
  };

  const addEducation = () => {
    setFormData({
      ...formData,
      education: [...formData.education, { examName: '', passingYear: '', result: '', board: '', rollNumber: '', registrationNumber: '' }]
    });
  };

  const removeEducation = (index) => {
    const newEducation = formData.education.filter((_, i) => i !== index);
    setFormData({ ...formData, education: newEducation });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await registrationsAPI.submitApplication(formData);
      toast.success('Application submitted successfully! We will review and contact you soon.');
      setFormData({
        nameEnglish: '',
        nameBangla: '',
        fatherName: '',
        motherName: '',
        dateOfBirth: '',
        gender: '',
        nidOrBirth: '',
        mobile: '',
        guardianMobile: '',
        permanentAddress: '',
        presentAddress: '',
        education: [{ examName: '', passingYear: '', result: '', board: '', rollNumber: '', registrationNumber: '' },],
        email: '',
        password: ''
      });
      setCurrentStep(0);
    } catch (error) {
      toast.error('Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-4 py-3.5 border-[1.5px] border-slate-200 rounded-xl bg-white/80 backdrop-blur-sm text-slate-800 placeholder-slate-400 transition-all duration-300 focus:border-indigo-400 focus:ring-[3px] focus:ring-indigo-500/10 focus:outline-none hover:border-slate-300 text-[0.9375rem]";
  const labelClass = "block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider";

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 40%, #312e81 70%, #1e40af 100%)' }}>
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #818cf8, transparent)' }}></div>
        <div className="absolute top-1/2 -left-20 w-60 h-60 rounded-full opacity-15" style={{ background: 'radial-gradient(circle, #34d399, transparent)' }}></div>
        <div className="absolute -bottom-20 right-1/4 w-72 h-72 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #a78bfa, transparent)' }}></div>
        {/* Subtle grid pattern */}
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      {/* Back to Home button */}
      <div className="relative z-10 pt-6 px-4 sm:px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-200 text-sm font-medium group">
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
          Back to Home
        </Link>
      </div>

      <div className="relative z-10 py-8 px-4 sm:px-6 flex items-start justify-center">
        <div className="w-full max-w-2xl">
          {/* Header Card */}
          <div className="text-center mb-8 animate-fade-in-up">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-5" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 8px 32px rgba(99, 102, 241, 0.4)' }}>
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Student Registration</h1>
            <p className="text-indigo-200/80 mt-2 text-base sm:text-lg">Apply for Computer Training Courses at KDPO</p>
          </div>

          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-2 mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <React.Fragment key={index}>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(index)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${currentStep === index
                      ? 'bg-white text-indigo-700 shadow-lg shadow-indigo-500/20 scale-105'
                      : currentStep > index
                        ? 'bg-indigo-500/30 text-white/90'
                        : 'bg-white/10 text-white/50 hover:bg-white/15 hover:text-white/70'
                      }`}
                  >
                    <StepIcon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{step.label}</span>
                  </button>
                  {index < steps.length - 1 && (
                    <div className={`w-6 h-0.5 rounded-full transition-colors duration-300 ${currentStep > index ? 'bg-indigo-400' : 'bg-white/15'
                      }`}></div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Form Card */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(20px)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.3), 0 0 60px rgba(99, 102, 241, 0.1)' }}>
              <form onSubmit={handleSubmit} className="p-6 sm:p-8">

                {/* Step 0: Personal Info */}
                <div className={`space-y-5 ${currentStep === 0 ? 'block' : 'hidden'}`}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600">
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">Personal Information</h3>
                      <p className="text-xs text-slate-400">Fill in your personal details</p>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Full Name (English) *</label>
                    <input
                      type="text"
                      name="nameEnglish"
                      required
                      placeholder="Enter your full name"
                      className={inputClass}
                      value={formData.nameEnglish}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>পূর্ণ নাম (বাংলা) *</label>
                    <input
                      type="text"
                      name="nameBangla"
                      required
                      placeholder="আপনার পূর্ণ নাম লিখুন"
                      className={inputClass}
                      value={formData.nameBangla}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Father's Name *</label>
                      <input
                        type="text"
                        name="fatherName"
                        required
                        placeholder="Father's name"
                        className={inputClass}
                        value={formData.fatherName}
                        onChange={handleChange}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Mother's Name *</label>
                      <input
                        type="text"
                        name="motherName"
                        required
                        placeholder="Mother's name"
                        className={inputClass}
                        value={formData.motherName}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Date of Birth *</label>
                      <input
                        type="date"
                        name="dateOfBirth"
                        required
                        className={inputClass}
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Gender *</label>
                      <select
                        name="gender"
                        required
                        className={inputClass}
                        value={formData.gender}
                        onChange={handleChange}
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>NID / Birth Certificate Number *</label>
                    <input
                      type="text"
                      name="nidOrBirth"
                      required
                      placeholder="Enter NID or Birth Certificate number"
                      className={inputClass}
                      value={formData.nidOrBirth}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Step 1: Contact Info */}
                <div className={`space-y-5 ${currentStep === 1 ? 'block' : 'hidden'}`}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">Contact Information</h3>
                      <p className="text-xs text-slate-400">How can we reach you?</p>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Mobile Number *</label>
                    <input
                      type="tel"
                      name="mobile"
                      required
                      placeholder="01XXX-XXXXXX"
                      className={inputClass}
                      value={formData.mobile}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Guardian Mobile *</label>
                    <input
                      type="tel"
                      name="guardianMobile"
                      required
                      placeholder="01XXX-XXXXXX"
                      className={inputClass}
                      value={formData.guardianMobile}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Step 2: Address */}
                <div className={`space-y-5 ${currentStep === 2 ? 'block' : 'hidden'}`}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-50 text-amber-600">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">Address Information</h3>
                      <p className="text-xs text-slate-400">Where do you live?</p>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Permanent Address *</label>
                    <textarea
                      name="permanentAddress"
                      required
                      rows={3}
                      placeholder="Enter your permanent address..."
                      className={`${inputClass} resize-none`}
                      value={formData.permanentAddress}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Present Address *</label>
                    <textarea
                      name="presentAddress"
                      required
                      rows={3}
                      placeholder="Enter your present address..."
                      className={`${inputClass} resize-none`}
                      value={formData.presentAddress}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Step 3: Education */}
                <div className={`space-y-5 ${currentStep === 3 ? 'block' : 'hidden'}`}>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-violet-50 text-violet-600">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-800">Educational Qualifications</h3>
                        <p className="text-xs text-slate-400">Add your education history</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={addEducation}
                      className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-indigo-600 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-all duration-200"
                    >
                      <Plus className="h-4 w-4" />
                      <span className="hidden sm:inline">Add</span>
                    </button>
                  </div>

                  {formData.education.map((edu, index) => (
                    <div key={index} className="rounded-xl border-[1.5px] border-slate-100 bg-slate-50/50 p-4 sm:p-5 space-y-3 transition-all duration-200 hover:border-slate-200" style={{ animation: 'fadeInUp 0.3s ease-out forwards', animationDelay: `${index * 0.05}s` }}>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-indigo-100 text-indigo-600 text-xs font-bold">{index + 1}</span>
                          <span className="text-sm font-semibold text-slate-600">Education Entry</span>
                        </div>
                        {formData.education.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeEducation(index)}
                            className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <select
                          className={inputClass}
                          value={edu.examName}
                          onChange={(e) => handleEducationChange(index, 'examName', e.target.value)}
                        >
                          <option value="">Select Exam</option>
                          <option value="SSC">SSC</option>
                          <option value="HSC">HSC</option>
                          <option value="Diploma">Diploma</option>
                          <option value="Honours">Honours</option>
                          <option value="Masters">Masters</option>
                          <option value="Others">Others</option>
                        </select>

                        <input
                          type="number"
                          placeholder="Passing Year"
                          className={inputClass}
                          value={edu.passingYear}
                          onChange={(e) => handleEducationChange(index, 'passingYear', e.target.value)}
                        />
                        <input
                          type="text"
                          placeholder="GPA/CGPA"
                          className={inputClass}
                          value={edu.result}
                          onChange={(e) => handleEducationChange(index, 'result', e.target.value)}
                        />
                        <input
                          type="text"
                          placeholder="Board (e.g., Cumilla)"
                          className={inputClass}
                          value={edu.board}
                          onChange={(e) => handleEducationChange(index, 'board', e.target.value)}
                        />
                        <input
                          type="text"
                          placeholder="Roll Number"
                          className={inputClass}
                          value={edu.rollNumber}
                          onChange={(e) => handleEducationChange(index, 'rollNumber', e.target.value)}
                        />
                        <input
                          type="text"
                          placeholder="Registration Number"
                          className={inputClass}
                          value={edu.registrationNumber}
                          onChange={(e) => handleEducationChange(index, 'registrationNumber', e.target.value)}
                        />
                      </div>
                    </div>
                  ))}

                  <div className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">
                        Email Address *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <Mail className="h-4.5 w-4.5 text-slate-400" />
                        </div>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          className="w-full pl-11 pr-4 py-3.5 border-[1.5px] border-slate-200 rounded-xl bg-white/80 text-slate-800 placeholder-slate-400 transition-all duration-300 focus:border-indigo-400 focus:ring-[3px] focus:ring-indigo-500/10 focus:outline-none hover:border-slate-300 text-[0.9375rem]"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="password" className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">
                        Password *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <Lock className="h-4.5 w-4.5 text-slate-400" />
                        </div>
                        <input
                          id="password"
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          required
                          className="w-full pl-11 pr-12 py-3.5 border-[1.5px] border-slate-200 rounded-xl bg-white/80 text-slate-800 placeholder-slate-400 transition-all duration-300 focus:border-indigo-400 focus:ring-[3px] focus:ring-indigo-500/10 focus:outline-none hover:border-slate-300 text-[0.9375rem]"
                          placeholder="Enter your password"
                          value={formData.password}
                          onChange={handleChange}
                        />
                        <button
                          type="button"
                          className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Navigation & Submit */}
                <div className="mt-8 flex items-center justify-between gap-3">
                  {currentStep > 0 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(currentStep - 1)}
                      className="flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 transition-all duration-200"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Previous
                    </button>
                  ) : <div />}

                  {currentStep < steps.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(currentStep + 1)}
                      className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white rounded-xl transition-all duration-300 hover:translate-y-[-1px]"
                      style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 4px 16px rgba(99, 102, 241, 0.3)' }}
                    >
                      Next Step
                      <Sparkles className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex items-center gap-2 px-8 py-3.5 text-sm font-bold text-white rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:translate-y-[-1px]"
                      style={{ background: 'linear-gradient(135deg, #059669, #10b981)', boxShadow: '0 4px 16px rgba(16, 185, 129, 0.3)' }}
                    >
                      {loading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white"></div>
                          Submitting...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4" />
                          Submit Application
                        </>
                      )}
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Footer text */}
          <p className="text-center text-indigo-200/50 text-xs mt-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            © 2024 Katbowla Digital Post Office. Your information is safe with us.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;