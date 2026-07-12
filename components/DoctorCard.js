import Link from "next/link";
import FolderTag from "./FolderTag";

export default function DoctorCard({ doctor }) {
  return (
    <div className="folder-card mt-3 rounded-card border border-teal-100 bg-white p-5 shadow-sm transition hover:shadow-md">
      <FolderTag color={doctor.tab} />
      <div className="flex items-start gap-4">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-semibold text-white"
          style={{ backgroundColor: doctor.tab }}
        >
          {doctor.initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-semibold text-teal-900">{doctor.name}</h3>
            {doctor.availableToday && (
              <span className="whitespace-nowrap rounded-full bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-700">
                Available today
              </span>
            )}
          </div>
          <p className="mt-0.5 text-sm text-teal-900/70">{doctor.qualification}</p>
          <p className="text-sm text-teal-900/70">{doctor.specialtyName} · {doctor.experience} yrs exp · {doctor.cityName}</p>
          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-teal-900/70">
            <span>⭐ {doctor.rating} ({doctor.reviews})</span>
            <span>Speaks: {doctor.languages.join(", ")}</span>
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-teal-50 pt-4">
        <div className="font-mono text-sm text-teal-900">
          <span className="font-semibold">₹{doctor.fee}</span>
          <span className="text-teal-900/50"> consult fee</span>
        </div>
        <Link
          href={`/book/${doctor.id}`}
          className="rounded-lg bg-marigold-500 px-4 py-2 text-sm font-semibold text-white hover:bg-marigold-700"
        >
          Book Now
        </Link>
      </div>
    </div>
  );
}
