import Head from "next/head";
import Header from "../components/Header";
import Footer from "../components/Footer";

const PERKS = [
  { title: "Free doctor consults", desc: "Up to 4 free consultations across specialities every year." },
  { title: "Discounted lab tests", desc: "Flat 25% off on all diagnostic tests and health packages." },
  { title: "Medicine cashback", desc: "5% cashback on every medicine order, credited as HealthNavo wallet balance." },
  { title: "Priority booking", desc: "Skip the queue with priority slots for top-rated doctors." },
];

export default function CircleMembershipPage() {
  return (
    <>
      <Head>
        <title>HealthNavo Circle Membership</title>
        <meta name="description" content="Join HealthNavo Circle for free consultations, discounted lab tests and cashback on medicines." />
      </Head>
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-10 lg:px-8">
        <div className="folder-card rounded-card bg-teal-900 p-8 text-white">
          <span className="folder-tab" style={{ backgroundColor: "#F2994A" }} />
          <h1 className="font-display text-3xl font-bold">HealthNavo Circle</h1>
          <p className="mt-2 max-w-xl text-sm text-teal-50/80">
            One membership for your whole family's healthcare — consultations, lab tests and
            medicines, all at a lower cost.
          </p>
          <p className="mt-4 font-mono text-2xl font-bold">₹499/year</p>
          <button className="mt-4 rounded-full bg-marigold-500 px-6 py-3 text-sm font-semibold hover:bg-marigold-700">
            Join HealthNavo Circle
          </button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {PERKS.map((p) => (
            <div key={p.title} className="rounded-card border border-teal-100 bg-white p-5">
              <p className="font-display text-sm font-semibold text-teal-900">{p.title}</p>
              <p className="mt-1 text-sm text-teal-900/70">{p.desc}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
