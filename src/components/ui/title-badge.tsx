import { Rubik } from "next/font/google";

const rubik = Rubik({ subsets: ["latin"], weight: ["400"] });

export interface TitleBadgeProps {
  title: string;
  opacity?: number;
}

export default function TitleBadge({ title, opacity }: TitleBadgeProps) {
  return (
    <div
      style={{ backgroundColor: `rgba(0,0,0,${opacity ?? 0.1})` }}
      className={`w-fit border-l-4 border-primary px-2 py-1 text-black ${rubik.className}`}
    >
      {title}
    </div>
  );
}
