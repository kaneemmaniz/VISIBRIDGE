import Navbar from "@/components/Navbar";
import ContactHero from "@/components/contact/ContactHero";
import ContactStats from "@/components/contact/ContactStats";
import ContactForm from "@/components/contact/ContactForm";
import HomeCTAFooter from "@/components/HomeCTAFooter";

export default function ContactPage() {
  return (
    <main className="bg-white min-h-screen font-sans">
      <Navbar />
      <ContactHero />
      <ContactStats />
      <ContactForm />
      <HomeCTAFooter />
    </main>
  );
}