import Hero from "@/components/site/hero";
import Marquee from "@/components/site/marquee";
import Stats from "@/components/site/stats";
import About from "@/components/site/about";
import Experience from "@/components/site/experience";
import Projects from "@/components/site/projects";
import Writing from "@/components/site/writing";
import Contact from "@/components/site/contact";
import Footer from "@/components/site/footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />
      <About />
      <Experience />
      <Projects />
      <Writing />
      <Contact />
      <Footer />
    </>
  );
}
