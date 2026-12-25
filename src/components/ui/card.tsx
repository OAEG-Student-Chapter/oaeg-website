import Image from "next/image";
import textTheme from "@/lib/fonts";
import Link from "next/link";
import type { ReactNode } from "react";

export interface AppCardProps {
  title: string;
  shortDescription?: string;
  link: string;
  imgSrc: string;
}

export default function AppCard({
  title,
  shortDescription,
  link,
  imgSrc,
}: AppCardProps) {
  return (
    <Link href={link}>
      <div className="group relative h-full w-full cursor-pointer overflow-hidden rounded-lg bg-white transition-all duration-300 ease-in-out">
        <div className="absolute z-0 h-full w-full">
          <Image
            className="absolute z-10 h-full w-full object-cover transition-all duration-300 ease-in-out group-hover:scale-105"
            src={imgSrc}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>
        <InnerBottomShadow>
          <div className="absolute bottom-0 left-0 z-20 w-full p-4 text-white transition-all duration-300 ease-in-out">
            <h4
              className={`z-10 line-clamp-1 w-full truncate ${textTheme.title.className}`}
            >
              {title}
            </h4>
            {shortDescription && (
              <p
                className={`z-10 line-clamp-1 w-full truncate text-primary ${textTheme.body.className}`}
              >
                {shortDescription}
              </p>
            )}
          </div>
        </InnerBottomShadow>
      </div>
    </Link>
  );
}

export interface InnerBottomShadowProps {
  children: ReactNode;
}

const InnerBottomShadow = ({ children }: InnerBottomShadowProps) => (
  <div className="absolute bottom-0 left-0 z-10 h-full w-full bg-gradient-to-t from-black via-transparent to-transparent">
    {children}
  </div>
);
