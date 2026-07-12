import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import blogs from "../../data/blogs";

export default function BlogsPage() {
  const categories = ["All", ...new Set(blogs.map((b) => b.category))];
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? blogs : blogs.filter((b) => b.category === active);

  return (
    <>
      <Head>
        <title>Health Articles &amp; Blogs | HealthNavo</title>
        <meta
          name="description"
          content="Read trusted, doctor-reviewed articles on diabetes, skin care, pregnancy, heart health and more from HealthNavo."
        />
      </Head>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-teal-900">Health Articles &amp; Blogs</h1>
        <p className="mt-2 max-w-2xl text-sm text-teal-900/70">
          Doctor-reviewed guidance on everyday health, written in plain language.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                active === c ? "bg-teal-700 text-white" : "bg-teal-50 text-teal-700 hover:bg-teal-100"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((b) => (
            <Link
              key={b.slug}
              href={`/blogs/${b.slug}`}
              className="folder-card overflow-hidden rounded-card border border-teal-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="h-2" style={{ backgroundColor: b.color }} />
              <div className="p-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-teal-500">
                  {b.category}
                </span>
                <h2 className="mt-2 font-display text-base font-semibold leading-snug text-teal-900 line-clamp-2">
                  {b.title}
                </h2>
                <p className="mt-2 text-sm text-teal-900/60 line-clamp-3">{b.excerpt}</p>
                <p className="mt-3 text-xs text-teal-900/50">
                  {b.author} · {new Date(b.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
