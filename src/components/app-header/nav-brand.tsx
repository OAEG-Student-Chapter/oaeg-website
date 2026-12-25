"use client";

import Link from "next/link";
import Image from "next/image";
import { organization } from "@/lib/constants";
import { routesMap } from "@/lib/routes";

export const NavBrand = () => {
  return (
    <Link
      href={routesMap.home.path}
      className="flex items-center gap-3 text-white no-underline"
    >
      <Image
        className="h-10 w-10 shrink-0 object-contain"
        src="/images/logo_oaeg.png"
        alt={`${organization.shortName} Logo`}
        width={40}
        height={40}
      />
      <span className="font-display text-sm font-semibold text-white sm:text-base">
        {organization.name}
      </span>
    </Link>
  );
};

export default NavBrand;
