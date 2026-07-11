import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import Work from "@/components/sections/Work";
import Posters from "@/components/sections/Posters";
import Playground from "@/components/sections/Playground";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import Terminal from "@/components/sections/Terminal";
import Laboratory from "@/components/sections/Laboratory";


export default function Home() {
  return (
    <main className="bg-[#ECE8E1] text-[#111]">
      <Navbar />
      <Hero />
      <Manifesto />
      <Work />
      <Posters /> 
      <Laboratory />
      <Playground />
      <Contact />
      <Footer />
      <Terminal />
    </main>
  );
}