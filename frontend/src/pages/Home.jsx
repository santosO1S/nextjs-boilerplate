import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import HairLength from "../components/HairLength";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

export default function Home() {
  useEffect(() => {
    document.title = "Viviane Almeida — Studio de Beleza";
  }, []);

  return (
    <div className="bg-[#F8F6F4] text-[#2A2725] min-h-screen" data-testid="home-page">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <HairLength />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
