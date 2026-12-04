import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Specialties from "@/components/Specialties";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Experience from "@/components/Experience";
import Booking from "@/components/Booking";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Story />
        <Specialties />
        <Menu />
        <Gallery />
        <Reviews />
        <Experience />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
