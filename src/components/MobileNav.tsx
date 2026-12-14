"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Work", "#work"],
  ["ML", "#ml"],
  ["Certificates", "#certificates"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
] as const;

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="hidden items-center gap-8 text-sm font-medium text-slate-200 sm:flex">
        {links.slice(0, 4).map(([label, href]) => (
          <a key={href} href={href} className="transition hover:text-emerald-300">
            {label}
          </a>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition hover:border-emerald-400/40 hover:bg-white/10 sm:hidden"
      >
        {open ? (
          <X aria-hidden className="h-5 w-5" />
        ) : (
          <Menu aria-hidden className="h-5 w-5" />
        )}
      </button>

      {open && (
        <div
          id="mobile-nav"
          className="absolute inset-x-4 top-[4.5rem] rounded-2xl border border-white/10 bg-[#0d1428] p-3 shadow-2xl shadow-black/50 sm:hidden"
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-base font-semibold text-slate-100 transition hover:bg-white/[0.06] hover:text-emerald-300"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
