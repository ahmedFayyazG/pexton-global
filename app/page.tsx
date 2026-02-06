import Header from "@/components/header/Header";
import Hero from "@/components/sections/Hero";
import FeatureStrip from "@/components/sections/FeatureStrip";
import ServicesMosaic from "@/components/sections/ServicesMosaic";
import ContactSplit from "@/components/sections/ContactSplit";
import ProjectsMosaic from "@/components/sections/ProjectsMosaic";
import AboutSplit from "@/components/sections/AboutSplit";
import Testimonials from "@/components/sections/Testimonials";
import RecentVideos from "@/components/sections/RecentVideos";
import QuoteCta from "@/components/sections/QuoteCta";
import Footer from "@/components/sections/Footer";

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />
      <Hero />
      <FeatureStrip />
      <section id="services">
        <ServicesMosaic />
      </section>
      <section id="contact">
        <ContactSplit />
      </section>
      <section id="projects">
        <ProjectsMosaic />
      </section>
      <section id="about">
        <AboutSplit />
      </section>
      <Testimonials />
      <RecentVideos />
      <QuoteCta />
      <Footer />
    </main>
  );
}
