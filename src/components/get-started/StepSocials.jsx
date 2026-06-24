"use client";
import { useState } from "react";

const platforms = [
  { id: "instagram", name: "Instagram", color: "from-pink-500 to-purple-600", icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z", placeholder: "@yourhandle" },
  { id: "tiktok", name: "TikTok", color: "from-zinc-900 to-zinc-700", icon: "M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005.8 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1.84-.1z", placeholder: "@yourhandle" },
  { id: "youtube", name: "YouTube", color: "from-red-600 to-red-700", icon: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", placeholder: "Channel URL" },
  { id: "twitter", name: "X (Twitter)", color: "from-zinc-800 to-black", icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z", placeholder: "@yourhandle" },
  { id: "facebook", name: "Facebook", color: "from-blue-600 to-blue-700", icon: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z", placeholder: "Profile URL" },
  { id: "linkedin", name: "LinkedIn", color: "from-blue-500 to-blue-600", icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z", placeholder: "Profile URL" },
];

export default function StepSocials({ data, update, onNext, onBack }) {
  const [socials, setSocials] = useState(data.socials || {});
  const [expanded, setExpanded] = useState(null);

  const toggle = (id) => {
    if (socials[id] !== undefined) {
      const copy = { ...socials };
      delete copy[id];
      setSocials(copy);
      setExpanded(null);
    } else {
      setSocials({ ...socials, [id]: { handle: "", followers: "" } });
      setExpanded(id);
    }
  };

  const updateSocial = (id, field, value) => {
    setSocials({ ...socials, [id]: { ...socials[id], [field]: value } });
  };

  const handleContinue = () => {
    update({ socials });
    onNext();
  };

  const connectedCount = Object.keys(socials).length;

  return (
    <div className="w-full max-w-[460px]">
      <div className="bg-white p-6 sm:p-7 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50">
        <div className="text-center mb-5">
          <h1 className="text-2xl font-black">Add your socials</h1>
          <p className="text-gray-400 text-xs mt-1">
            Connect the platforms you use. {connectedCount > 0 && <span className="text-orange-500 font-semibold">{connectedCount} connected</span>}
          </p>
        </div>

        <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
          {platforms.map((p) => {
            const isConnected = socials[p.id] !== undefined;
            const isExpanded = expanded === p.id;

            return (
              <div key={p.id} className={`rounded-xl border transition-all ${isConnected ? "border-orange-200 bg-orange-50/30" : "border-gray-200 bg-white"}`}>
                <button
                  type="button"
                  onClick={() => isConnected ? setExpanded(isExpanded ? null : p.id) : toggle(p.id)}
                  className="w-full flex items-center gap-3 p-3 text-left"
                >
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${p.color} flex items-center justify-center text-white flex-shrink-0`}>
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d={p.icon} /></svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-zinc-900">{p.name}</p>
                    {isConnected && socials[p.id].handle && (
                      <p className="text-[11px] text-orange-600 font-medium">{socials[p.id].handle}</p>
                    )}
                  </div>
                  {isConnected ? (
                    <span className="text-[10px] font-bold text-green-700 bg-green-100 px-2 py-1 rounded-full flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg>
                      Connected
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-zinc-600 border border-zinc-200 px-3 py-1 rounded-full hover:bg-zinc-50">+ Add</span>
                  )}
                </button>

                {isConnected && isExpanded && (
                  <div className="px-3 pb-3 space-y-2 border-t border-orange-100 pt-3">
                    <input
                      autoFocus
                      placeholder={p.placeholder}
                      value={socials[p.id].handle}
                      onChange={(e) => updateSocial(p.id, "handle", e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-100 focus:border-orange-400 outline-none"
                    />
                    <input
                      placeholder="Followers (optional, e.g., 10000)"
                      type="number"
                      value={socials[p.id].followers}
                      onChange={(e) => updateSocial(p.id, "followers", e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-100 focus:border-orange-400 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => toggle(p.id)}
                      className="text-xs text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex gap-2 mt-5">
          <button
            onClick={onBack}
            className="px-5 py-2.5 border border-gray-200 rounded-lg text-sm font-semibold text-zinc-700 hover:bg-gray-50 transition-all"
          >
            ← Back
          </button>
          <button
            onClick={handleContinue}
            className="flex-1 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold py-2.5 rounded-lg text-sm shadow-md shadow-orange-200 hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
          >
            {connectedCount === 0 ? "Skip for now" : "Continue"}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}