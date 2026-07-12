import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import FolderTag from "../../components/FolderTag";
import specialties from "../../data/specialties";

export default function SpecialtiesPage() {
  const [query, setQuery] = useState("");

  const filtered = specialties.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.treats.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <>
      <Head>
        <title>All Specialities — Doctor Consult Online | HealthNavo</title>
        <meta
          name="description"
          content="Browse all medical specialities on HealthNavo and consult a verified doctor online in minutes — Dermatology, Cardiology, Paediatrics, Neurology and more."
        />
      </Head>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-teal-900">All Specialities</h1>
        <p className="mt-2 max-w-2xl text-sm text-teal-900/70">
          Expertise you can trust, across every stage of life — pick a speciality to see doctors,
          sub-specialities, and what each one commonly treats.
        </p>

        <div className="mt-6 max-w-md">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by speciality or symptom (e.g. acne, migraine)"
            className="w-full rounded-full border border-teal-100 px-5 py-2.5 text-sm shadow-sm outline-none focus:border-teal-500"
          />
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <Link
              key={s.slug}
              href={`/specialties/${s.slug}`}
              className="folder-card rounded-card border border-teal-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <FolderTag color={s.tab} />
              <div className="flex items-center gap-3">
                <span className="text-3xl">{s.icon}</span>
                <div>
                  <p className="font-display text-lg font-semibold text-teal-900">{s.name}</p>
                  <p className="text-xs text-teal-900/50">{s.subSpecialties.length} sub-specialities</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-teal-900/70">{s.blurb}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {s.treats.slice(0, 3).map((t) => (
                  <span key={t} className="rounded-full bg-teal-50 px-2.5 py-1 text-xs text-teal-700">
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
          {filtered.length === 0 && (
            <p className="col-span-full text-sm text-teal-900/60">
              No specialities match &ldquo;{query}&rdquo;. Try a different term.
            </p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
