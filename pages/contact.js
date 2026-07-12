import { useState } from "react";
import Head from "next/head";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <Head>
        <title>Contact Us | HealthNavo</title>
        <meta name="description" content="Get in touch with the HealthNavo support team for help with appointments, orders or general queries." />
      </Head>
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-10 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-teal-900">Contact Us</h1>
        <p className="mt-2 text-sm text-teal-900/70">
          We usually respond within 24 hours. For urgent medical concerns, please consult a doctor
          directly rather than waiting on this form.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-card border border-teal-100 bg-white p-6">
            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-2xl">✓</div>
                <p className="mt-4 font-display text-lg font-semibold text-teal-900">Message sent</p>
                <p className="mt-1 text-sm text-teal-900/60">Our support team will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-teal-900/60">Name</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-lg border border-teal-100 px-3 py-2 text-sm outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-teal-900/60">Email</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-lg border border-teal-100 px-3 py-2 text-sm outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-teal-900/60">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-lg border border-teal-100 px-3 py-2 text-sm outline-none focus:border-teal-500"
                  />
                </div>
                <button type="submit" className="w-full rounded-lg bg-teal-700 py-2.5 text-sm font-semibold text-white hover:bg-teal-900">
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="space-y-6">
            <div className="rounded-card bg-teal-50/60 p-6">
              <p className="font-display text-sm font-semibold text-teal-900">Customer Support</p>
              <p className="mt-1 text-sm text-teal-900/70">1800-123-4567 (Toll-free, 24x7)</p>
              <p className="text-sm text-teal-900/70">support@healthnavo.example</p>
            </div>
            <div className="rounded-card bg-teal-50/60 p-6">
              <p className="font-display text-sm font-semibold text-teal-900">Registered Office</p>
              <p className="mt-1 text-sm text-teal-900/70">
                HealthNavo Technologies Pvt. Ltd.
                <br /> 4th Floor, Tech Park One, Bengaluru, Karnataka 560103
              </p>
            </div>
            <div className="rounded-card bg-teal-50/60 p-6">
              <p className="font-display text-sm font-semibold text-teal-900">For Media &amp; Press</p>
              <p className="mt-1 text-sm text-teal-900/70">press@healthnavo.example</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
