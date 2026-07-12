import { useMemo, useState, useEffect } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import DoctorCard from "../../components/DoctorCard";
import cities, { getCityBySlug } from "../../data/cities";
import specialties from "../../data/specialties";
import { getDoctors } from "../../data/doctors";

export async function getStaticPaths() {
  return {
    paths: cities.map((c) => ({ params: { slug: c.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const city = getCityBySlug(params.slug);
  if (!city) return { notFound: true };
  return { props: { city } };
}

const PAGE_SIZE = 6;

export default function CityDoctorsPage({ city }) {
  const router = useRouter();
  const initialSpecialty = typeof router.query.specialty === "string" ? router.query.specialty : "general-physician";
  const initialPage = Number(router.query.page) > 0 ? Number(router.query.page) : 1;

  const [specialtySlug, setSpecialtySlug] = useState(initialSpecialty);
  const [page, setPage] = useState(initialPage);

  useEffect(() => {
    if (typeof router.query.specialty === "string") setSpecialtySlug(router.query.specialty);
    if (router.query.page) setPage(Number(router.query.page) || 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.query.specialty, router.query.page]);

  function updateQuery(next) {
    router.push(
      { pathname: `/doctors/${city.slug}`, query: { specialty: next.specialty ?? specialtySlug, page: next.page ?? page } },
      undefined,
      { shallow: true }
    );
  }

  const { doctors, totalPages } = useMemo(
    () => getDoctors({ specialtySlug, citySlug: city.slug, page, pageSize: PAGE_SIZE, total: 30 }),
    [specialtySlug, city.slug, page]
  );

  const activeSpecialty = specialties.find((s) => s.slug === specialtySlug);

  return (
    <>
      <Head>
        <title>{activeSpecialty?.short} Doctors in {city.name} | HealthNavo</title>
        <meta
          name="description"
          content={`Find and book verified ${activeSpecialty?.short.toLowerCase()} doctors in ${city.name} for online or in-person consultation on HealthNavo.`}
        />
      </Head>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <h1 className="font-display text-2xl font-bold text-teal-900 sm:text-3xl">
          {activeSpecialty?.short} Doctors in {city.name}
        </h1>
        <p className="mt-2 text-sm text-teal-900/70">
          Verified doctors available for video and in-clinic consultation in {city.name}.
        </p>

        <div className="mt-6 grid gap-8 lg:grid-cols-[240px_1fr]">
          <aside>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-teal-900/60">
              Speciality
            </label>
            <select
              value={specialtySlug}
              onChange={(e) => {
                setSpecialtySlug(e.target.value);
                setPage(1);
                updateQuery({ specialty: e.target.value, page: 1 });
              }}
              className="w-full rounded-lg border border-teal-100 px-3 py-2 text-sm outline-none focus:border-teal-500"
            >
              {specialties.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </select>

            <div className="mt-6 rounded-card bg-teal-50/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-teal-900/60">Other cities</p>
              <ul className="mt-2 space-y-1 text-sm text-teal-700">
                {cities
                  .filter((c) => c.slug !== city.slug)
                  .slice(0, 6)
                  .map((c) => (
                    <li key={c.slug}>
                      <a href={`/doctors/${c.slug}?specialty=${specialtySlug}`}>{c.name}</a>
                    </li>
                  ))}
              </ul>
            </div>
          </aside>

          <div>
            {doctors.map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}

            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                disabled={page <= 1}
                onClick={() => {
                  const p = page - 1;
                  setPage(p);
                  updateQuery({ page: p });
                }}
                className="rounded-lg border border-teal-100 px-3 py-1.5 text-sm text-teal-900 disabled:opacity-40"
              >
                Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    setPage(p);
                    updateQuery({ page: p });
                  }}
                  className={`rounded-lg px-3 py-1.5 text-sm ${
                    p === page ? "bg-teal-700 text-white" : "border border-teal-100 text-teal-900"
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                disabled={page >= totalPages}
                onClick={() => {
                  const p = page + 1;
                  setPage(p);
                  updateQuery({ page: p });
                }}
                className="rounded-lg border border-teal-100 px-3 py-1.5 text-sm text-teal-900 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
