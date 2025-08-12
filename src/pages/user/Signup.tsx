import React, { useState } from "react";
import { MdPerson, MdEmail, MdLock, MdPhone } from "react-icons/md";
import { FiEye, FiEyeOff } from "react-icons/fi";
import Button from "../../components/ui/Button";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-[#f0fdf8] to-[#e6faf3] font-['Lexend','Noto_Sans',sans-serif]">
      <div className="w-full max-w-xl bg-white border border-[#d6ede7] p-8 sm:p-10 rounded-3xl shadow-xl">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#121715] text-center mb-8">
          User Registration
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-[#2b3c36] mb-1">
              Full Name
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]">
                <MdPerson size={20} />
              </span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf] transition"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2b3c36] mb-1">
              Email
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]">
                <MdEmail size={20} />
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf] transition"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2b3c36] mb-1">
              Password
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]">
                <MdLock size={20} />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="********"
                className="w-full h-12 pl-10 pr-10 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf] transition"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                 {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2b3c36] mb-1">
              Mobile Number
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]">
                <MdPhone size={20} />
              </span>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Enter your mobile number"
                className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf] transition"
                required
              />
            </div>
          </div>

          <div>
            <Button variant="primary" fullWidth={true} className="mt-3">
              Register
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
