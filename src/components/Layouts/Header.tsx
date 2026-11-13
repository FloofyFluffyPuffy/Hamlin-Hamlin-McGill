"use client"

import React from 'react'
import { useRef, useState, useEffect } from 'react';
import { usePathname } from "next/navigation";
import { useContextData } from "@/app/Context/Provider";
const Header = () => {

  const { scrollingDown } = useContextData();
  const pathname = usePathname();
  const practiceAreasMenuRef = useRef<HTMLDetailsElement>(null);
  const aboutMenuRef = useRef<HTMLDetailsElement>(null);
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);
  const mobilePracticeAreasMenuRef = useRef<HTMLDetailsElement>(null);
  const mobileAboutMenuRef = useRef<HTMLDetailsElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    mobileMenuRef.current?.removeAttribute("open");
    mobilePracticeAreasMenuRef.current?.removeAttribute("open");
    mobileAboutMenuRef.current?.removeAttribute("open");
    setIsMobileMenuOpen(false);
  };
  const closeOtherDropdowns = (openMenu: HTMLDetailsElement, ...otherMenus: (HTMLDetailsElement | null)[]) => {
    if (!openMenu.open) return;
    otherMenus.forEach((menu) => menu?.removeAttribute("open"));
  };
  const isCurrentPage = (href: string) =>
    pathname === href || (href !== "/" && pathname === `${href}/`);

  useEffect(() => {
    if (scrollingDown && !isMobileMenuOpen) {
      practiceAreasMenuRef.current?.removeAttribute("open");
      aboutMenuRef.current?.removeAttribute("open");
      mobilePracticeAreasMenuRef.current?.removeAttribute("open");
      mobileAboutMenuRef.current?.removeAttribute("open");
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
          <details
            ref={practiceAreasMenuRef}
            className="group relative"
            onToggle={(event) => closeOtherDropdowns(event.currentTarget, aboutMenuRef.current, mobilePracticeAreasMenuRef.current, mobileAboutMenuRef.current)}
          >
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
          <details
            ref={aboutMenuRef}
            className="group relative"
            onToggle={(event) => closeOtherDropdowns(event.currentTarget, practiceAreasMenuRef.current, mobilePracticeAreasMenuRef.current, mobileAboutMenuRef.current)}
          >
            <summary className="flex cursor-pointer list-none items-center gap-2 rounded px-2 py-2 text-sm font-medium tracking-wide text-[#001541] transition-colors hover:bg-[#FFDF20] hover:text-[#001541] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001541] [&::-webkit-details-marker]:hidden">
              About
              <span aria-hidden="true" className="text-lg transition-transform group-open:rotate-180">&#9662;</span>
            </summary>
            <div className="absolute left-1/2 top-full z-20 mt-5 w-52 -translate-x-1/2 border-t-2 border-[#FFDF20] bg-white p-2 text-[#001541] shadow-xl">
              <a className="block px-4 py-3 text-sm transition-colors hover:bg-[#FFDF20]" href="/about">Our Firm</a>
              <a className="block px-4 py-3 text-sm transition-colors hover:bg-[#FFDF20]" href="/about">Our Team</a>
            </div>
          </details>
          <a className="rounded px-2 py-2 text-sm font-medium tracking-wide text-[#001541] transition-colors hover:bg-[#FFDF20] hover:text-[#001541] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001541]" href="/contact">
            Contact Us
          </a>
          <a className="flex items-center rounded bg-[#FFDF20] px-5 py-3 text-sm font-semibold tracking-wide text-[#001541] shadow-lg shadow-[#FFDF20]/20 transition-colors hover:bg-[#e6c91d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001541]" href="tel:+15055034455">
            <svg aria-hidden="true" className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.79a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.34 1.83.58 2.79.7A2 2 0 0 1 22 16.92z" />
            </svg>
            505-503-4455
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
            <details
              ref={mobilePracticeAreasMenuRef}
              className="group/practice"
              onToggle={(event) => closeOtherDropdowns(event.currentTarget, practiceAreasMenuRef.current, aboutMenuRef.current, mobileAboutMenuRef.current)}
            >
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
            <details
              ref={mobileAboutMenuRef}
              className="group/about"
              onToggle={(event) => closeOtherDropdowns(event.currentTarget, practiceAreasMenuRef.current, aboutMenuRef.current, mobilePracticeAreasMenuRef.current)}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium transition-colors hover:bg-[#FFDF20] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#001541] [&::-webkit-details-marker]:hidden">
                About
                <span aria-hidden="true" className="text-lg transition-transform group-open/about:rotate-180">&#9662;</span>
              </summary>
              <div className="border-l-2 border-[#FFDF20] pl-3">
                <a
                  aria-current={isCurrentPage("/about") ? "page" : undefined}
                  className={`block px-4 py-2 text-sm transition-colors hover:bg-[#FFDF20] ${isCurrentPage("/about") ? "bg-[#FFDF20]" : ""}`}
                  href="/about"
                  onClick={closeMobileMenu}
                >
                  Our Team
                </a>
              </div>
            </details>
            <a
              aria-current={isCurrentPage("/contact") ? "page" : undefined}
              className={`block px-4 py-3 text-sm font-medium transition-colors hover:bg-[#FFDF20] ${isCurrentPage("/contact") ? "bg-[#FFDF20]" : ""}`}
              href="/contact"
              onClick={closeMobileMenu}
            >
              Contact Us
            </a>
            <a
              className="mt-2 block bg-[#FFDF20] px-4 py-3 text-sm font-semibold text-[#001541] shadow-lg shadow-[#FFDF20]/20 transition-colors hover:bg-[#e6c91d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001541]"
              href="tel:+15055034455"
              onClick={closeMobileMenu}
            >
              <svg aria-hidden="true" className="mr-2 inline-block h-4 w-4 align-[-2px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.79a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.34 1.83.58 2.79.7A2 2 0 0 1 22 16.92z" />
              </svg>
              505-503-4455
            </a>
          </nav>
        </details>
      </div>
    </header>
  )
}

export default Header