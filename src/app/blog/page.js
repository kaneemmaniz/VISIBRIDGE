import Navbar from "@/components/Navbar";
import BlogHero from "@/components/blog/BlogHero";
import BlogCards from "@/components/blog/BlogCards";
import BlogFeatured from "@/components/blog/BlogFeatured";
import BlogArticles from "@/components/blog/BlogArticles";
import HomeCTAFooter from "@/components/HomeCTAFooter";

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen font-sans">
      <Navbar />
      <BlogHero />
      <BlogCards />
      <BlogFeatured />
      <BlogArticles />
      <HomeCTAFooter />
    </main>
  );
}