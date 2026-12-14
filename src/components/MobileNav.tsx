"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["Work", "#work"],
  ["Machine learning", "#ml"],
  ["Certificates", "#certificates"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
] as const;

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="hidden items-center gap-7 text-sm font-medium text-slate-200 sm:flex">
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
          className="absolute right-5 top-[4.5rem] w-72 max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-2xl border border-white/10 bg-[#0d1428] shadow-2xl shadow-black/50 sm:hidden"
        >
          <p className="border-b border-white/10 px-5 py-3 text-[11px] font-bold uppercase tracking-widest text-emerald-300">
            Menu
          </p>
          <div className="p-2">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-semibold text-slate-100 transition hover:bg-white/[0.06] hover:text-emerald-300"
              >
                {label}
                <ArrowUpRight
                  aria-hidden
                  className="h-4 w-4 text-slate-400 transition group-hover:text-emerald-300"
                />
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
