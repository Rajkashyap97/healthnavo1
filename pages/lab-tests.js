import { useState } from "react";
import Head from "next/head";
import Header from "../components/Header";
import Footer from "../components/Footer";
import cities from "../data/cities";

const TESTS = [
  { name: "Full Body Checkup", tests: 72, price: 1299, mrp: 2499, color: "#1D8A82" },
  { name: "Diabetes Screening Panel", tests: 6, price: 499, mrp: 899, color: "#B98900" },
  { name: "Thyroid Profile (T3, T4, TSH)", tests: 3, price: 399, mrp: 650, color: "#3E6FBF" },
  { name: "Complete Blood Count (CBC)", tests: 1, price: 199, mrp: 350, color: "#C6404A" },
  { name: "Liver Function Test", tests: 12, price: 599, mrp: 999, color: "#7A8B3F" },
  { name: "Vitamin D + B12 Combo", tests: 2, price: 899, mrp: 1499, color: "#F2994A" },
];

const MEDICINES = [
  { name: "Paracetamol 500mg (Strip of 10)", price: 22 },
  { name: "Cetirizine 10mg (Strip of 10)", price: 18 },
  { name: "ORS Sachets (Pack of 5)", price: 45 },
  { name: "Multivitamin Tablets (30s)", price: 210 },
];

export default function LabTestsPage() {
  const [city, setCity] = useState("delhi");
  const [cart, setCart] = useState([]);

  function addToCart(name) {
    setCart((prev) => [...prev, name]);
  }

  return (
    <>
      <Head>
        <title>Book Lab Tests &amp; Order Medicines Online | HealthNavo</title>
        <meta
          name="description"
          content="Book lab tests with home sample collection and order medicines online with HealthNavo, delivered across major Indian cities."
        />
      </Head>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-3xl font-bold text-teal-900">Lab Tests &amp; Medicines</h1>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="rounded-full border border-teal-100 px-4 py-2 text-sm outline-none focus:border-teal-500"
          >
            {cities.map((c) => (
              <option key={c.slug} value={c.slug}>
                Delivering to {c.name}
              </option>
            ))}
          </select>
        </div>

        <section className="mt-8">
          <h2 className="font-display text-xl font-bold text-teal-900">Popular Lab Test Packages</h2>
          <p className="mt-1 text-sm text-teal-900/60">Free home sample collection in {cities.find((c) => c.slug === city)?.name}.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TESTS.map((t) => (
              <div key={t.name} className="folder-card rounded-card border border-teal-100 bg-white p-5">
                <span className="folder-tab" style={{ backgroundColor: t.color }} />
                <p className="font-display text-sm font-semibold text-teal-900">{t.name}</p>
                <p className="mt-1 text-xs text-teal-900/50">{t.tests} parameter{t.tests > 1 ? "s" : ""} included</p>
                <div className="mt-3 flex items-center gap-2 font-mono">
                  <span className="text-lg font-semibold text-teal-900">₹{t.price}</span>
                  <span className="text-sm text-teal-900/40 line-through">₹{t.mrp}</span>
                </div>
                <button
                  onClick={() => addToCart(t.name)}
                  className="mt-3 w-full rounded-lg bg-teal-700 py-2 text-sm font-semibold text-white hover:bg-teal-900"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-teal-900">Order Medicines</h2>
          <p className="mt-1 text-sm text-teal-900/60">Upload a prescription or add common OTC medicines below.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MEDICINES.map((m) => (
              <div key={m.name} className="rounded-card border border-teal-100 bg-white p-4">
                <p className="text-sm font-semibold text-teal-900">{m.name}</p>
                <p className="mt-2 font-mono text-sm text-teal-900">₹{m.price}</p>
                <button
                  onClick={() => addToCart(m.name)}
                  className="mt-3 w-full rounded-lg bg-marigold-500 py-2 text-sm font-semibold text-white hover:bg-marigold-700"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
          <button className="mt-4 rounded-full border border-teal-500 px-5 py-2 text-sm font-semibold text-teal-700 hover:bg-teal-500 hover:text-white">
            Upload Prescription
          </button>
        </section>

        {cart.length > 0 && (
          <div className="fixed bottom-4 left-1/2 z-30 w-[92%] max-w-md -translate-x-1/2 rounded-card bg-teal-900 px-5 py-3 text-sm text-white shadow-xl">
            {cart.length} item{cart.length > 1 ? "s" : ""} in cart — checkout is a demo on this preview.
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
