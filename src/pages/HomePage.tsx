import About from "@/components/sections/About/About";
import Hero from "../components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact/Contact";
import HomeMetadata from "@/components/seo/HomeMetadata";

function HomePage() {
  return (
    <>
      <HomeMetadata />
      <div className="bg-background">
        <div className="relative overflow-hidden">
          <Hero />
          <Projects />
          <About />
          <Contact />
        </div>
      </div>
    </>
  );
}

export default HomePage;
