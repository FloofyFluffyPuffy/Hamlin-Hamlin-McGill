"use client"

import React from 'react'
import { useRef, useState, useEffect } from 'react';
import { usePathname } from "next/navigation";
import { useContextData } from "@/app/Context/Provider";
const Header = () => {

  const { scrollingDown } = useContextData();
  const pathname = usePathname();
  const practiceAreasMenuRef = useRef<HTMLDetailsElement>(null);
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);
  const mobilePracticeAreasMenuRef = useRef<HTMLDetailsElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    mobileMenuRef.current?.removeAttribute("open");
    mobilePracticeAreasMenuRef.current?.removeAttribute("open");
    setIsMobileMenuOpen(false);
  };
  const isCurrentPage = (href: string) =>
    pathname === href || (href !== "/" && pathname === `${href}/`);

  useEffect(() => {
    if (scrollingDown && !isMobileMenuOpen) {
      practiceAreasMenuRef.current?.removeAttribute("open");
      mobilePracticeAreasMenuRef.current?.removeAttribute("open");
    }
  }, [isMobileMenuOpen, scrollingDown]);

  return (
    <header id="top" className={`sticky top-0 z-50 border-b border-[#001541]/10 bg-[#89ACE7] text-[#001541] transition-transform duration-300 ${scrollingDown && !isMobileMenuOpen ? "-translate-y-full" : "translate-y-0"}`}>
      <div className="mx-auto flex min-h-24 max-w-7xl items-center justify-between gap-8 px-6 py-4 lg:px-10">
        <a href={`${pathname.slice(0, 1)}#top`} aria-label="Personal Injury home" className="shrink-0 text-2xl font-bold tracking-tight text-[#001541]">
          Personal <span className="text-[#FFDF20]">Injury</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          <a className="rounded px-2 py-2 text-sm font-medium tracking-wide text-[#001541] transition-colors hover:bg-[#FFDF20] hover:text-[#001541] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001541]" href={`${pathname.slice(0, 1)}#top`}>
            Home
          </a>
          <details ref={practiceAreasMenuRef} className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-2 rounded px-2 py-2 text-sm font-medium tracking-wide text-[#001541] transition-colors hover:bg-[#FFDF20] hover:text-[#001541] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001541] [&::-webkit-details-marker]:hidden">
              Practice Areas
              <span aria-hidden="true" className="text-lg transition-transform group-open:rotate-180">&#9662;</span>
            </summary>
            <div className="absolute left-1/2 top-full z-20 mt-5 w-72 -translate-x-1/2 border-t-2 border-[#FFDF20] bg-white p-2 text-[#001541] shadow-xl">
              <a className="block px-4 py-3 text-sm transition-colors hover:bg-[#FFDF20]" href="/practice-areas/car-accidents">Car Accidents</a>
              <a className="block px-4 py-3 text-sm transition-colors hover:bg-[#FFDF20]" href="/practice-areas/truck-accidents">Truck Accidents</a>
              <a className="block px-4 py-3 text-sm transition-colors hover:bg-[#FFDF20]" href="/practice-areas/slip-and-fall">Slip and Fall</a>
              <a className="block px-4 py-3 text-sm transition-colors hover:bg-[#FFDF20]" href="/practice-areas/wrongful-death">Wrongful Death</a>
            </div>
          </details>
          <a className="rounded px-2 py-2 text-sm font-medium tracking-wide text-[#001541] transition-colors hover:bg-[#FFDF20] hover:text-[#001541] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001541]" href="/about">
            About
          </a>
          <a className="flex items-center rounded bg-[#FFDF20] px-5 py-3 text-sm font-semibold tracking-wide text-[#001541] shadow-lg shadow-[#FFDF20]/20 transition-colors hover:bg-[#e6c91d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001541]" href="/contact">
            Contact Us
          </a>
        </nav>

        <details
          ref={mobileMenuRef}
          className="static lg:hidden"
          onToggle={(event) => setIsMobileMenuOpen(event.currentTarget.open)}
        >
          <summary
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 cursor-pointer list-none flex-col items-center justify-center gap-[5px] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001541] [&::-webkit-details-marker]:hidden"
          >
            <span aria-hidden="true" className="h-0.5 w-6 rounded bg-[#001541]" />
            <span aria-hidden="true" className="h-0.5 w-6 rounded bg-[#001541]" />
            <span aria-hidden="true" className="h-0.5 w-6 rounded bg-[#001541]" />
          </summary>
          <nav aria-label="Mobile navigation" className="absolute left-0 right-0 top-full z-30 w-full border-t-2 border-[#FFDF20] bg-white p-3 text-[#001541] shadow-xl">
            <a
              aria-current={isCurrentPage("/") ? "page" : undefined}
              className={`block px-4 py-3 text-sm font-medium transition-colors hover:bg-[#FFDF20] ${isCurrentPage("/") ? "bg-[#FFDF20]" : ""}`}
              href={`${pathname.slice(0, 1)}#top`}
              onClick={closeMobileMenu}
            >
              Home
            </a>
            <details ref={mobilePracticeAreasMenuRef} className="group/practice">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium transition-colors hover:bg-[#FFDF20] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#001541] [&::-webkit-details-marker]:hidden">
                Practice Areas
                <span aria-hidden="true" className="text-lg transition-transform group-open/practice:rotate-180">&#9662;</span>
              </summary>
              <div className="border-l-2 border-[#FFDF20] pl-3">
                <a className="block px-4 py-2 text-sm transition-colors hover:bg-[#FFDF20]" href="/practice-areas/car-accidents" onClick={closeMobileMenu}>Car Accidents</a>
                <a className="block px-4 py-2 text-sm transition-colors hover:bg-[#FFDF20]" href="/practice-areas/truck-accidents" onClick={closeMobileMenu}>Truck Accidents</a>
                <a className="block px-4 py-2 text-sm transition-colors hover:bg-[#FFDF20]" href="/practice-areas/slip-and-fall" onClick={closeMobileMenu}>Slip and Fall</a>
                <a className="block px-4 py-2 text-sm transition-colors hover:bg-[#FFDF20]" href="/practice-areas/wrongful-death" onClick={closeMobileMenu}>Wrongful Death</a>
              </div>
            </details>
            <a
              aria-current={isCurrentPage("/about") ? "page" : undefined}
              className={`block px-4 py-3 text-sm font-medium transition-colors hover:bg-[#FFDF20] ${isCurrentPage("/about") ? "bg-[#FFDF20]" : ""}`}
              href="/about"
              onClick={closeMobileMenu}
            >
              About
            </a>
            <a
              aria-current={isCurrentPage("/contact") ? "page" : undefined}
              className="mt-2 block bg-[#FFDF20] px-4 py-3 text-sm font-semibold text-[#001541] shadow-lg shadow-[#FFDF20]/20 transition-colors hover:bg-[#e6c91d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001541]"
              href="/contact"
              onClick={closeMobileMenu}
            >
              Contact Us
            </a>
          </nav>
        </details>
      </div>
    </header>
  )
}

export default Header