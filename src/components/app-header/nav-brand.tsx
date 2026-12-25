"use client";

import Link from "next/link";
import Image from "next/image";
import { Montserrat } from "next/font/google";
import { organization } from "@/lib/constants";
import { routesMap } from "@/lib/routes";

const montserrat = Montserrat({ subsets: ["latin"] });

export const NavBrand = () => {
  return (
    <Link href={routesMap.home.path} className="flex items-center justify-center">
      <Image
        className="mr-3 h-12 w-12"
        src="/images/logo_oaeg.png"
        alt={`${organization.shortName} Logo`}
        width={48}
        height={48}
      />
      <h1 className={`${montserrat.className} mr-1 font-semibold text-white`}>
        {organization.name}
      </h1>
    </Link>
  );
};

export default NavBrand;
