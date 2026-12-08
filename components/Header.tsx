"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company, mainNav } from "@/lib/site";
import { img, photos } from "@/lib/img";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const solid = !isHome || scrolled || open;

  return (
    <>
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`hidden overflow-hidden bg-navy-950 text-[13px] text-white/75 transition-all duration-500 md:block ${scrolled ? "max-h-0" : "max-h-9"}`}>
        <div className="container-x flex h-9 items-center justify-between">
          <span>{company.hoursSales} · {company.street}, {company.city}</span>
          <div className="flex items-center gap-5">
            <a href={`mailto:${company.email}`} className="hover:text-white">{company.email}</a>
            <a href={company.phoneHref} className="font-semibold text-white hover:text-accent-500">Zdarma {company.phone}</a>
          </div>
        </div>
      </div>
      <div className={`transition-colors duration-500 ${solid ? "border-b border-navy-900/5 bg-sand-50/90 shadow-[0_8px_30px_-12px_rgba(6,20,31,0.15)] backdrop-blur-xl" : "bg-gradient-to-b from-navy-950/60 to-transparent"}`}>
        <div className="container-x flex h-[72px] items-center justify-between gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Hykro – úvodní stránka">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(photos.logo)} alt="Hykro – Život je cesta" width={56} height={56} className="h-14 w-14" />
            <span className={`hidden font-display text-2xl font-semibold leading-none tracking-tight transition-colors sm:block ${solid ? "text-navy-900" : "text-white"}`}>
              Hykro<span className={`mt-1 block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] ${solid ? "text-slate-500" : "text-white/70"}`}>Život je cesta</span>
            </span>
          </Link>

          <nav aria-label="Hlavní navigace" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className={`rounded-full px-3 py-2 text-[15px] font-semibold transition ${solid ? "hover:bg-sand-100" : "hover:bg-white/10"} ${pathname?.startsWith(item.href) ? (solid ? "text-sunset-500" : "text-accent-500") : solid ? "text-navy-900" : "text-white"}`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <ul className="w-64 rounded-2xl border border-navy-900/5 bg-white/95 p-2 shadow-2xl backdrop-blur-xl shadow-navy-900/10">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="block rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-sand-50 hover:text-navy-900">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/kontakt/#formular" className="btn-primary hidden py-2.5! sm:inline-flex">Domluvit prohlídku</Link>
            <button
              type="button"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${solid ? "border-slate-200 text-navy-900" : "border-white/40 text-white"}`}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Zavřít menu" : "Otevřít menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="max-h-[calc(100vh-72px)] overflow-y-auto border-b border-slate-200 bg-sand-50 lg:hidden">
          <nav aria-label="Mobilní navigace" className="container-x py-4">
            <ul className="space-y-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block rounded-xl px-3 py-3 text-base font-bold text-navy-900 hover:bg-sand-50">{item.label}</Link>
                  {item.children && (
                    <ul className="mb-2 ml-3 border-l border-slate-200 pl-3">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block px-3 py-2 text-[15px] text-slate-600">{c.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <a href={company.phoneHref} className="btn-primary mt-4 w-full">Zavolejte zdarma {company.phone}</a>
          </nav>
        </div>
      )}
    </header>
    {!isHome && <div aria-hidden className="h-[72px] md:h-[108px]" />}
    </>
  );
}
