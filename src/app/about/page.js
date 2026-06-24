import Navbar from "@/components/Navbar";
import AboutHero from "@/components/AboutHero";
import AboutStory from "@/components/AboutStory";
import AboutIdeas from "@/components/AboutIdeas";
import AboutTeam from "@/components/AboutTeam";
import AboutJoinTeam from "@/components/AboutJoinTeam";
import AboutCTA from "@/components/AboutCTA";

export default function AboutPage() {
  return (
    <main className="bg-white min-h-screen font-sans">
      <Navbar />
      <AboutHero />
      <AboutStory />
      <AboutIdeas />
      <AboutTeam />
      <AboutJoinTeam />
      <AboutCTA />
    </main>
  );
}