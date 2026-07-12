import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import specialties from "../data/specialties";

const SYMPTOMS = [
  { label: "Fever or body ache", specialty: "general-physician" },
  { label: "Skin rash, acne or itching", specialty: "dermatology" },
  { label: "Persistent headache", specialty: "neurology" },
  { label: "Chest pain or palpitations", specialty: "cardiology" },
  { label: "Acidity, bloating or stomach pain", specialty: "gastroenterology" },
  { label: "Joint or back pain", specialty: "orthopaedics" },
  { label: "Anxiety, low mood or sleep issues", specialty: "psychiatry" },
  { label: "Child's cough, cold or vaccination", specialty: "paediatrics" },
  { label: "Ear, nose or throat discomfort", specialty: "ent" },
  { label: "Pregnancy or menstrual concerns", specialty: "obstetrics-gynaecology" },
];

export default function SymptomCheckerPage() {
  const [selected, setSelected] = useState([]);
  const [result, setResult] = useState(null);

  function toggle(label) {
    setSelected((prev) => (prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label]));
  }

  function analyze() {
    if (selected.length === 0) return;
    const counts = {};
    selected.forEach((label) => {
      const match = SYMPTOMS.find((s) => s.label === label);
      counts[match.specialty] = (counts[match.specialty] || 0) + 1;
    });
    const topSlug = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
    setResult(specialties.find((s) => s.slug === topSlug));
  }

  return (
    <>
      <Head>
        <title>Symptom Checker — Ask HealthNavo | HealthNavo</title>
        <meta
          name="description"
          content="Select your symptoms and get matched to the right specialist in under a minute with HealthNavo's symptom checker."
        />
      </Head>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-teal-900">Ask HealthNavo</h1>
        <p className="mt-2 text-sm text-teal-900/70">
          Select what you&apos;re experiencing and we&apos;ll point you to the right specialist. This
          is a guide, not a diagnosis — for anything urgent, consult a doctor directly.
        </p>

        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          {SYMPTOMS.map((s) => (
            <label
              key={s.label}
              className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-sm ${
                selected.includes(s.label) ? "border-teal-700 bg-teal-50" : "border-teal-100"
              }`}
            >
              <input
                type="checkbox"
                checked={selected.includes(s.label)}
                onChange={() => toggle(s.label)}
                className="h-4 w-4 rounded border-teal-300 text-teal-700"
              />
              {s.label}
            </label>
          ))}
        </div>

        <button
          onClick={analyze}
          disabled={selected.length === 0}
          className="mt-6 rounded-full bg-marigold-500 px-6 py-3 text-sm font-semibold text-white hover:bg-marigold-700 disabled:opacity-40"
        >
          Get My Recommendation
        </button>

        {result && (
          <div className="folder-card mt-8 rounded-card border border-teal-100 bg-white p-6">
            <span className="folder-tab" style={{ backgroundColor: result.tab }} />
            <p className="text-sm text-teal-900/60">Based on your symptoms, we&apos;d suggest:</p>
            <div className="mt-2 flex items-center gap-3">
              <span className="text-3xl">{result.icon}</span>
              <p className="font-display text-xl font-bold text-teal-900">{result.name}</p>
            </div>
            <p className="mt-2 text-sm text-teal-900/70">{result.blurb}</p>
            <Link
              href={`/specialties/${result.slug}`}
              className="mt-4 inline-block rounded-full bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-teal-900"
            >
              View {result.short}s →
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
