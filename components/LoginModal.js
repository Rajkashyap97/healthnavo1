import { useState } from "react";
import { useAppContext } from "../contexts/AppContext";

export default function LoginModal() {
  const { isLoginOpen, closeLogin } = useAppContext();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  if (!isLoginOpen) return null;

  function handleClose() {
    setStep(1);
    setPhone("");
    setOtp("");
    closeLogin();
  }

  function handleSendOtp(e) {
    e.preventDefault();
    if (phone.trim().length >= 10) setStep(2);
  }

  function handleVerify(e) {
    e.preventDefault();
    setStep(3);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-teal-900/50 px-4"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-sm rounded-card bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <span className="font-display text-xl font-semibold text-teal-900">
            {step === 3 ? "You're in" : "Login to HealthNavo"}
          </span>
          <button
            onClick={handleClose}
            aria-label="Close login"
            className="text-xl leading-none text-teal-700 hover:text-teal-900"
          >
            &times;
          </button>
        </div>

        {step === 1 && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <p className="text-sm text-teal-700/80">
              Enter your mobile number to book appointments, order medicines and view reports.
            </p>
            <div className="flex items-center rounded-lg border border-teal-100 px-3 py-2 focus-within:border-teal-500">
              <span className="mr-2 text-sm text-teal-900/70">+91</span>
              <input
                type="tel"
                required
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="10-digit mobile number"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-teal-700 py-2.5 text-sm font-semibold text-white hover:bg-teal-900"
            >
              Send OTP
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerify} className="space-y-4">
            <p className="text-sm text-teal-700/80">
              We've sent a one-time code to +91 {phone}. (This is a demo — any 4 digits work.)
            </p>
            <input
              type="text"
              required
              maxLength={4}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              placeholder="Enter 4-digit OTP"
              className="w-full rounded-lg border border-teal-100 px-3 py-2 text-sm tracking-widest outline-none focus:border-teal-500"
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-teal-700 py-2.5 text-sm font-semibold text-white hover:bg-teal-900"
            >
              Verify &amp; Continue
            </button>
          </form>
        )}

        {step === 3 && (
          <div className="space-y-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-2xl">
              ✓
            </div>
            <p className="text-sm text-teal-700/80">
              Logged in successfully. You can now book doctors and track appointments from My Health.
            </p>
            <button
              onClick={handleClose}
              className="w-full rounded-lg bg-teal-700 py-2.5 text-sm font-semibold text-white hover:bg-teal-900"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
