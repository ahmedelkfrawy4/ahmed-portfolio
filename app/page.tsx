import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import LogoStrip from "@/components/LogoStrip";
import FeaturedWork from "@/components/FeaturedWork";
import Projects from "@/components/Projects";
import HowIWork from "@/components/HowIWork";
import Testimonials from "@/components/Testimonials";
import Process from "@/components/Process";
import AboutPreview from "@/components/AboutPreview";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <LogoStrip />
        <FeaturedWork />
        <Projects />
        <HowIWork />
        <Testimonials />
        <Process />
        <AboutPreview />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
