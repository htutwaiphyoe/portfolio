import About from "@/components/About";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import Projects from "@/components/Projects";
import Recommendations from "@/components/Recommendations";
import Talks from "@/components/Talks";
import Work from "@/components/Work";

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Work />
        <Projects />
        <Experience />
        <Certifications />
        <Talks />
        <Recommendations />
      </main>
      <Contact />
    </>
  );
}
