import React, { useState } from "react";
import {
  MdPerson,
  MdEmail,
  MdPhone,
  MdWork,
  MdAccessTime,
  MdSchool,
} from "react-icons/md";

const DoctorRegister = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    specialization: "",
    experience: "",
    qualifications: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted", formData);
  };

  const inputWrapper = "relative";
  const iconStyle = "absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]";
  const inputStyle =
    "w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf] transition";

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-[#f0fdf8] to-[#e6faf3] font-['Lexend','Noto_Sans',sans-serif]">
      <div className="w-full max-w-6xl bg-white border border-[#d6ede7] p-8 sm:p-12 rounded-3xl shadow-xl">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#121715] text-center mb-10">
          Doctor Registration
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <div>
            <label className="block text-sm font-medium text-[#2b3c36] mb-1">
              Full Name
            </label>
            <div className={inputWrapper}>
              <span className={iconStyle}>
                <MdPerson size={20} />
              </span>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={inputStyle}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2b3c36] mb-1">
              Email ID
            </label>
            <div className={inputWrapper}>
              <span className={iconStyle}>
                <MdEmail size={20} />
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={inputStyle}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2b3c36] mb-1">
              Mobile Number
            </label>
            <div className={inputWrapper}>
              <span className={iconStyle}>
                <MdPhone size={20} />
              </span>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Enter your mobile number"
                className={inputStyle}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2b3c36] mb-1">
              Specialization
            </label>
            <div className={inputWrapper}>
              <span className={iconStyle}>
                <MdWork size={20} />
              </span>
              <input
                type="text"
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                placeholder="e.g. Cardiologist, Dermatologist"
                className={inputStyle}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2b3c36] mb-1">
              Years of Experience
            </label>
            <div className={inputWrapper}>
              <span className={iconStyle}>
                <MdAccessTime size={20} />
              </span>
              <input
                type="number"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="e.g. 5"
                min={0}
                className={inputStyle}
                required
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <label className="block text-sm font-medium text-[#2b3c36] mb-1">
              Qualifications
            </label>
            <div className={inputWrapper}>
              <span className="absolute top-3 left-3 text-[#9bb6ab]">
                <MdSchool size={20} />
              </span>
              <textarea
                name="qualifications"
                value={formData.qualifications}
                onChange={handleChange}
                placeholder="List your degrees, certifications, etc."
                className="w-full min-h-[80px] pl-10 pr-4 py-3 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf] transition resize-none"
                required
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <button
              type="submit"
              className="w-full bg-[#afe8cf] hover:bg-[#91d6b6] text-[#121715] font-semibold py-3 rounded-full shadow-md transition-all"
            >
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DoctorRegister;
