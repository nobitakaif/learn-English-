"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CiMenuBurger } from "react-icons/ci";
import { AuthButton } from "./authButton";
import { Logo } from "./logo";
import { Sidebar } from "./sidebar";
import { navItems } from "./nav-items";

export function Navbar() {
  const [isOpenSidebar, setIsOpenSidebar] = useState(false);
  const pathname = usePathname();

  const closeSidebar = useCallback(() => setIsOpenSidebar(false), []);

  return (
    <div className="flex h-14 w-full items-center gap-2 p-5 mt-5">
      <Logo />

      {/* for the the desktop view */}
      <div className="hidden h-14 flex-1 justify-between gap-2 rounded-full bg-background shadow-lg sm:flex">
        <div className="flex flex-7 items-center justify-evenly gap-4">
          {navItems.map((el) => {
            const active = pathname === el.url;
            return (
              <Link
                key={el.id}
                href={el.url}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-7 py-2 text-lg font-semibold transition-colors ${
                  active ? "bg-secondary" : "hover:bg-secondary/60"
                }`}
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

        {/* mobile size  */}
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

      {/* Always mounted so the slide animation works */}
      <Sidebar isOpen={isOpenSidebar} onClose={closeSidebar} />
    </div>
  );
}