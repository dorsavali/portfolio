import About from "@/components/sections/About/About";
import Hero from "../components/sections/Hero";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact/Contact";

function HomePage() {
  return (
    <div className="bg-background">
      <div className="relative overflow-hidden">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </div>
    </div>
  );
}

export default HomePage;
