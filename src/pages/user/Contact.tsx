import React, { useState } from "react";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import Button from "../../components/ui/Button";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-[#f0fdf8] to-[#e6faf3] font-['Lexend','Noto_Sans',sans-serif]">
      <div className="w-full max-w-2xl bg-white border border-[#d6ede7] p-8 sm:p-10 rounded-3xl shadow-xl">
        <h2 className="text-3xl font-extrabold text-[#121715] text-center mb-8">
          Contact Us
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-[#2b3c36] mb-1">Name</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]">
                <MdLocationOn size={20} />
              </span>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf] transition"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2b3c36] mb-1">Email</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]">
                <MdEmail size={20} />
              </span>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf] transition"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2b3c36] mb-1">Phone</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]">
                <MdPhone size={20} />
              </span>
              <input
                type="tel"
                name="phone"
                placeholder="123-456-7890"
                value={formData.phone}
                onChange={handleChange}
                className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf] transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2b3c36] mb-1">Message</label>
            <textarea
              name="message"
              placeholder="Your message..."
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf] transition resize-none"
              required
            />
          </div>

          <div>
            <Button variant="primary" fullWidth={true} className="mt-2">
              Send Message
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
