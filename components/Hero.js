import Link from "next/link";
import specialties from "../data/specialties";

const TILE_SLUGS = [
  "general-physician",
  "obstetrics-gynaecology",
  "dermatology",
  "orthopaedics",
  "neurology",
  "cardiology",
  "ent",
  "paediatrics",
];

export default function Hero() {
  const tiles = TILE_SLUGS.map((slug) => specialties.find((s) => s.slug === slug));

  return (
    <section className="bg-gradient-to-br from-teal-900 via-teal-700 to-teal-500">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-marigold-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-marigold-300">
              Consult in 15 minutes
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Your family&apos;s health,
              <br /> one tap away.
            </h1>
            <p className="mt-4 max-w-md text-teal-50/90">
              Book verified doctors, order medicines, and schedule lab tests — all from HealthNavo,
              built for how India actually looks after its health.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/specialties"
                className="rounded-full bg-marigold-500 px-6 py-3 text-sm font-semibold text-white hover:bg-marigold-700"
              >
                Book an Appointment
              </Link>
              <Link
                href="/symptom-checker"
                className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Check Your Symptoms
              </Link>
            </div>
          </div>
          <div className="rounded-card bg-white/10 p-6 backdrop-blur">
            <div className="rounded-card bg-white p-5">
              <p className="font-display text-sm font-semibold text-teal-900">Today&apos;s Health Tip</p>
              <p className="mt-2 text-sm text-teal-900/70">
                Drinking water first thing in the morning kick-starts digestion and helps you feel
                more alert through the day. Small habits, compounded daily, are the real medicine.
              </p>
              <div className="mt-4 flex items-center justify-between text-xs text-teal-900/50">
                <span>HealthNavo Wellness Desk</span>
                <span>Updated today</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {tiles.map((s) => (
            <Link
              key={s.slug}
              href={`/specialties/${s.slug}`}
              className="folder-card flex flex-col items-center gap-2 rounded-card bg-white/95 px-3 py-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="text-2xl">{s.icon}</span>
              <span className="text-xs font-semibold text-teal-900">{s.short}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
