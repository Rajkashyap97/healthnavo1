import specialties from "./specialties";
import cities from "./cities";

const FIRST_NAMES = [
  "Anjali", "Rohan", "Priya", "Vikram", "Sneha", "Arjun", "Kavita", "Rahul",
  "Meera", "Karthik", "Divya", "Sanjay", "Neha", "Aditya", "Pooja", "Suresh",
  "Ritu", "Manoj", "Shalini", "Vivek",
];
const LAST_NAMES = [
  "Sharma", "Iyer", "Reddy", "Gupta", "Nair", "Menon", "Verma", "Rao",
  "Kapoor", "Chatterjee", "Bose", "Pillai", "Mehta", "Joshi", "Desai", "Singh",
];
const LANGS = ["English", "Hindi", "Tamil", "Telugu", "Bengali", "Kannada", "Marathi"];

// Small deterministic PRNG so the same doctorId always yields the same doctor.
function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return function () {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) || 1;
}

export function generateDoctor(specialtySlug, citySlug, index) {
  const id = `${specialtySlug}__${citySlug}__${index}`;
  const rnd = seededRandom(hashString(id));
  const specialty = specialties.find((s) => s.slug === specialtySlug) || specialties[0];
  const city = cities.find((c) => c.slug === citySlug) || cities[0];

  const first = FIRST_NAMES[Math.floor(rnd() * FIRST_NAMES.length)];
  const last = LAST_NAMES[Math.floor(rnd() * LAST_NAMES.length)];
  const experience = 4 + Math.floor(rnd() * 22);
  const fee = [299, 399, 499, 599, 699, 799][Math.floor(rnd() * 6)];
  const rating = (3.9 + rnd() * 1.1).toFixed(1);
  const reviews = 40 + Math.floor(rnd() * 900);
  const availableToday = rnd() > 0.35;
  const langCount = 1 + Math.floor(rnd() * 3);
  const languages = Array.from(
    new Set(Array.from({ length: langCount }, () => LANGS[Math.floor(rnd() * LANGS.length)]))
  );
  const qualification =
    specialtySlug === "general-physician" || specialtySlug === "family-physician"
      ? "MBBS, MD (Medicine)"
      : `MBBS, MD, DNB (${specialty.short})`;

  return {
    id,
    name: `Dr. ${first} ${last}`,
    specialtySlug,
    specialtyName: specialty.name,
    tab: specialty.tab,
    citySlug,
    cityName: city.name,
    experience,
    fee,
    rating,
    reviews,
    availableToday,
    languages,
    qualification,
    initials: `${first[0]}${last[0]}`,
  };
}

export function getDoctors({ specialtySlug, citySlug, page = 1, pageSize = 8, total = 42 }) {
  const start = (page - 1) * pageSize;
  const list = Array.from({ length: pageSize }, (_, i) =>
    generateDoctor(specialtySlug, citySlug, start + i)
  );
  return {
    doctors: list,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
}

export function getDoctorById(id) {
  const [specialtySlug, citySlug, index] = id.split("__");
  if (!specialtySlug || !citySlug || index === undefined) return null;
  return generateDoctor(specialtySlug, citySlug, Number(index));
}
