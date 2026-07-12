import Link from "next/link";
import specialties from "../data/specialties";
import cities from "../data/cities";

export default function Footer() {
  const topSpecialties = specialties.slice(0, 6);
  const topCities = cities.slice(0, 6);

  return (
    <footer className="bg-teal-900 text-teal-50">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:grid-cols-3 lg:grid-cols-6 lg:px-8">
        <div>
          <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-marigold-300">
            About HealthNavo
          </h4>
          <ul className="space-y-2 text-sm text-teal-50/80">
            <li><Link href="/contact">Our Story</Link></li>
            <li><Link href="/contact">Careers</Link></li>
            <li><Link href="/contact">Press</Link></li>
            <li><Link href="/contact">Investor Relations</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-marigold-300">
            Services
          </h4>
          <ul className="space-y-2 text-sm text-teal-50/80">
            <li><Link href="/specialties">Doctor Consult</Link></li>
            <li><Link href="/lab-tests">Buy Medicines</Link></li>
            <li><Link href="/lab-tests">Lab Tests</Link></li>
            <li><Link href="/circle-membership">Circle Membership</Link></li>
            <li><Link href="/insurance">Insurance</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-marigold-300">
            Top Specialities
          </h4>
          <ul className="space-y-2 text-sm text-teal-50/80">
            {topSpecialties.map((s) => (
              <li key={s.slug}>
                <Link href={`/specialties/${s.slug}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-marigold-300">
            Doctors by City
          </h4>
          <ul className="space-y-2 text-sm text-teal-50/80">
            {topCities.map((c) => (
              <li key={c.slug}>
                <Link href={`/doctors/${c.slug}`}>Doctors in {c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-marigold-300">
            Top Hospitals
          </h4>
          <ul className="space-y-2 text-sm text-teal-50/80">
            <li><Link href="/hospitals-clinics">HealthNavo City Hospital</Link></li>
            <li><Link href="/hospitals-clinics">HealthNavo Cradle (Maternity)</Link></li>
            <li><Link href="/hospitals-clinics">HealthNavo Heart Institute</Link></li>
            <li><Link href="/hospitals-clinics">HealthNavo Cancer Centre</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-marigold-300">
            Momverse
          </h4>
          <ul className="space-y-2 text-sm text-teal-50/80">
            <li><Link href="/specialties/obstetrics-gynaecology">Pregnancy Week by Week</Link></li>
            <li><Link href="/blogs">Baby Care Tips</Link></li>
            <li><Link href="/specialties/obstetrics-gynaecology">Ask an Ob-Gyn</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-teal-50/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 lg:flex-row lg:px-8">
          <div className="flex gap-3">
            <span className="rounded-md border border-teal-50/30 px-4 py-2 text-xs">Get it on Google Play</span>
            <span className="rounded-md border border-teal-50/30 px-4 py-2 text-xs">Download on the App Store</span>
          </div>
          <div className="flex gap-4 text-lg">
            <span aria-label="Facebook">📘</span>
            <span aria-label="Instagram">📷</span>
            <span aria-label="Twitter">🐦</span>
            <span aria-label="YouTube">▶️</span>
          </div>
        </div>
      </div>

      <div className="border-t border-teal-50/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-teal-50/60 lg:flex-row lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">Privacy Policy</Link>
            <Link href="/contact">Terms of Use</Link>
            <Link href="/contact">Refund Policy</Link>
            <Link href="/contact">Corporate Disclosures</Link>
            <Link href="/contact">Sitemap</Link>
          </div>
          <p>© {new Date().getFullYear()} HealthNavo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
