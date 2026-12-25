import React from "react";
import AppHeroSection from "@/components/app-hero/app-hero-section";
import HomeAboutSection from "@/components/sections/home-about/home-about-section";
import ProjectsSection from "@/components/sections/projects";
import EventsSection from "@/components/sections/events";

export default function Home() {
  return (
    <>
      <AppHeroSection />
      <HomeAboutSection />
      <ProjectsSection />
      <EventsSection />
    </>
  );
}
