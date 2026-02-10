"use client";
import HomePage from "./home/page";
import AboutPage from "./about/page";

import SkillsPage from "./skills/page";
import ProjectsPage from "./projects/page";
import GitHubStatsPage from "./github/page";
import ContactPage from "./contact/page";
import CertificationsPage from "./certificates/page";
import React from "react";
import { printConsoleSignature } from "@/Utils/printConsoleSignature";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    printConsoleSignature();
  }, []);
  function SafeRender({ Comp, name }: { Comp: any; name: string }) {
    if (typeof Comp === "function") {
      return <Comp />;
    }
    // log to console in browser so user can see which import is invalid
    if (typeof window !== "undefined") {
      // eslint-disable-next-line no-console
      console.warn(`${name} is not a renderable component:`, Comp);
    }
    return null;
  }

  return (
    <main className="max-w-7xl mx-auto px-3 md:px-6 py-20 overflow-x-hidden ">
      <SafeRender Comp={HomePage} name="HomePage" />
      <SafeRender Comp={AboutPage} name="AboutPage" />
      <SafeRender Comp={CertificationsPage} name="CertificationsPage" />
      <SafeRender Comp={SkillsPage} name="SkillsPage" />
      <SafeRender Comp={ProjectsPage} name="ProjectsPage" />
      <SafeRender Comp={GitHubStatsPage} name="GitHubStatsPage" />
      <SafeRender Comp={ContactPage} name="ContactPage" />
    </main>
  );
}
