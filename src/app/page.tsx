"use client";
import HomePage from "./home/page";
import AboutPage from "./about/page";
import EducationPage from "./education/page";
  
import SkillsPage from "./skills/page";
import ProjectsPage from "./projects/page";
import GitHubStatsPage from "./github/page";
import ContactPage from "./contact/page";
import CertificationsPage from "./certificates/page";
import React from "react";
import { printConsoleSignature } from "@/Utils/printConsoleSignature";
import { useEffect } from "react";

function SafeRender({ Comp, name }: { Comp: React.ComponentType | null; name: string }) {
  if (Comp) {
    return <Comp />;
  }
  if (typeof window !== "undefined") {
    // eslint-disable-next-line no-console
    console.warn(`${name} is not a renderable component:`, Comp);
  }
  return null;
}

export default function Home() {
  useEffect(() => {
    printConsoleSignature();
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-3 md:px-6 py-20 overflow-x-hidden ">
      <SafeRender Comp={HomePage} name="HomePage" />
      <SafeRender Comp={AboutPage} name="AboutPage" />
      <SafeRender Comp={EducationPage} name="EducationPage" />
      <SafeRender Comp={CertificationsPage} name="CertificationsPage" />
      <SafeRender Comp={SkillsPage} name="SkillsPage" />
      <SafeRender Comp={ProjectsPage} name="ProjectsPage" />
      <SafeRender Comp={GitHubStatsPage} name="GitHubStatsPage" />
      <SafeRender Comp={ContactPage} name="ContactPage" />
    </main>
  );
}
