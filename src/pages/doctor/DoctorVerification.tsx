import React, { useRef, useState } from "react";
import { MdEmail, MdUpload } from "react-icons/md";

export default function DoctorVerification() {
  const [email, setEmail] = useState("");
  const [verificationCode, setVerificationCode] = useState(Array(6).fill(""));
  const inputsRef = useRef<HTMLInputElement[]>([]);

  const handleCodeChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);
    if (value && index < newCode.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (verificationCode[index]) {
        const newCode = [...verificationCode];
        newCode[index] = "";
        setVerificationCode(newCode);
      } else if (index > 0) {
        inputsRef.current[index - 1]?.focus();
      }
    }
  };

  const documentList = ["Medical License", "Certification", "Resume/CV"];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-[#f0fdf8] to-[#e6faf3] font-['Lexend','Noto_Sans',sans-serif]">
      <div className="w-full max-w-3xl bg-white border border-[#d6ede7] p-8 sm:p-10 rounded-3xl shadow-xl">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#121715] text-center mb-6">
          Doctor Verification
        </h1>

        <p className="text-sm sm:text-base text-gray-600 text-center mb-10">
          To ensure the safety and well-being of our patients, all doctors must
          complete verification.
        </p>

        <div className="mb-10">
          <h2 className="text-lg sm:text-xl font-semibold text-[#121715] mb-2">
            Step 1: Email Verification
          </h2>
          <p className="text-sm text-gray-600 mb-3">
            Enter your email address to receive a verification code.
          </p>
          <div className="relative mb-4">
            <MdEmail
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]"
              size={20}
            />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf]"
            />
          </div>
          <button className="w-full bg-[#afe8cf] hover:bg-[#91d6b6] text-[#121715] font-semibold py-3 rounded-full shadow-md transition-all">
            Send Verification Code
          </button>
        </div>

        <div className="mb-10">
          <h2 className="text-lg sm:text-xl font-semibold text-[#121715] mb-2">
            Step 2: Enter Verification Code
          </h2>
          <p className="text-sm text-gray-600 mb-3">
            Enter the 6-digit code sent to your email.
          </p>
          <div className="flex space-x-3 justify-center">
            {verificationCode.map((digit, i) => (
              <input
                key={i}
                ref={(el) => {
                  if (el) inputsRef.current[i] = el;
                }}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleCodeChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className="w-10 h-12 border border-[#cfe6df] rounded-xl text-center text-xl text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf] transition"
              />
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-[#121715] mb-2">
            Step 3: Upload Documents
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Upload the following documents for credential verification:
          </p>
          <div className="space-y-4 mb-6">
            {documentList.map((label, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between bg-[#f7fdfa] border border-[#cfe6df] px-4 py-3 rounded-xl"
              >
                <span className="text-[#2b3c36] font-medium">{label}</span>
                <button className="flex items-center gap-2 bg-[#e0f4eb] hover:bg-[#d1f0e2] text-[#2b3c36] px-4 py-2 rounded-lg text-sm font-medium">
                  <MdUpload size={18} /> Upload
                </button>
              </div>
            ))}
          </div>

          <p className="text-sm text-gray-600 mb-6">
            Our team will review your documents and notify you within 3–5
            business days.
          </p>

          <button className="w-full bg-[#afe8cf] hover:bg-[#91d6b6] text-[#121715] font-semibold py-3 rounded-full shadow-md transition-all">
            Submit Documents
          </button>
        </div>
      </div>
    </div>
  );
}
