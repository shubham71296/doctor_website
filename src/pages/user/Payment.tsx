import { useState } from "react";
import { MdCreditCard, MdDateRange, MdVpnKey, MdPerson } from "react-icons/md";
import Button from "../../components/ui/Button";

export default function Payment() {
  const [paymentMethod, setPaymentMethod] = useState("card");

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-[#f0fdf8] to-[#e6faf3] font-['Lexend','Noto_Sans',sans-serif]">
      <div className="w-full max-w-xl bg-white border border-[#d6ede7] p-8 sm:p-10 rounded-3xl shadow-xl">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#121715] text-center mb-2">
          Payment Details
        </h2>
        <p className="text-[#688277] text-sm mb-8 text-center">
          Please review the details below and proceed with your payment.
        </p>

        {/* Invoice Summary */}
        <div className="w-full border border-[#cfe6df] rounded-2xl mb-6 overflow-hidden">
          <div className="px-4 py-3 border-b border-[#cfe6df] bg-[#f9fdfa]">
            <p className="text-[#121715] font-semibold text-sm">
              Invoice Summary
            </p>
          </div>
          <div className="px-4 py-3 flex justify-between border-b border-[#cfe6df]">
            <span className="text-[#688277] text-sm">Service</span>
            <span className="text-[#121715] text-sm font-medium">
              Annual Checkup
            </span>
          </div>
          <div className="px-4 py-3 flex justify-between border-b border-[#cfe6df]">
            <span className="text-[#688277] text-sm">Date</span>
            <span className="text-[#121715] text-sm font-medium">
              July 14, 2024
            </span>
          </div>
          <div className="px-4 py-3 flex justify-between">
            <span className="text-[#688277] text-sm">Amount</span>
            <span className="text-[#121715] text-sm font-bold">$120.00</span>
          </div>
        </div>

        <div className="w-full mb-6">
          <p className="text-[#2b3c36] text-sm font-medium mb-2">
            Payment Method
          </p>
          <div className="flex gap-3 sm:gap-4 px-0 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setPaymentMethod("card")}
              className={`px-4 py-2 rounded-full border transition cursor-pointer whitespace-nowrap text-sm sm:text-base font-medium ${
                paymentMethod === "card"
                  ? "bg-[#afe8cf] text-black border-[#afe8cf]"
                  : "bg-white text-[#121715] border-[#dde4e1] hover:bg-[#abefd6]"
              }`}
            >
              Credit/Debit Card
            </button>
            <button
              onClick={() => setPaymentMethod("paypal")}
              className={`px-4 py-2 rounded-full border transition cursor-pointer whitespace-nowrap text-sm sm:text-base font-medium ${
                paymentMethod === "paypal"
                  ? "bg-[#afe8cf] text-black border-[#afe8cf]"
                  : "bg-white text-[#121715] border-[#dde4e1] hover:bg-[#abefd6]"
              }`}
            >
              PayPal
            </button>
          </div>
        </div>

        {paymentMethod === "card" && (
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[#2b3c36] mb-1">
                Card Number
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]">
                  <MdCreditCard size={20} />
                </span>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf] transition"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-[#2b3c36] mb-1">
                  Expiry Date
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]">
                    <MdDateRange size={20} />
                  </span>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf] transition"
                    required
                  />
                </div>
              </div>

              <div className="flex-1">
                <label className="block text-sm font-medium text-[#2b3c36] mb-1">
                  CVV
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]">
                    <MdVpnKey size={20} />
                  </span>
                  <input
                    type="text"
                    placeholder="CVV"
                    className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf] transition"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#2b3c36] mb-1">
                Name on Card
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9bb6ab]">
                  <MdPerson size={20} />
                </span>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full h-12 pl-10 pr-4 border border-[#cfe6df] rounded-xl bg-white placeholder:text-[#9bb6ab] text-[#121715] focus:outline-none focus:ring-2 focus:ring-[#afe8cf] transition"
                  required
                />
              </div>
            </div>

            <Button variant="primary" fullWidth={true} className="mt-3">
              Pay Now
            </Button>
          </form>
        )}

        {paymentMethod === "paypal" && (
          <div className="text-center">
            <p className="text-[#688277] text-sm mb-4">
              You will be redirected to PayPal to complete your payment.
            </p>
            <Button variant="primary" fullWidth={true}>
              Pay with PayPal
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
