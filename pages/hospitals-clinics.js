import Head from "next/head";
import Header from "../components/Header";
import Footer from "../components/Footer";
import cities from "../data/cities";

const HOSPITALS = [
  { name: "HealthNavo City Hospital", focus: "Multi-speciality", tab: "#1D8A82" },
  { name: "HealthNavo Cradle (Maternity)", focus: "Maternity & Newborn Care", tab: "#C65D42" },
  { name: "HealthNavo Heart Institute", focus: "Cardiac Care", tab: "#C6404A" },
  { name: "HealthNavo Cancer Centre", focus: "Oncology", tab: "#8E6BC7" },
];

export default function HospitalsPage() {
  return (
    <>
      <Head>
        <title>Hospitals &amp; Clinics | HealthNavo</title>
        <meta name="description" content="Find HealthNavo partner hospitals and clinics across major Indian cities." />
      </Head>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-teal-900">Hospitals &amp; Clinics</h1>
        <p className="mt-2 max-w-2xl text-sm text-teal-900/70">
          Our partner network spans multi-speciality hospitals and neighbourhood clinics across
          {" "}{cities.length}+ cities in India.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {HOSPITALS.map((h) => (
            <div key={h.name} className="folder-card rounded-card border border-teal-100 bg-white p-6">
              <span className="folder-tab" style={{ backgroundColor: h.tab }} />
              <p className="font-display text-lg font-semibold text-teal-900">{h.name}</p>
              <p className="mt-1 text-sm text-teal-900/60">{h.focus}</p>
              <p className="mt-3 text-sm text-teal-900/70">
                Available in {cities.slice(0, 4).map((c) => c.name).join(", ")} and more.
              </p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
