"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { routesMap } from "@/lib/routes";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface TeamHeaderProps {
  currentYear: string;
  currentBody: "mainBody" | "studentChapter";
  years: string[];
  mainBodyCount: number;
  studentChapterCount: number;
}

export default function TeamHeader({
  currentYear,
  currentBody,
  years,
  mainBodyCount,
  studentChapterCount,
}: TeamHeaderProps) {
  const router = useRouter();

  const fallbackYear = years[0] ?? "";
  const year = currentYear || fallbackYear;
  const isMainBody = currentBody === "mainBody";

  const buildHref = (
    targetBody: "mainBody" | "studentChapter",
    targetYear: string,
  ) => `${routesMap.team.path}?body=${targetBody}&year=${targetYear}`;

  const handleYearChange = (selectedYear: string | null) => {
    if (!selectedYear) return;
    router.push(buildHref(currentBody, selectedYear), { scroll: false });
  };

  return (
    <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <nav
        aria-label="Committee body"
        className="inline-flex w-full rounded-lg border border-surface-border bg-white p-1 sm:w-auto"
      >
        <Link
          href={buildHref("mainBody", year)}
          scroll={false}
          aria-current={isMainBody ? "page" : undefined}
          className={`flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium no-underline transition-colors sm:flex-none ${
            isMainBody
              ? "bg-theme-maroon text-white"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          <span>Main body</span>
          <span
            className={`text-xs ${
              isMainBody ? "text-white/75" : "text-ink-muted/70"
            }`}
          >
            {mainBodyCount}
          </span>
        </Link>
        <Link
          href={buildHref("studentChapter", year)}
          scroll={false}
          aria-current={!isMainBody ? "page" : undefined}
          className={`flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium no-underline transition-colors sm:flex-none ${
            !isMainBody
              ? "bg-theme-maroon text-white"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          <span>Student chapter</span>
          <span
            className={`text-xs ${
              !isMainBody ? "text-white/75" : "text-ink-muted/70"
            }`}
          >
            {studentChapterCount}
          </span>
        </Link>
      </nav>

      {years.length > 0 && (
        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Term
          </span>
          <div className="w-48">
            <Select value={year} onValueChange={handleYearChange}>
              <SelectTrigger
                className="w-full"
                aria-label="Select board term year"
              >
                <SelectValue placeholder="Select term">
                  {year ? `Board of ${year}` : "Select term"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent align="end">
                {years.map((yearOption) => (
                  <SelectItem key={yearOption} value={yearOption}>
                    {`Board of ${yearOption}`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      )}
    </div>
  );
}
