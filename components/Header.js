import { useState } from "react";
import Link from "next/link";
import { useAppContext } from "../contexts/AppContext";
import SearchBar from "./SearchBar";
import specialties from "../data/specialties";

const CONSULT_LINKS = ["dermatology", "cardiology", "general-physician", "ent", "obstetrics-gynaecology", "paediatrics", "neurology"];

const NAV_ITEMS = [
  {
    label: "Buy Medicines",
    href: "/lab-tests",
    dropdown: [
      { label: "Order Medicines", href: "/lab-tests" },
      { label: "Upload Prescription", href: "/lab-tests" },
      { label: "Health Devices", href: "/lab-tests" },
    ],
  },
  {
    label: "Doctor Consult",
    href: "/specialties",
    dropdown: CONSULT_LINKS.map((slug) => {
      const s = specialties.find((sp) => sp.slug === slug);
      return { label: s.short, href: `/specialties/${s.slug}` };
    }),
  },
  {
    label: "Lab Tests",
    href: "/lab-tests",
    dropdown: [
      { label: "Full Body Checkup", href: "/lab-tests" },
      { label: "Diabetes Panel", href: "/lab-tests" },
      { label: "Thyroid Profile", href: "/lab-tests" },
    ],
  },
  { label: "Circle Membership", href: "/circle-membership" },
  { label: "Hospitals & Clinics", href: "/hospitals-clinics" },
  { label: "Insurance", href: "/insurance" },
  { label: "Diabetes Management Tool", href: "/symptom-checker" },
  { label: "Symptom Checker", href: "/symptom-checker" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];

const SECONDARY_NAV = [
  { label: "Home", href: "/" },
  { label: "Doctors", href: "/specialties" },
  { label: "Medicines", href: "/lab-tests" },
  { label: "Lab Tests", href: "/lab-tests" },
  { label: "Insurance", href: "/insurance" },
  { label: "My Health", href: "/contact" },
];

export default function Header() {
  const { openLogin } = useAppContext();
  const [openIndex, setOpenIndex] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {/* Top bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-700 font-display text-lg font-bold text-white">
            H
          </span>
          <span className="font-display text-xl font-bold text-teal-900">HealthNavo</span>
        </Link>

        <div className="hidden flex-1 justify-center md:flex">
          <SearchBar />
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={openLogin}
            className="rounded-full bg-teal-700 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-900"
          >
            Login
          </button>
          <button
            className="text-2xl text-teal-900 md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </div>

      <div className="px-4 pb-3 md:hidden">
        <SearchBar compact={false} />
      </div>

      {/* Main category nav */}
      <nav className="hidden border-t border-teal-50 bg-white md:block">
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center gap-1 px-4 lg:px-8">
          {NAV_ITEMS.map((item, idx) => (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => item.dropdown && setOpenIndex(idx)}
              onMouseLeave={() => item.dropdown && setOpenIndex(null)}
            >
              <Link
                href={item.href}
                className="block px-3 py-2.5 text-sm font-medium text-teal-900 hover:text-teal-500"
              >
                {item.label}
              </Link>
              {item.dropdown && openIndex === idx && (
                <div className="absolute left-0 top-full z-40 min-w-[200px] rounded-lg border border-teal-100 bg-white py-2 shadow-lg">
                  {item.dropdown.map((d) => (
                    <Link
                      key={d.label}
                      href={d.href}
                      className="block px-4 py-2 text-sm text-teal-900/80 hover:bg-teal-50 hover:text-teal-900"
                    >
                      {d.label}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {mobileOpen && (
        <nav className="border-t border-teal-50 bg-white md:hidden">
          <ul className="flex flex-col px-4 py-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="block py-2 text-sm font-medium text-teal-900">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Sticky secondary nav */}
      <div className="border-t border-teal-100 bg-teal-900">
        <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 lg:px-8">
          {SECONDARY_NAV.map((item) => (
            <li key={item.label} className="shrink-0">
              <Link
                href={item.href}
                className="block px-3 py-2 text-xs font-semibold uppercase tracking-wide text-teal-50/90 hover:text-marigold-300"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
