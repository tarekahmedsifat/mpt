import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  BookOpen, 
  Trophy, 
  Target, 
  Users, 
  MapPin, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  AlertCircle,
  Check
} from 'lucide-react';
import { Link } from 'react-router-dom';

// --- Types ---

interface FormData {
  // Step 1
  studentNameBangla: string;
  studentNameEnglish: string;
  fatherName: string;
  motherName: string;
  dob: string;
  bloodGroup: string;
  mobile: string;
  email: string;
  // Step 2
  institutionName: string;
  institutionAddress: string;
  class: string;
  department: string;
  rollNumber: string;
  totalStudents: string;
  teacherName: string;
  teacherMobile: string;
  // Step 3
  prevExamName: string;
  board: string;
  passingYear: string;
  gpa: string;
  classPosition: string;
  // Step 4
  futureGoal: string;
  whyGoal: string;
  whyScholarship: string;
  prevScholarship: 'yes' | 'no';
  prevScholarshipDetails: string;
  // Step 5
  fatherOccupation: string;
  motherOccupation: string;
  familyMembers: string;
  monthlyIncome: string;
  // Step 6
  village: string;
  postOffice: string;
  upazila: string;
  district: string;
  // Step 7
  confirmed: boolean;
  applicantName: string;
  guardianName: string;
  declarationDate: string;
}

const initialFormData: FormData = {
  studentNameBangla: '',
  studentNameEnglish: '',
  fatherName: '',
  motherName: '',
  dob: '',
  bloodGroup: '',
  mobile: '',
  email: '',
  institutionName: '',
  institutionAddress: '',
  class: '',
  department: '',
  rollNumber: '',
  totalStudents: '',
  teacherName: '',
  teacherMobile: '',
  prevExamName: '',
  board: '',
  passingYear: '',
  gpa: '',
  classPosition: '',
  futureGoal: '',
  whyGoal: '',
  whyScholarship: '',
  prevScholarship: 'no',
  prevScholarshipDetails: '',
  fatherOccupation: '',
  motherOccupation: '',
  familyMembers: '',
  monthlyIncome: '',
  village: '',
  postOffice: '',
  upazila: '',
  district: '',
  confirmed: false,
  applicantName: '',
  guardianName: '',
  declarationDate: new Date().toISOString().split('T')[0],
};

// --- Components ---

const Input = ({ label, name, value, onChange, type = "text", error, placeholder, required = true }: any) => (
  <div className="space-y-1.5">
    <label className="text-sm font-semibold text-slate-700 flex items-center gap-1">
      {label} {required && <span className="text-rose-500">*</span>}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full px-4 py-2.5 rounded-xl border ${error ? 'border-rose-500 bg-rose-50' : 'border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10'} transition-all outline-none text-slate-900 placeholder:text-slate-400`}
    />
    {error && <p className="text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {error}</p>}
  </div>
);

const Textarea = ({ label, name, value, onChange, error, placeholder, required = true }: any) => (
  <div className="space-y-1.5">
    <label className="text-sm font-semibold text-slate-700 flex items-center gap-1">
      {label} {required && <span className="text-rose-500">*</span>}
    </label>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={3}
      className={`w-full px-4 py-2.5 rounded-xl border ${error ? 'border-rose-500 bg-rose-50' : 'border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10'} transition-all outline-none text-slate-900 placeholder:text-slate-400 resize-none`}
    />
    {error && <p className="text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {error}</p>}
  </div>
);

const Select = ({ label, name, value, onChange, options, error, required = true }: any) => (
  <div className="space-y-1.5">
    <label className="text-sm font-semibold text-slate-700 flex items-center gap-1">
      {label} {required && <span className="text-rose-500">*</span>}
    </label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      className={`w-full px-4 py-2.5 rounded-xl border ${error ? 'border-rose-500 bg-rose-50' : 'border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10'} transition-all outline-none text-slate-900 bg-white`}
    >
      <option value="">Select Option</option>
      {options.map((opt: any) => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
    {error && <p className="text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {error}</p>}
  </div>
);

const StepIndicator = ({ currentStep, steps }: { currentStep: number, steps: any[] }) => (
  <div className="mb-12">
    {/* Desktop Stepper */}
    <div className="hidden md:flex items-center justify-between relative">
      <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
      <div 
        className="absolute top-1/2 left-0 h-0.5 bg-blue-500 -translate-y-1/2 z-0 transition-all duration-500"
        style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
      ></div>
      
      {steps.map((step, idx) => (
        <div key={idx} className="relative z-10 flex flex-col items-center">
          <div 
            className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
              idx <= currentStep 
                ? 'bg-blue-500 border-blue-500 text-white shadow-lg shadow-blue-500/20' 
                : 'bg-white border-slate-200 text-slate-400'
            }`}
          >
            {idx < currentStep ? <Check className="w-5 h-5" /> : step.icon}
          </div>
          <span className={`absolute -bottom-7 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap ${idx <= currentStep ? 'text-blue-600' : 'text-slate-400'}`}>
            {step.title}
          </span>
        </div>
      ))}
    </div>

    {/* Mobile Stepper */}
    <div className="md:hidden flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Step {currentStep + 1} of {steps.length}</span>
        <span className="text-xs font-medium text-slate-500">{steps[currentStep].title}</span>
      </div>
      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div 
          className="h-full bg-blue-500 transition-all duration-500"
          style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
        ></div>
      </div>
    </div>
  </div>
);

