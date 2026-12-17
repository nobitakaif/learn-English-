"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AuthButton } from "./authButton";
import { navItems } from "./nav-items";

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  // Close on Escape + lock page scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  return (
    <>
      
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 sm:hidden ${
          isOpen
            ? "opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      />

      
      <aside
        id="mobile-sidebar"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-3/4 max-w-xs flex-col bg-background transition-transform duration-300 ease-in-out sm:hidden ${
            isOpen
              ? "translate-x-0 shadow-2xl"
              : "-translate-x-[calc(100%+30px)] shadow-none"
          }`}
      >
        <div className="flex items-center justify-between p-4">
          <span className="text-lg font-bold">Menu</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="rounded-lg p-2 text-2xl leading-none hover:bg-secondary"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-2 px-4">
          {navItems.map((el) => {
            const active = pathname === el.url;
            return (
              <Link
                key={el.id}
                href={`#${el.id}`}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-5 py-3 text-lg font-semibold transition-colors ${
                  active ? "bg-secondary" : "hover:bg-secondary/60"
                }`}
              >
                {el.name}
              </Link>
            );
          })}
        </nav>

        {/* Auth pinned to the bottom */}
        <div className="mt-auto border-t p-4">
          <AuthButton />
        </div>
      </aside>
    </>
  );
}