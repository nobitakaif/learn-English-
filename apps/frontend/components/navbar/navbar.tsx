"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { CiMenuBurger } from "react-icons/ci";
import { animate, useMotionValueEvent, useScroll } from "motion/react";
import { AuthButton } from "./authButton";
import { Logo } from "./logo";
import { Sidebar } from "./sidebar";
import { navItems } from "./nav-items";

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0,
      }
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const ids = navItems.map((i) => i.id);

export function Navbar() {
  const [isOpenSidebar, setIsOpenSidebar] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(ids);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 20));

  const closeSidebar = useCallback(() => setIsOpenSidebar(false), []);

  return (
    <header className="sticky top-0 z-50 w-full px-5 pt-5">
      <div
        className={`flex h-14 w-full items-center gap-2 transition-all duration-300 ${
          // on mobile the whole row gets the frosted background
          scrolled
            ? "max-sm:rounded-full max-sm:bg-background/80 max-sm:px-4 max-sm:shadow-lg max-sm:backdrop-blur-md"
            : ""
        }`}
      >
        {/* on desktop only the logo gets its own frosted pill */}
        <div
          className={`rounded-full transition-all duration-300 ${
            scrolled ? "sm:bg-background/80 sm:px-4 sm:shadow-lg sm:backdrop-blur-md" : ""
          }`}
        >
          <Logo />
        </div>

        {/* desktop view */}
        <div
          className={`hidden h-14 flex-1 justify-between gap-2 rounded-full bg-background sm:flex ${
            scrolled ? "shadow-xl" : "shadow-lg"
          }`}
        >
          <div className="flex flex-7 items-center justify-evenly gap-4">
            {navItems.map((el) => {
              const active = activeId === el.id;
              return (
                <Link
                  key={el.id}
                  href={`#${el.id}`}
                  aria-current={active ? "true" : undefined}
                  className={`rounded-full px-7 py-2 text-lg font-semibold transition-colors ${
                    active ? "bg-secondary" : "hover:bg-secondary/60"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(el.id);
                  }}
                >
                  {el.name}
                </Link>
              );
            })}
          </div>
          <div className="flex flex-2 items-center justify-end pr-4">
            <AuthButton />
          </div>
        </div>

        {/* mobile view */}
        <div className="flex flex-1 items-center justify-end sm:hidden">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={isOpenSidebar}
            aria-controls="mobile-sidebar"
            onClick={() => setIsOpenSidebar(true)}
            className="rounded-lg p-2"
          >
            <CiMenuBurger size={35} />
          </button>
        </div>

        <Sidebar isOpen={isOpenSidebar} onClose={closeSidebar} />
      </div>
    </header>
  );
}

let controls: ReturnType<typeof animate> | null = null;

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const target = el.getBoundingClientRect().top + window.scrollY - offset;
  const start = window.scrollY;
  const distance = Math.abs(target - start);

  controls?.stop();
  controls = animate(start, target, {
    duration: Math.min(1.8, Math.max(0.8, distance / 2000)),
    ease: [0.22, 1, 0.36, 1],
    onUpdate: (y) => window.scrollTo(0, y),
  });
}

if (typeof window !== "undefined") {
  const cancel = () => controls?.stop();
  window.addEventListener("wheel", cancel, { passive: true });
  window.addEventListener("touchstart", cancel, { passive: true });
}