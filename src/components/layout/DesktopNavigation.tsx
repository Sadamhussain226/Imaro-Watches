"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function DesktopNavigation() {
  const pathname = usePathname();
  const [openForPathname, setOpenForPathname] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const collectionsOpen = openForPathname === pathname;
  const isCollectionActive = pathname.startsWith("/collections/");

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenForPathname(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenForPathname(null);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const primaryLinks = [
    { label: "Home", href: "/" },
    { label: "All Watches", href: "/watches" },
  ];

  const trailingLinks = [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <nav
      aria-label="Primary Desktop Navigation"
      className="hidden lg:flex items-center gap-5 xl:gap-7"
    >
      {primaryLinks.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "relative py-2 text-[13px] font-medium uppercase tracking-[0.09em] transition-colors duration-200 whitespace-nowrap",
              isActive
                ? "text-[#C6A56B]"
                : "text-white/85 hover:text-[#C6A56B]"
            )}
          >
            {item.label}
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-x-0 bottom-0 h-[2px] bg-[#C6A56B] transition-transform duration-200 origin-left",
                isActive ? "scale-x-100" : "scale-x-0"
              )}
            />
          </Link>
        );
      })}

      {/* Collections Dropdown */}
      <div
        ref={dropdownRef}
        className="relative"
        onMouseEnter={() => setOpenForPathname(pathname)}
        onMouseLeave={() => setOpenForPathname(null)}
      >
        <button
          type="button"
          aria-expanded={collectionsOpen}
          aria-haspopup="menu"
          onClick={() =>
            setOpenForPathname((prev) => (prev === pathname ? null : pathname))
          }
          className={cn(
            "relative inline-flex items-center gap-1.5 py-2 text-[13px] font-medium uppercase tracking-[0.09em] transition-colors duration-200 cursor-pointer whitespace-nowrap",
            isCollectionActive || collectionsOpen
              ? "text-[#C6A56B]"
              : "text-white/85 hover:text-[#C6A56B]"
          )}
        >
          <span>Collections</span>
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 transition-transform duration-200",
              collectionsOpen && "rotate-180"
            )}
            aria-hidden="true"
          />
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-x-0 bottom-0 h-[2px] bg-[#C6A56B] transition-transform duration-200 origin-left",
              isCollectionActive ? "scale-x-100" : "scale-x-0"
            )}
          />
        </button>

        {/* Dropdown Panel */}
        <div
          role="menu"
          aria-label="Watch Collections"
          className={cn(
            "absolute left-0 top-full pt-2 w-60 z-50 transition-all duration-200",
            collectionsOpen
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-1 pointer-events-none"
          )}
        >
          <div className="rounded-[var(--radius-md)] bg-[#101820] border border-[#C6A56B]/25 shadow-2xl py-2 backdrop-blur-md">
            {siteConfig.collectionLinks.map((item) => {
              const normalizedPath =
                pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
              const isItemActive = normalizedPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  aria-current={isItemActive ? "page" : undefined}
                  onClick={() => setOpenForPathname(null)}
                  className={cn(
                    "flex items-center justify-between px-4 py-2.5 text-xs font-medium uppercase tracking-[0.08em] transition-colors",
                    isItemActive
                      ? "bg-[#1B2630] text-[#C6A56B]"
                      : "text-white/85 hover:bg-[#1B2630] hover:text-[#C6A56B]"
                  )}
                >
                  <span>{item.label}</span>
                  {isItemActive && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#C6A56B]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {trailingLinks.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "relative py-2 text-[13px] font-medium uppercase tracking-[0.09em] transition-colors duration-200 whitespace-nowrap",
              isActive
                ? "text-[#C6A56B]"
                : "text-white/85 hover:text-[#C6A56B]"
            )}
          >
            {item.label}
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-x-0 bottom-0 h-[2px] bg-[#C6A56B] transition-transform duration-200 origin-left",
                isActive ? "scale-x-100" : "scale-x-0"
              )}
            />
          </Link>
        );
      })}
    </nav>
  );
}
