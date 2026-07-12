import Head from "next/head";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import AskAIBanner from "../components/AskAIBanner";
import ArticlesSection from "../components/ArticlesSection";
import CityDoctors from "../components/CityDoctors";
import SEOContentBlock from "../components/SEOContentBlock";

export default function Home() {
  return (
    <>
      <Head>
        <title>HealthNavo — Doctor Consultations, Medicines &amp; Lab Tests Online</title>
        <meta
          name="description"
          content="HealthNavo lets you consult verified doctors online, order medicines, and book lab tests across India. 24x7 availability, 15-minute consults."
        />
        <meta property="og:title" content="HealthNavo — Your Family's Health, One Tap Away" />
        <meta
          property="og:description"
          content="Book verified doctors, order medicines, and schedule lab tests — all from HealthNavo."
        />
        <meta property="og:type" content="website" />
      </Head>
      <Header />
      <main>
        <Hero />
        <AskAIBanner />
        <ArticlesSection />
        <CityDoctors />
        <SEOContentBlock />
      </main>
      <Footer />
    </>
  );
}
