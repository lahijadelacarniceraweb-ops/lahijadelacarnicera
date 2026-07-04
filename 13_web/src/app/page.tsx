import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/hero/Hero";
import Burgers from "@/components/burgers/Burgers";
import Experience from "@/components/experience/Experience";
import Location from "@/components/location/Location";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <main className="bg-[#0A0A0A] text-white overflow-x-hidden">
      <Navbar />

      <Hero />

      <Burgers />

      <Experience />

      <Location />

      <Footer />
    </main>
  );
}