import Navbar from "@/components/Navbar";
import HomeHero from "@/components/HomeHero";
import HomeDarkFeatures from "@/components/HomeDarkFeatures";
import HomePassion from "@/components/HomePassion";
import HomeStates from "@/components/HomeStates";
import HomesLogo from "@/components/HomesLogo";
import HomeCollaborate from "@/components/HomeCollaborate";
import HomeBlog from "@/components/HomeBlog";
import HomeTestimonial from "@/components/HomeTestimonial";
import HomeCTAFoo from "@/components/HomeCTAFooter";

export default function Page() {
  return (
    <main className="bg-white min-h-screen font-sans">
      <Navbar />
      <HomeHero />
      <HomeDarkFeatures />
      <HomePassion />
      <HomeStates />
      <HomesLogo />
      <HomeCollaborate />
      <HomeBlog />
      <HomeTestimonial />
      <HomeCTAFoo />
    </main>
  );
}