import { useState } from "react";
import Link from "next/link";
import specialties from "../data/specialties";
import FolderTag from "./FolderTag";

const BENEFITS = [
  { title: "24x7 Doctor Availability", desc: "Consult a doctor any time of day, including nights, weekends and holidays." },
  { title: "15-Minute Consultations", desc: "Get connected to a doctor quickly, with most consults starting within 15 minutes of booking." },
  { title: "Affordable, Transparent Fees", desc: "See the exact consultation fee upfront — no hidden charges or surprise add-ons." },
  { title: "7-Day Free Follow-up", desc: "Ask follow-up questions to the same doctor for a week after your consult, at no extra cost." },
];

const STEPS_ONLINE = [
  "Search for a specialty or condition, or use the symptom checker.",
  "Choose a doctor based on experience, fee, rating and language.",
  "Pick an available slot and complete payment securely.",
  "Join the video consultation room at your scheduled time.",
  "Get your prescription digitally and message the doctor for 7 days after.",
];

const STEPS_OFFLINE = [
  "Search for a doctor near you by city and specialty.",
  "Book a slot at the clinic or hospital of your choice.",
  "Visit at your scheduled time — no need to wait in line.",
  "Collect your prescription and lab requisitions on the spot.",
  "Book follow-up visits directly from your appointment history.",
];

const FAQS = [
  {
    q: "How does an online doctor consultation work on HealthNavo?",
    a: "You choose a specialty or doctor, pick an available slot, and pay online. At the scheduled time, you join a secure video consultation room from your phone or computer. The doctor reviews your concern, may ask for photos or reports, and shares a digital prescription at the end.",
  },
  {
    q: "Can I consult the same doctor again if my symptoms don't improve?",
    a: "Yes. Every consultation includes a 7-day follow-up window where you can message the same doctor with updates or questions at no extra charge.",
  },
  {
    q: "Are the doctors on HealthNavo verified?",
    a: "Every doctor listed has their qualifications and registration verified before they're allowed to consult on the platform, and profiles show their experience, ratings and specialisation clearly.",
  },
  {
    q: "What if I need an in-person visit instead of a video consult?",
    a: "You can filter doctors by city to find clinics and hospitals near you, and book an in-person slot the same way you'd book a video consult.",
  },
  {
    q: "Is my health information kept private?",
    a: "Yes. Consultation notes, prescriptions and reports are only visible to you and the doctors you consult, in line with our privacy policy.",
  },
];

export default function SEOContentBlock() {
  const [openFaqs, setOpenFaqs] = useState([]);
  const [allExpanded, setAllExpanded] = useState(false);

  function toggleFaq(i) {
    setOpenFaqs((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  }

  function toggleAll() {
    if (allExpanded) {
      setOpenFaqs([]);
      setAllExpanded(false);
    } else {
      setOpenFaqs(FAQS.map((_, i) => i));
      setAllExpanded(true);
    }
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <h2 className="font-display text-2xl font-bold text-teal-900">
        HealthNavo Specialities — Expertise You Can Trust
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-teal-900/70">
        From everyday illnesses to specialist chronic care, HealthNavo connects you with the right
        doctor for every stage of life.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {specialties.map((s) => (
          <div key={s.slug} className="folder-card rounded-card border border-teal-100 bg-white p-5">
            <FolderTag color={s.tab} />
            <p className="font-display text-base font-semibold text-teal-900">{s.name}</p>
            <p className="mt-1 text-sm text-teal-900/70">{s.blurb}</p>
            <Link
              href={`/specialties/${s.slug}`}
              className="mt-2 inline-block text-sm font-semibold text-teal-500 hover:text-teal-700"
            >
              Consult a {s.short} →
            </Link>
          </div>
        ))}
      </div>

      {/* Why choose online consultation */}
      <div className="mt-14">
        <h3 className="font-display text-xl font-bold text-teal-900">Why Choose Online Consultation?</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b) => (
            <div key={b.title} className="rounded-card bg-teal-50/60 p-5">
              <p className="font-display text-sm font-semibold text-teal-900">{b.title}</p>
              <p className="mt-1 text-sm text-teal-900/70">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How to consult */}
      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-xl font-bold text-teal-900">How to Consult a Doctor — Online</h3>
          <ol className="mt-4 space-y-3">
            {STEPS_ONLINE.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm text-teal-900/80">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 font-mono text-xs text-white">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold text-teal-900">How to Consult a Doctor — In Person</h3>
          <ol className="mt-4 space-y-3">
            {STEPS_OFFLINE.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm text-teal-900/80">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-marigold-500 font-mono text-xs text-white">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-14">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-teal-900">Frequently Asked Questions</h3>
          <button
            onClick={toggleAll}
            className="text-sm font-semibold text-teal-500 hover:text-teal-700"
          >
            {allExpanded ? "Collapse all" : "Expand all"}
          </button>
        </div>
        <div className="mt-4 divide-y divide-teal-100 rounded-card border border-teal-100 bg-white">
          {FAQS.map((faq, i) => {
            const open = openFaqs.includes(i);
            return (
              <div key={faq.q} className="px-5">
                <button
                  onClick={() => toggleFaq(i)}
                  className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold text-teal-900"
                >
                  {faq.q}
                  <span className="ml-3 text-teal-500">{open ? "−" : "+"}</span>
                </button>
                {open && <p className="pb-4 text-sm text-teal-900/70">{faq.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
