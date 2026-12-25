"use client";
import Image from "next/image";
import Link from "next/link";
import { isRouteActive, routesMap } from "@/lib/routes";
import { usePathname } from "next/navigation";
import socialMediaLinks from "@/lib/social-media";
import IconLinks from "@/components/app-header/icon-links";
import React, { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { NavBrand } from "@/components/app-header/nav-brand";

const primaryRoutes = [
  routesMap.home,
  routesMap.projects,
  routesMap.gallery,
  routesMap.team,
];

const updateRoutes = [routesMap.news, routesMap.blog];

export default function AppNavbar({
  onItemClick,
}: {
  onItemClick?: () => void;
}) {
  const pathName = usePathname();
  const [isUpdatesOpen, setIsUpdatesOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  const isUpdatesActive = updateRoutes.some((route) =>
    isRouteActive(pathName, route.path),
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsUpdatesOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsUpdatesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLinkClick = () => {
    setIsUpdatesOpen(false);
    if (onItemClick) onItemClick();
  };

  const renderNavLink = (route: { path: string; name: string }) => {
    const isActive = isRouteActive(pathName, route.path);
    return (
      <li
        key={route.path}
        className={`flex h-full items-center border-b-2 transition-colors md:mx-2.5 ${
          isActive
            ? "border-theme-yellow"
            : "border-transparent hover:border-theme-yellow/70"
        }`}
      >
        <Link
          href={route.path}
          aria-current={isActive ? "page" : undefined}
          className={`py-2 text-sm font-medium no-underline transition-colors ${
            isActive ? "text-theme-yellow" : "text-white/90 hover:text-white"
          }`}
          onClick={handleLinkClick}
        >
          {route.name}
        </Link>
      </li>
    );
  };

  const links = () => (
    <ul className="flex h-full w-full list-none flex-col items-start gap-2 md:flex-row md:items-center md:justify-end md:gap-1">
      {primaryRoutes.map(renderNavLink)}

      {/* Combined Updates dropdown (News + Blog) */}
      <li
        ref={dropdownRef}
        className={`relative flex w-full flex-col md:mx-2.5 md:h-full md:w-auto md:flex-row md:items-center md:border-b-2 md:transition-colors ${
          isUpdatesActive
            ? "md:border-theme-yellow"
            : "md:border-transparent md:hover:border-theme-yellow/70"
        }`}
        onMouseEnter={() => {
          if (window.innerWidth >= 768) setIsUpdatesOpen(true);
        }}
        onMouseLeave={() => {
          if (window.innerWidth >= 768) setIsUpdatesOpen(false);
        }}
      >
        <button
          type="button"
          onClick={() => setIsUpdatesOpen((prev) => !prev)}
          aria-expanded={isUpdatesOpen}
          aria-haspopup="true"
          className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-yellow ${
            isUpdatesActive
              ? "text-theme-yellow"
              : "text-white/90 hover:text-white"
          }`}
        >
          <span>Updates</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              isUpdatesOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {isUpdatesOpen && (
          <div className="mb-1 ml-3 flex flex-col gap-1 border-l border-white/20 pl-3 md:absolute md:left-0 md:top-full md:z-50 md:mb-0 md:ml-0 md:min-w-[160px] md:border-l-0 md:pl-0 md:pt-1.5">
            <div className="flex flex-col gap-0.5 md:rounded-lg md:border md:border-surface-border md:bg-white md:p-1.5 md:shadow-lg">
              {updateRoutes.map((subRoute) => {
                const isSubActive = isRouteActive(pathName, subRoute.path);
                return (
                  <Link
                    key={subRoute.path}
                    href={subRoute.path}
                    aria-current={isSubActive ? "page" : undefined}
                    onClick={handleLinkClick}
                    className={`rounded-md px-2 py-1.5 text-sm font-medium no-underline transition-colors md:px-3 md:py-2 ${
                      isSubActive
                        ? "text-theme-yellow md:bg-surface-stone md:font-semibold md:text-theme-maroon"
                        : "text-white/85 hover:text-white md:text-ink md:hover:bg-surface-stone md:hover:text-theme-maroon"
                    }`}
                  >
                    {subRoute.name}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </li>

      {renderNavLink(routesMap.contactUs)}

      <li className="my-2 md:my-0 md:ml-3">
        <RegisterButton onClick={handleLinkClick} />
      </li>
      <li className="my-2 text-white md:my-0 md:ml-4">
        <IconLinks
          color="white"
          iconClass="h-7 w-7 opacity-85 transition-opacity hover:opacity-100"
          className="flex justify-center gap-2"
          iconData={socialMediaLinks.map((l) => {
            return {
              Icon: l.icon,
              link: l.url,
            };
          })}
        />
      </li>
      <li className="my-2 flex md:my-0 md:ml-2">
        <a
          href="https://www.anandacollegeoba.org/old-boys-association/affiliated-groups/old-anandians-engineers-guild-details/"
          target="_blank"
          rel="noopener noreferrer"
          className="h-9 rounded transition-opacity hover:opacity-90"
          aria-label="Ananda College OBA Affiliated Group"
        >
          <Image
            className="h-full w-auto object-contain"
            src="/images/oba.webp"
            alt="Ananda College OBA"
            width={36}
            height={36}
          />
        </a>
      </li>
    </ul>
  );

  return (
    <nav
      aria-label="Primary navigation"
      className="relative mx-auto flex h-full w-full max-w-7xl items-center justify-between bg-transparent px-4 sm:px-6 md:h-[var(--navbar-height)] lg:px-8"
    >
      <div className="hidden md:block">
        <NavBrand />
      </div>
      {links()}
    </nav>
  );
}

export const RegisterButton = ({
  cta,
  onClick,
}: {
  cta?: string;
  onClick?: () => void;
}) => (
  <a
    href={routesMap.register.path}
    target="_blank"
    rel="noopener noreferrer"
    onClick={onClick}
    className="inline-flex items-center justify-center rounded-md bg-theme-yellow px-4 py-2 text-sm font-semibold text-ink no-underline transition-colors hover:bg-[#ffd154]"
  >
    {cta ?? "Join the guild"}
  </a>
);