// --- Main Form Component ---

export default function ApplyForm() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const steps = [
    { title: 'Personal', icon: <User className="w-5 h-5" /> },
    { title: 'Education', icon: <BookOpen className="w-5 h-5" /> },
    { title: 'Academic', icon: <Trophy className="w-5 h-5" /> },
    { title: 'Goals', icon: <Target className="w-5 h-5" /> },
    { title: 'Family', icon: <Users className="w-5 h-5" /> },
    { title: 'Address', icon: <MapPin className="w-5 h-5" /> },
    { title: 'Review', icon: <CheckCircle2 className="w-5 h-5" /> },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validateStep = () => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    
    if (step === 0) {
      if (!formData.studentNameBangla) newErrors.studentNameBangla = 'Required';
      if (!formData.studentNameEnglish) newErrors.studentNameEnglish = 'Required';
      if (!formData.fatherName) newErrors.fatherName = 'Required';
      if (!formData.motherName) newErrors.motherName = 'Required';
      if (!formData.dob) newErrors.dob = 'Required';
      if (!formData.mobile) newErrors.mobile = 'Required';
      if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    } else if (step === 1) {
      if (!formData.institutionName) newErrors.institutionName = 'Required';
      if (!formData.class) newErrors.class = 'Required';
      if (!formData.rollNumber) newErrors.rollNumber = 'Required';
    } else if (step === 2) {
      if (!formData.prevExamName) newErrors.prevExamName = 'Required';
      if (!formData.gpa) newErrors.gpa = 'Required';
    } else if (step === 3) {
      if (!formData.futureGoal) newErrors.futureGoal = 'Required';
      if (!formData.whyScholarship) newErrors.whyScholarship = 'Required';
    } else if (step === 4) {
      if (!formData.fatherOccupation) newErrors.fatherOccupation = 'Required';
      if (!formData.monthlyIncome) newErrors.monthlyIncome = 'Required';
    } else if (step === 5) {
      if (!formData.village) newErrors.village = 'Required';
      if (!formData.district) newErrors.district = 'Required';
    } else if (step === 6) {
      if (!formData.confirmed) newErrors.confirmed = 'You must confirm the declaration';
      if (!formData.applicantName) newErrors.applicantName = 'Required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep(prev => Math.min(prev + 1, steps.length - 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    setStep(prev => Math.max(prev - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep()) {
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-[2.5rem] p-12 text-center shadow-xl border border-slate-100"
        >
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
          <h2 className="text-3xl  italic text-slate-900 mb-4">Application Submitted!</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Thank you for applying to the Moral Parenting Trust scholarship. Your application has been received and is currently under review.
          </p>
          <Link to="/"
            className="w-full py-4 bg-slate-900 text-white rounded-2xl font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10"
          >
            Return to Home
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-6 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <Link to='/'
            className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors text-sm font-medium"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="text-right">
            <h1 className="text-2xl  italic text-slate-900">Scholarship Application</h1>
            <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">Moral Parenting Trust</p>
          </div>
        </div>

        {/* Stepper */}
        <StepIndicator currentStep={step} steps={steps} />

        {/* Form Content */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16"></div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="border-b border-slate-100 pb-6">
                <h2 className="text-xl font-semibold text-slate-900">{steps[step].title} Information</h2>
                <p className="text-slate-400 text-sm mt-1">Please provide accurate details for your application.</p>
              </div>

              {step === 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="Student Name (Bangla)" name="studentNameBangla" value={formData.studentNameBangla} onChange={handleChange} error={errors.studentNameBangla} />
                  <Input label="Student Name (English)" name="studentNameEnglish" value={formData.studentNameEnglish} onChange={handleChange} error={errors.studentNameEnglish} />
                  <Input label="Father's Name" name="fatherName" value={formData.fatherName} onChange={handleChange} error={errors.fatherName} />
                  <Input label="Mother's Name" name="motherName" value={formData.motherName} onChange={handleChange} error={errors.motherName} />
                  <Input label="Date of Birth" name="dob" type="date" value={formData.dob} onChange={handleChange} error={errors.dob} />
                  <Select label="Blood Group" name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} options={[
                    { label: 'A+', value: 'A+' }, { label: 'A-', value: 'A-' },
                    { label: 'B+', value: 'B+' }, { label: 'B-', value: 'B-' },
                    { label: 'O+', value: 'O+' }, { label: 'O-', value: 'O-' },
                    { label: 'AB+', value: 'AB+' }, { label: 'AB-', value: 'AB-' },
                  ]} />
                  <Input label="Mobile Number" name="mobile" value={formData.mobile} onChange={handleChange} error={errors.mobile} />
                  <Input label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} error={errors.email} required={false} />
                </div>
              )}

              {step === 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <Input label="Institution Name" name="institutionName" value={formData.institutionName} onChange={handleChange} error={errors.institutionName} />
                  </div>
                  <div className="md:col-span-2">
                    <Input label="Institution Address" name="institutionAddress" value={formData.institutionAddress} onChange={handleChange} />
                  </div>
                  <Input label="Class" name="class" value={formData.class} onChange={handleChange} error={errors.class} />
                  <Input label="Department / Group" name="department" value={formData.department} onChange={handleChange} />
                  <Input label="Roll Number" name="rollNumber" value={formData.rollNumber} onChange={handleChange} error={errors.rollNumber} />
                  <Input label="Total Students in Class" name="totalStudents" value={formData.totalStudents} onChange={handleChange} />
                  <Input label="Class Teacher Name" name="teacherName" value={formData.teacherName} onChange={handleChange} />
                  <Input label="Teacher Mobile Number" name="teacherMobile" value={formData.teacherMobile} onChange={handleChange} />
                </div>
              )}

              {step === 2 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="Previous Exam Name" name="prevExamName" value={formData.prevExamName} onChange={handleChange} error={errors.prevExamName} />
                  <Input label="Board" name="board" value={formData.board} onChange={handleChange} />
                  <Input label="Passing Year" name="passingYear" value={formData.passingYear} onChange={handleChange} />
                  <Input label="GPA" name="gpa" value={formData.gpa} onChange={handleChange} error={errors.gpa} />
                  <Input label="Current Class Position" name="classPosition" value={formData.classPosition} onChange={handleChange} />
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <Textarea label="Future Goal" name="futureGoal" value={formData.futureGoal} onChange={handleChange} error={errors.futureGoal} placeholder="What do you want to become in the future?" />
                  <Textarea label="Why do you want to achieve this goal?" name="whyGoal" value={formData.whyGoal} onChange={handleChange} />
                  <Textarea label="Why do you need this scholarship?" name="whyScholarship" value={formData.whyScholarship} onChange={handleChange} error={errors.whyScholarship} />
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-slate-700">Have you received any previous scholarship?</label>
                    <div className="flex gap-4">
                      {['yes', 'no'].map(opt => (
                        <label key={opt} className="flex items-center gap-2 cursor-pointer">
                          <input 
                            type="radio" 
                            name="prevScholarship" 
                            value={opt} 
                            checked={formData.prevScholarship === opt} 
                            onChange={handleChange}
                            className="w-4 h-4 text-blue-500 border-slate-300 focus:ring-blue-500"
                          />
                          <span className="text-sm text-slate-600 capitalize">{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  {formData.prevScholarship === 'yes' && (
                    <Textarea label="Previous Scholarship Details" name="prevScholarshipDetails" value={formData.prevScholarshipDetails} onChange={handleChange} />
                  )}
                </div>
              )}

              {step === 4 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="Father's Occupation" name="fatherOccupation" value={formData.fatherOccupation} onChange={handleChange} error={errors.fatherOccupation} />
                  <Input label="Mother's Occupation" name="motherOccupation" value={formData.motherOccupation} onChange={handleChange} />
                  <Input label="Total Family Members" name="familyMembers" value={formData.familyMembers} onChange={handleChange} />
                  <Input label="Monthly Family Income" name="monthlyIncome" value={formData.monthlyIncome} onChange={handleChange} error={errors.monthlyIncome} />
                </div>
              )}

              {step === 5 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="Village / Area" name="village" value={formData.village} onChange={handleChange} error={errors.village} />
                  <Input label="Post Office" name="postOffice" value={formData.postOffice} onChange={handleChange} />
                  <Input label="Upazila" name="upazila" value={formData.upazila} onChange={handleChange} />
                  <Input label="District" name="district" value={formData.district} onChange={handleChange} error={errors.district} />
                </div>
              )}

              {step === 6 && (
                <div className="space-y-8">
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Review Your Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                      <div className="text-sm"><span className="text-slate-400">Name:</span> <span className="font-medium text-slate-900">{formData.studentNameEnglish}</span></div>
                      <div className="text-sm"><span className="text-slate-400">Institution:</span> <span className="font-medium text-slate-900">{formData.institutionName}</span></div>
                      <div className="text-sm"><span className="text-slate-400">Mobile:</span> <span className="font-medium text-slate-900">{formData.mobile}</span></div>
                      <div className="text-sm"><span className="text-slate-400">GPA:</span> <span className="font-medium text-slate-900">{formData.gpa}</span></div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <div className="relative flex items-center mt-1">
                        <input 
                          type="checkbox" 
                          name="confirmed" 
                          checked={formData.confirmed} 
                          onChange={handleChange}
                          className="peer appearance-none w-5 h-5 rounded border-2 border-slate-200 checked:bg-blue-500 checked:border-blue-500 transition-all cursor-pointer"
                        />
                        <Check className="absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 left-0.5 pointer-events-none transition-opacity" />
                      </div>
                      <span className="text-sm text-slate-600 leading-relaxed group-hover:text-slate-900 transition-colors">
                        I confirm that all the information provided above is correct to the best of my knowledge. I understand that any false information may lead to the cancellation of my application.
                      </span>
                    </label>
                    {errors.confirmed && <p className="text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.confirmed}</p>}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                      <Input label="Applicant Name" name="applicantName" value={formData.applicantName} onChange={handleChange} error={errors.applicantName} />
                      <Input label="Guardian Name" name="guardianName" value={formData.guardianName} onChange={handleChange} />
                      <Input label="Date" name="declarationDate" type="date" value={formData.declarationDate} onChange={handleChange} />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="mt-12 flex items-center justify-between pt-8 border-t border-slate-100">
            <button
              onClick={prevStep}
              disabled={step === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                step === 0 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            
            {step === steps.length - 1 ? (
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-10 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
              >
                Submit Application <CheckCircle2 className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={nextStep}
                className="flex items-center gap-2 px-10 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
              >
                Next Step <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
