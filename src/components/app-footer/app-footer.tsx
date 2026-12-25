import socialMediaLinks from "@/lib/social-media";
import { routes } from "@/lib/routes";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import IconLinks from "@/components/ui/icon-links";
import { organization } from "@/lib/constants";

export const AppFooter = () => {
  return (
    <footer className="border-t border-white/15 bg-maroon-deep text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Logo & Info Section */}
          <div className="flex flex-col items-start gap-3 md:col-span-5">
            <div className="flex items-center gap-3.5">
              <Image
                className="h-12 w-12 shrink-0 object-contain"
                src="/images/logo_oaeg.png"
                alt={`${organization.shortName} Logo`}
                width={48}
                height={48}
              />
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold leading-tight tracking-tight text-white">
                  {organization.shortName}
                </span>
                <span className="mt-0.5 text-xs text-white/80">
                  {organization.name}
                </span>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/80">
              Connecting alumni engineers and university undergraduates since
              2017.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col items-start md:col-span-4">
            <h3 className="mb-3 font-display text-sm font-semibold text-theme-yellow">
              Explore
            </h3>
            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-white/90"
            >
              {routes
                .filter((r) => r.name !== "Home")
                .map((route, index) => (
                  <Link
                    key={index}
                    href={route.path}
                    className="no-underline transition-colors hover:text-theme-yellow"
                  >
                    {route.name}
                  </Link>
                ))}
            </nav>
          </div>

          {/* Connect Section */}
          <div className="flex flex-col items-start md:col-span-3 md:items-end">
            <h3 className="mb-3 font-display text-sm font-semibold text-theme-yellow">
              Connect with Us
            </h3>
            <IconLinks
              color="white"
              iconData={socialMediaLinks.map((l) => ({
                Icon: l.icon,
                link: l.url,
              }))}
              iconSize="1.6rem"
              className="flex items-center gap-4 md:justify-end"
              iconClass="opacity-85 transition-opacity hover:opacity-100"
            />
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-white/75 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {organization.name}. All rights
            reserved.
          </p>
          <p>
            Designed and developed by{" "}
            <span className="font-medium text-white">
              {organization.shortName} Student Chapter
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default AppFooter;
