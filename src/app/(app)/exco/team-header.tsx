"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { routesMap } from "@/lib/routes";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import textTheme from "@/lib/fonts";

export interface TeamHeaderProps {
  currentYear: string;
  currentBody: string;
  years: string[];
}

export default function TeamHeader({
  currentYear,
  currentBody,
  years,
}: TeamHeaderProps) {
  const router = useRouter();

  const fallbackYear = years[0] ?? "";
  const year = currentYear || fallbackYear;
  const isMainBody = currentBody ? currentBody === "mainBody" : true;

  const handleSwitchChange = (value: boolean): void => {
    const selectedYear = year || fallbackYear;
    router.push(
      `${routesMap.team.path}?body=${value ? "mainBody" : "studentChapter"}&year=${selectedYear}`,
    );
  };

  const handleYearChange = (selectedYear: string | null) => {
    if (!selectedYear) return;
    router.push(
      `${routesMap.team.path}?body=${isMainBody ? "mainBody" : "studentChapter"}&year=${selectedYear}`,
    );
  };

  return (
    <div className="mb-8 flex w-full flex-col items-center justify-between gap-4 md:flex-row md:gap-6">
      <div className="w-full md:w-auto md:min-w-[320px]">
        <Select value={year} onValueChange={handleYearChange}>
          <SelectTrigger
            className={`group !h-12 w-full rounded-lg border-2 border-theme-maroon/20 bg-white px-4 py-2 text-sm font-medium text-black shadow-sm transition-all hover:border-theme-maroon/50 focus:border-theme-maroon focus:ring-4 focus:ring-theme-maroon/10 md:text-base ${textTheme.body.className}`}
            aria-label="Select board year"
          >
            <SelectValue placeholder="Select Year">
              {year ? `The Board of Officials ${year}` : "Select Year"}
            </SelectValue>
          </SelectTrigger>
          <SelectContent
            className={`border-theme-maroon/20 bg-white ${textTheme.body.className}`}
          >
            {years.map((yearOption) => (
              <SelectItem
                key={yearOption}
                value={yearOption}
                className="cursor-pointer py-2.5 transition-colors focus:bg-theme-maroon focus:text-white"
              >
                {`The Board of Officials ${yearOption}`}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex w-full flex-nowrap justify-center gap-3 md:w-auto">
        <Button
          variant={isMainBody ? "default" : "outline"}
          onClick={() => handleSwitchChange(true)}
          type="button"
          className={
            "h-12 flex-1 text-sm font-medium shadow-sm transition-all md:flex-none md:px-8 md:text-base " +
            (isMainBody
              ? "bg-primary text-black hover:bg-theme-yellow hover:text-black "
              : "border-2 border-theme-maroon/20 text-theme-maroon hover:border-theme-maroon/50 hover:bg-primary hover:text-black ") +
            textTheme.body.className
          }
        >
          Main Body
        </Button>
        <Button
          variant={isMainBody ? "outline" : "default"}
          onClick={() => handleSwitchChange(false)}
          type="button"
          className={
            "h-12 flex-1 text-sm font-medium shadow-sm transition-all md:flex-none md:px-8 md:text-base " +
            (!isMainBody
              ? "bg-primary text-black hover:bg-theme-yellow hover:text-black "
              : "border-2 border-theme-maroon/20 text-theme-maroon hover:border-theme-maroon/50 hover:bg-primary hover:text-black ") +
            textTheme.body.className
          }
        >
          Student Chapter
        </Button>
      </div>
    </div>
  );
}
