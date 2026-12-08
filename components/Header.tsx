"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company, mainNav } from "@/lib/site";
import { img, photos } from "@/lib/img";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-navy-950 text-[13px] text-white/80 md:block">
        <div className="container-x flex h-9 items-center justify-between">
          <span>{company.hoursSales} · {company.street}, {company.city}</span>
          <div className="flex items-center gap-5">
            <a href={`mailto:${company.email}`} className="hover:text-white">{company.email}</a>
            <a href={company.phoneHref} className="font-semibold text-white hover:text-accent-500">Zdarma {company.phone}</a>
          </div>
        </div>
      </div>
      <div className="border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="container-x flex h-[72px] items-center justify-between gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Hykro – úvodní stránka">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(photos.logo)} alt="Hykro – Život je cesta" width={56} height={56} className="h-14 w-14" />
            <span className="hidden text-lg font-extrabold leading-none tracking-tight text-navy-900 sm:block">
              HYKRO<span className="block text-[11px] font-semibold tracking-wide text-slate-500">karavany a obytné vozy</span>
            </span>
          </Link>

          <nav aria-label="Hlavní navigace" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className={`rounded-full px-3 py-2 text-[15px] font-semibold transition hover:bg-sand-100 ${pathname?.startsWith(item.href) ? "text-brand-600" : "text-navy-900"}`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <ul className="w-64 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl shadow-navy-900/10">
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
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 lg:hidden"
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
        <div id="mobile-nav" className="max-h-[calc(100vh-72px)] overflow-y-auto border-b border-slate-200 bg-white lg:hidden">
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
  );
}
