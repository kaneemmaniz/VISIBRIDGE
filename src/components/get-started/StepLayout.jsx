import Link from "next/link";

export default function StepLayout({ children, currentStep }) {
  return (
    <div className="h-screen w-full flex flex-col bg-white overflow-hidden font-sans text-zinc-900">
      {/* Hero banner (smaller on later steps) */}
      <div className={`relative w-full flex-shrink-0 transition-all duration-500 ${currentStep === 4 ? "h-0" : "h-32 sm:h-40"}`}>
        <img 
          src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&w=1920&h=600&fit=crop" 
          className="w-full h-full object-cover"
          alt="Hero"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/10" />
      </div>

      {/* Navbar */}
      <div className="flex justify-between items-center px-6 py-3 flex-shrink-0 border-b border-zinc-100">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 4 C10 2, 2 10, 4 20 C6 30, 16 36, 26 32 C36 28, 38 18, 32 10" stroke="#F5A623" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              <path d="M20 36 C30 38, 38 30, 36 20 C34 10, 24 4, 14 8 C4 12, 2 22, 8 30" stroke="#F5A623" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.5"/>
            </svg>
          </div>
          <span className="text-xl font-bold italic tracking-tight">inflan</span>
        </Link>
        <p className="text-xs sm:text-sm text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="text-orange-500 font-semibold hover:underline">Sign In</Link>
        </p>
      </div>

      {children}
    </div>
  );
}