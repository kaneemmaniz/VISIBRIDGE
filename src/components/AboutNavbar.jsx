import Link from "next/link";

export default function AboutNavbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5">
      <h1 className="text-2xl font-bold text-zinc-900">Visi.Bridge</h1>
      <div className="flex gap-8 items-center text-sm text-zinc-800">
        <Link href="/" className="hover:text-black">Home</Link>
        <Link href="/about" className="hover:text-black">About</Link>
        <Link href="/blog" className="hover:text-black">Blog</Link>
        <Link href="/pricing" className="hover:text-black">Pricing</Link>
        <Link href="/contact" className="font-bold border-b-2 border-black pb-0.5 text-black">
          Contact Us→
        </Link>
      </div>
    </nav>
  );
}