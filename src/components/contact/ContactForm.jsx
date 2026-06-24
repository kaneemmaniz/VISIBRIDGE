"use client";
import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!form.email) e.email = "Required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Invalid email";
    if (!form.message.trim()) e.message = "Please write a message";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSuccess(true);
    setForm({ firstName: "", lastName: "", email: "", phone: "", message: "" });
    setTimeout(() => setSuccess(false), 4000);
  };

  return (
    <section className="py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Form */}
          <div>
            <div className="inline-flex items-center gap-2 bg-zinc-100 text-zinc-700 px-3 py-1 rounded-full text-xs font-semibold mb-4">
              Contact Form
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-900 leading-tight mb-4">
              Let's level up your{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                brand
              </span>
            </h2>
            <p className="text-zinc-500 text-base mb-8">
              You can reach us anytime at{" "}
              <a href="mailto:hellosansbrothers@gmail.com" className="text-blue-600 font-semibold hover:underline">
                hellosansbrothers@gmail.com
              </a>
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5 block">
                    First name <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="firstName"
                    value={form.firstName}
                    onChange={handle}
                    placeholder="John"
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all ${
                      errors.firstName
                        ? "border-red-400 focus:ring-4 focus:ring-red-100"
                        : "border-zinc-200 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                    }`}
                  />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5 block">
                    Last name <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="lastName"
                    value={form.lastName}
                    onChange={handle}
                    placeholder="Doe"
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all ${
                      errors.lastName
                        ? "border-red-400 focus:ring-4 focus:ring-red-100"
                        : "border-zinc-200 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                    }`}
                  />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5 block">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handle}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all ${
                    errors.email
                      ? "border-red-400 focus:ring-4 focus:ring-red-100"
                      : "border-zinc-200 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                  }`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5 block">
                  Phone <span className="text-zinc-400 normal-case font-medium">(optional)</span>
                </label>
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handle}
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 text-sm outline-none transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5 block">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handle}
                  placeholder="Tell us how we can help..."
                  rows={5}
                  className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all resize-none ${
                    errors.message
                      ? "border-red-400 focus:ring-4 focus:ring-red-100"
                      : "border-zinc-200 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                  }`}
                />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={loading || success}
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-70 text-white px-8 py-3.5 rounded-full font-semibold text-sm transition-all shadow-lg shadow-blue-200 hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" /></svg>
                    Sending...
                  </>
                ) : success ? (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    Message sent!
                  </>
                ) : (
                  <>
                    Send Message
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </>
                )}
              </button>

              {success && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  <div>
                    <p className="font-semibold text-green-900 text-sm">Thanks for reaching out!</p>
                    <p className="text-green-700 text-xs">We'll get back to you within 24 hours.</p>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right: Image card */}
          <div className="lg:sticky lg:top-24">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&w=800&h=900&fit=crop"
                alt="Our team"
                className="w-full h-[500px] md:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-zinc-900/20 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs font-bold text-green-700 uppercase tracking-wide">Active now</span>
                  </div>
                  <h4 className="text-lg font-black text-zinc-900 mb-2">Join Our Success Story</h4>
                  <p className="text-sm text-zinc-600 mb-4">Connect with 890+ brands and influencers worldwide.</p>

                  {/* Avatars */}
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {[
                        "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&w=80&h=80&fit=crop",
                        "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&w=80&h=80&fit=crop",
                        "https://images.pexels.com/photos/3768114/pexels-photo-3768114.jpeg?auto=compress&w=80&h=80&fit=crop",
                      ].map((src, i) => (
                        <div key={i} className="w-8 h-8 rounded-full overflow-hidden border-2 border-white">
                          <img src={src} alt="" className="w-full h-full object-cover" />
                        </div>
                      ))}
                      <div className="w-8 h-8 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
                        +90
                      </div>
                    </div>
                    <p className="text-xs text-zinc-500">Joined this week</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}