import { useMemo, useState } from "react";
import { useRouter } from "next/router";
import specialties from "../data/specialties";
import cities from "../data/cities";

export default function SearchBar({ compact = false }) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const router = useRouter();

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    const specialtyMatches = specialties
      .filter((s) => s.name.toLowerCase().includes(q) || s.short.toLowerCase().includes(q))
      .slice(0, 4)
      .map((s) => ({ type: "Specialty", label: s.name, href: `/specialties/${s.slug}` }));
    const cityMatches = cities
      .filter((c) => c.name.toLowerCase().includes(q))
      .slice(0, 3)
      .map((c) => ({ type: "City", label: `Doctors in ${c.name}`, href: `/doctors/${c.slug}` }));
    return [...specialtyMatches, ...cityMatches];
  }, [query]);

  function goTo(href) {
    setQuery("");
    setFocused(false);
    router.push(href);
  }

  return (
    <div className={`relative w-full ${compact ? "max-w-xs" : "max-w-md"}`}>
      <div className="flex items-center rounded-full border border-teal-100 bg-white px-4 py-2 shadow-sm">
        <span className="mr-2 text-teal-500">🔍</span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          placeholder="Search doctors, specialties, cities..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-teal-900/40"
        />
      </div>
      {focused && results.length > 0 && (
        <ul className="absolute z-30 mt-1 w-full overflow-hidden rounded-lg border border-teal-100 bg-white shadow-lg">
          {results.map((r) => (
            <li key={r.href}>
              <button
                onMouseDown={() => goTo(r.href)}
                className="flex w-full items-center justify-between px-4 py-2 text-left text-sm hover:bg-teal-50"
              >
                <span>{r.label}</span>
                <span className="text-xs uppercase tracking-wide text-teal-900/40">{r.type}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
