import { useState } from "react";
import Link from "next/link";
import cities from "../data/cities";
import specialties from "../data/specialties";

const TOP_SLUGS = ["dermatology", "cardiology", "general-physician"];

export default function CityDoctors() {
  const [showAll, setShowAll] = useState(false);
  const visibleCities = showAll ? cities : cities.slice(0, 9);
  const topSpecialties = TOP_SLUGS.map((slug) => specialties.find((s) => s.slug === slug));

  return (
    <section className="bg-teal-50/60 py-10">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h2 className="mb-6 font-display text-2xl font-bold text-teal-900">Find Doctors by City</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCities.map((city) => (
            <div key={city.slug} className="folder-card rounded-card border border-teal-100 bg-white p-5">
              <Link href={`/doctors/${city.slug}`} className="font-display text-lg font-semibold text-teal-900 hover:text-teal-500">
                Doctors in {city.name}
              </Link>
              <ul className="mt-2 space-y-1">
                {topSpecialties.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/doctors/${city.slug}?specialty=${s.slug}`}
                      className="text-sm text-teal-900/70 hover:text-teal-500"
                    >
                      {s.short} in {city.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {!showAll && cities.length > 9 && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setShowAll(true)}
              className="rounded-full border border-teal-500 px-6 py-2 text-sm font-semibold text-teal-700 hover:bg-teal-500 hover:text-white"
            >
              View More Cities
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
