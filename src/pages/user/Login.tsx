import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { MdEmail, MdLock } from "react-icons/md";
import Button from "../../components/ui/Button";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-[#f0fdf8] to-[#e6faf3] font-['Lexend','Noto_Sans',sans-serif]">
      <div className="w-full max-w-xl bg-white border border-[#d6ede7] p-8 sm:p-10 rounded-3xl shadow-xl">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#121715] text-center mb-8">
          Vet Login
        </h2>

        <form className="space-y-6">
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
                placeholder="••••••••"
                className="w-full h-12 pl-10 pr-12 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf] transition"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#688277] hover:text-[#121715]"
              >
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
            </div>
          </div>

          <div>
            <Button variant="primary" fullWidth={true} className="mt-3">
              Sign In
            </Button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-[#688277]">
          Don’t have an account?{" "}
          <a
            href="#"
            className="text-[#2ba579] font-medium hover:underline transition"
          >
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
