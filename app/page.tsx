import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Schedule from "@/components/Schedule";
import NewToYoga from "@/components/NewToYoga";
import Pricing from "@/components/Pricing";
import Teachers from "@/components/Teachers";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Schedule />
        <NewToYoga />
        <Pricing />
        <Teachers />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
