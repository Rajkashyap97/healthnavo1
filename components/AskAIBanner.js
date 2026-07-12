import Link from "next/link";

export default function AskAIBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="folder-card flex flex-col items-center justify-between gap-4 rounded-card bg-marigold-100 px-6 py-6 sm:flex-row">
        <div>
          <p className="font-display text-lg font-semibold text-teal-900">
            Not sure which doctor to see? Ask HealthNavo AI.
          </p>
          <p className="mt-1 text-sm text-teal-900/70">
            Describe your symptoms and get pointed to the right specialist in under a minute.
          </p>
        </div>
        <Link
          href="/symptom-checker"
          className="shrink-0 rounded-full bg-teal-900 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700"
        >
          Try Symptom Checker →
        </Link>
      </div>
    </section>
  );
}
