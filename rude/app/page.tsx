import Hero from "@/components/Hero";
import About from "@/components/About";
import Specialties from "@/components/Specialties";
import MenuSection from "@/components/MenuSection";
import Gallery from "@/components/Gallery";
import Reservation from "@/components/Reservation";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Specialties />
      <MenuSection />
      <Gallery />
      <Reservation />
      <Contact />
    </>
  );
}
