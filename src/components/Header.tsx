"use client";
import { useState } from "react";
import { PhoneIcon, Menu, X } from "./Icons";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Family Law", href: "#practice" },
  { label: "Estate Planning", href: "#practice" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Resources", href: "#resources" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top accent bar */}
      <div className="bg-gold h-1.5 w-full" />

      <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/80 border-b border-gold/20">
        <div className="max-w-page mx-auto px-5 sm:px-8 h-[72px] lg:h-[88px] flex items-center justify-between gap-6">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 shrink-0" aria-label="Ellis Family Law home">
            <span className="font-serif text-2xl lg:text-[28px] tracking-tight text-ink leading-none">
              Ellis<span className="text-gold">.</span>
            </span>
            <span className="hidden sm:block font-display uppercase tracking-wide2 text-[10px] text-ink/60 leading-tight border-l border-gold/40 pl-3">
              Family<br/>Law
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} className="font-display uppercase tracking-wide2 text-[12px] text-ink/80 hover:text-gold transition-colors">
                {n.label}
              </a>
            ))}
          </nav>

          {/* Desktop right cluster */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <a href="tel:9196269148" className="group flex items-center gap-2 text-ink hover:text-gold transition-colors">
              <PhoneIcon className="w-4 h-4 stroke-current text-gold" />
              <span className="font-display uppercase tracking-wide2 text-[11px] text-ink/60">Call</span>
              <span className="font-display tracking-wide2 text-[14px]">919-626-9148</span>
            </a>
            <a href="#contact" className="btn-primary !px-5 !py-3 !text-[11px]">
              Schedule a Consultation
            </a>
          </div>

          {/* Mobile right cluster */}
          <div className="flex lg:hidden items-center gap-3">
            <a href="tel:9196269148" aria-label="Call us" className="text-gold">
              <PhoneIcon className="w-5 h-5 stroke-current" />
            </a>
            <button aria-label="Open menu" onClick={() => setOpen(true)} className="text-ink">
              <Menu className="w-6 h-6 stroke-current" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-[60] bg-ink/95 text-cream lg:hidden flex flex-col">
          <div className="flex items-center justify-between px-5 h-[72px] border-b border-gold/30">
            <span className="font-serif text-2xl">Ellis<span className="text-gold">.</span></span>
            <button aria-label="Close menu" onClick={() => setOpen(false)}>
              <X className="w-6 h-6 stroke-current" />
            </button>
          </div>
          <nav className="flex flex-col px-5 py-8 gap-6">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} onClick={() => setOpen(false)} className="font-display uppercase tracking-wide2 text-sm border-b border-gold/20 pb-4">
                {n.label}
              </a>
            ))}
            <a href="tel:9196269148" className="flex items-center gap-3 text-gold mt-4">
              <PhoneIcon className="w-5 h-5 stroke-current" />
              <span className="font-display tracking-wide2 text-base">919-626-9148</span>
            </a>
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-4 self-start">
              Schedule a Consultation
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
