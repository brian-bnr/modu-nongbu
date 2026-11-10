"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MenuIcon, CloseIcon } from "@/components/icons/NavIcons";
import { CATEGORY_MENU_GROUPS } from "@/lib/categoryMenu";

export function CategoryMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative mt-5">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        className="flex items-center gap-2.5 text-lg font-bold text-black/80 dark:text-white/80"
      >
        {isOpen ? <CloseIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
        카테고리
      </button>

      {isOpen && (
        <div className="absolute inset-x-0 top-full z-30 mt-3 rounded-2xl border border-black/10 bg-white p-6 shadow-lg dark:border-white/10 dark:bg-neutral-900 sm:p-8">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORY_MENU_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-bold text-black/90 dark:text-white/90">
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="text-sm text-black/55 hover:text-brand-700 hover:underline dark:text-white/55 dark:hover:text-brand-300"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
