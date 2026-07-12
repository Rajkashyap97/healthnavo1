import { useMemo, useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { getDoctorById } from "../../data/doctors";

function nextDays(count) {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });
}

const TIME_SLOTS = ["09:00 AM", "10:30 AM", "12:00 PM", "02:00 PM", "04:30 PM", "07:00 PM", "09:00 PM"];

export default function BookingPage() {
  const router = useRouter();
  const { slug: doctorId } = router.query;
  const doctor = useMemo(() => (typeof doctorId === "string" ? getDoctorById(doctorId) : null), [doctorId]);

  const [step, setStep] = useState(1);
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvv: "" });

  const days = nextDays(6);

  if (!doctorId) return null;

  if (!doctor) {
    return (
      <>
        <Header />
        <main className="mx-auto max-w-3xl px-4 py-16 text-center">
          <p className="text-teal-900/70">We couldn&apos;t find that doctor. They may no longer be listed.</p>
        </main>
        <Footer />
      </>
    );
  }

  function handlePay(e) {
    e.preventDefault();
    setStep(3);
  }

  return (
    <>
      <Head>
        <title>Book {doctor.name} | HealthNavo</title>
      </Head>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
        {/* Progress */}
        <div className="mb-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-teal-900/50">
          {["Choose Slot", "Payment", "Confirmation"].map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full ${
                  step === i + 1 ? "bg-teal-700 text-white" : step > i + 1 ? "bg-teal-500 text-white" : "bg-teal-50 text-teal-900/40"
                }`}
              >
                {step > i + 1 ? "✓" : i + 1}
              </span>
              <span className={step === i + 1 ? "text-teal-900" : ""}>{label}</span>
              {i < 2 && <span className="mx-1 h-px w-6 bg-teal-100" />}
            </div>
          ))}
        </div>

        <div className="rounded-card border border-teal-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-4 border-b border-teal-50 pb-6">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-full text-lg font-semibold text-white"
              style={{ backgroundColor: doctor.tab }}
            >
              {doctor.initials}
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-teal-900">{doctor.name}</p>
              <p className="text-sm text-teal-900/60">
                {doctor.specialtyName} · {doctor.cityName} · ₹{doctor.fee} consult fee
              </p>
            </div>
          </div>

          {step === 1 && (
            <div>
              <h2 className="font-display text-lg font-semibold text-teal-900">Choose a Slot</h2>
              <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                {days.map((d, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSelectedDay(i);
                      setSelectedSlot(null);
                    }}
                    className={`flex shrink-0 flex-col items-center rounded-lg px-4 py-2 text-sm ${
                      selectedDay === i ? "bg-teal-700 text-white" : "bg-teal-50 text-teal-900"
                    }`}
                  >
                    <span className="text-xs">{d.toLocaleDateString("en-IN", { weekday: "short" })}</span>
                    <span className="font-semibold">{d.getDate()}</span>
                  </button>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`rounded-lg border px-3 py-2 text-sm ${
                      selectedSlot === slot
                        ? "border-teal-700 bg-teal-700 text-white"
                        : "border-teal-100 text-teal-900 hover:border-teal-500"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              <button
                disabled={!selectedSlot}
                onClick={() => setStep(2)}
                className="mt-6 w-full rounded-lg bg-marigold-500 py-3 text-sm font-semibold text-white disabled:opacity-40"
              >
                Continue to Payment — ₹{doctor.fee}
              </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handlePay}>
              <h2 className="font-display text-lg font-semibold text-teal-900">Payment</h2>
              <p className="mt-1 text-sm text-teal-900/60">
                {days[selectedDay].toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })} · {selectedSlot}
              </p>
              <div className="mt-4 space-y-3">
                <input
                  required
                  placeholder="Card Number"
                  value={card.number}
                  onChange={(e) => setCard({ ...card, number: e.target.value })}
                  className="w-full rounded-lg border border-teal-100 px-3 py-2 text-sm outline-none focus:border-teal-500"
                />
                <input
                  required
                  placeholder="Name on Card"
                  value={card.name}
                  onChange={(e) => setCard({ ...card, name: e.target.value })}
                  className="w-full rounded-lg border border-teal-100 px-3 py-2 text-sm outline-none focus:border-teal-500"
                />
                <div className="flex gap-3">
                  <input
                    required
                    placeholder="MM/YY"
                    value={card.expiry}
                    onChange={(e) => setCard({ ...card, expiry: e.target.value })}
                    className="w-1/2 rounded-lg border border-teal-100 px-3 py-2 text-sm outline-none focus:border-teal-500"
                  />
                  <input
                    required
                    placeholder="CVV"
                    value={card.cvv}
                    onChange={(e) => setCard({ ...card, cvv: e.target.value })}
                    className="w-1/2 rounded-lg border border-teal-100 px-3 py-2 text-sm outline-none focus:border-teal-500"
                  />
                </div>
              </div>
              <p className="mt-3 text-xs text-teal-900/40">
                This is a demo checkout — no real payment is processed.
              </p>
              <button
                type="submit"
                className="mt-6 w-full rounded-lg bg-marigold-500 py-3 text-sm font-semibold text-white hover:bg-marigold-700"
              >
                Pay ₹{doctor.fee}
              </button>
            </form>
          )}

          {step === 3 && (
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-3xl">
                ✓
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold text-teal-900">Appointment Confirmed</h2>
              <p className="mt-2 text-sm text-teal-900/70">
                Your consultation with {doctor.name} is booked for{" "}
                {days[selectedDay].toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })} at {selectedSlot}.
              </p>
              <div className="mt-5 rounded-card bg-teal-50/60 p-4 text-left text-sm text-teal-900/70">
                <p className="font-semibold text-teal-900">What happens next</p>
                <ul className="mt-2 space-y-1">
                  <li>• Join the consultation room 5 minutes before your slot from &ldquo;My Health&rdquo;.</li>
                  <li>• Have any relevant reports or photos ready to share.</li>
                  <li>• You get 7 days of free follow-up messaging with {doctor.name} after the consult.</li>
                </ul>
              </div>
              <button
                onClick={() => router.push("/")}
                className="mt-6 rounded-lg bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-teal-900"
              >
                Back to Home
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
