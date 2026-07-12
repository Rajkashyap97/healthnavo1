import Head from "next/head";
import Header from "../components/Header";
import Footer from "../components/Footer";

const PLANS = [
  { name: "HealthNavo Basic", cover: "₹3 Lakh", premium: "₹499/month", tab: "#1D8A82" },
  { name: "HealthNavo Family Shield", cover: "₹10 Lakh", premium: "₹999/month", tab: "#F2994A" },
  { name: "HealthNavo Senior Care", cover: "₹5 Lakh", premium: "₹1,299/month", tab: "#C65D42" },
];

export default function InsurancePage() {
  return (
    <>
      <Head>
        <title>Health Insurance Plans | HealthNavo</title>
        <meta
          name="description"
          content="Compare and choose health insurance plans on HealthNavo, with cashless treatment across our partner hospital network."
        />
      </Head>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-teal-900">Health Insurance, Simplified</h1>
        <p className="mt-2 max-w-2xl text-sm text-teal-900/70">
          Choose a plan that fits your family, with cashless treatment at partner hospitals and
          direct claim support from HealthNavo.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {PLANS.map((p) => (
            <div key={p.name} className="folder-card rounded-card border border-teal-100 bg-white p-6">
              <span className="folder-tab" style={{ backgroundColor: p.tab }} />
              <p className="font-display text-lg font-semibold text-teal-900">{p.name}</p>
              <p className="mt-2 text-sm text-teal-900/60">Cover up to</p>
              <p className="font-mono text-2xl font-bold text-teal-900">{p.cover}</p>
              <p className="mt-3 text-sm text-teal-900/60">Starting at {p.premium}</p>
              <button className="mt-4 w-full rounded-lg bg-teal-700 py-2.5 text-sm font-semibold text-white hover:bg-teal-900">
                Get a Quote
              </button>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-bold text-teal-900">Why insure with HealthNavo?</h2>
            <ul className="mt-4 space-y-2 text-sm text-teal-900/70">
              <li>• Cashless treatment across 2,000+ partner hospitals</li>
              <li>• No-paperwork claims for consultations booked on HealthNavo</li>
              <li>• Cover for pre-existing conditions after the waiting period</li>
              <li>• Free annual health checkup included with Family Shield and above</li>
            </ul>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-teal-900">How claims work</h2>
            <ol className="mt-4 space-y-2 text-sm text-teal-900/70">
              <li>1. Get admitted at any partner hospital and show your HealthNavo ID.</li>
              <li>2. The hospital verifies your policy directly with us — no upfront payment needed.</li>
              <li>3. We settle the bill directly with the hospital as per your policy terms.</li>
            </ol>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
