import Header from "@/components/header/Header";
import Footer from "@/components/sections/Footer";
import ContactSplit from "@/components/sections/ContactSplit";
import SectionTitleCard from "@/components/ui/SectionTitleCard";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      <section className="pt-[120px] pb-10 bg-white">
        <SectionTitleCard
          title="Contact Watan Builders"
          subtitle="Discuss commercial procurement routes, design-build delivery, and project timelines with our team."
        />
      </section>

      <ContactSplit />

      <Footer />
    </main>
  );
}
