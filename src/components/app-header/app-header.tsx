"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import AppNavbar from "@/components/app-header/app-navbar";
import NavToggleButton from "@/components/ui/nav-toggle";
import { NavBrand } from "@/components/app-header/nav-brand";
import { routesMap } from "@/lib/routes";

export { NavBrand } from "@/components/app-header/nav-brand";

export const AppHeader = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === routesMap.home.path;
  const isDesktopNavbarDark = !isHomePage || isScrolled;

  useEffect(() => {
    setIsNavOpen(window.innerWidth >= 768);

    const handleScroll = () => {
      setIsScrolled(window.innerWidth > 768 && window.scrollY > 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <header className="relative z-[1000]">
      <div className="fixed z-[1001] block w-full bg-primary-dark md:hidden">
        <div className="flex items-center justify-between p-2 lg:hidden">
          <div className="block">
            <NavBrand />
          </div>
          <div className="ml-8 self-end rounded">
            <NavToggleButton
              onPress={() => {
                setIsNavOpen(!isNavOpen);
              }}
            />
          </div>
        </div>
      </div>

      <div
        className={`fixed left-0 top-0 z-[1000] h-fit max-h-full w-full bg-primary-dark pb-8 pt-16 transition-all duration-500 ease-in-out md:h-[var(--navbar-height)] md:p-0 ${isDesktopNavbarDark ? "md:bg-primary-dark" : "md:bg-transparent"} ${isNavOpen ? "top-0 opacity-100" : "max-md:top-[-100%] max-md:opacity-0"}`}
      >
        <AppNavbar
          onItemClick={() => {
            setIsNavOpen(false);
          }}
        />
      </div>
    </header>
  );
};
