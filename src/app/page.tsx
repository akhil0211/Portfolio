import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Footer } from "@/components/layout/Footer";

// Below-the-fold sections are code-split; they still render on the server for SEO.
const Projects = dynamic(() => import("@/components/sections/Projects").then((m) => m.Projects));
const Skills = dynamic(() => import("@/components/sections/Skills").then((m) => m.Skills));
const Achievements = dynamic(() => import("@/components/sections/Achievements").then((m) => m.Achievements));
const Certifications = dynamic(() => import("@/components/sections/Certifications").then((m) => m.Certifications));
const Insights = dynamic(() => import("@/components/sections/Insights").then((m) => m.Insights));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials").then((m) => m.Testimonials));
const Contact = dynamic(() => import("@/components/sections/Contact").then((m) => m.Contact));

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Education />
      <Experience />
      <Projects />
      <Skills />
      <Achievements />
      <Certifications />
      <Insights />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
