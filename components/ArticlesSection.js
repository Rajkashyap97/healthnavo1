import Link from "next/link";
import blogs from "../data/blogs";

export default function ArticlesSection() {
  const featured = blogs.slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="mb-6 flex items-end justify-between">
        <h2 className="font-display text-2xl font-bold text-teal-900">Health Articles For You</h2>
        <Link href="/blogs" className="text-sm font-semibold text-teal-500 hover:text-teal-700">
          View All →
        </Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((b) => (
          <Link
            key={b.slug}
            href={`/blogs/${b.slug}`}
            className="folder-card overflow-hidden rounded-card border border-teal-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="h-2" style={{ backgroundColor: b.color }} />
            <div className="p-4">
              <span className="text-xs font-semibold uppercase tracking-wide text-teal-500">
                {b.category}
              </span>
              <h3 className="mt-2 font-display text-sm font-semibold leading-snug text-teal-900 line-clamp-2">
                {b.title}
              </h3>
              <p className="mt-2 text-xs text-teal-900/60">
                {b.author} · {new Date(b.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
