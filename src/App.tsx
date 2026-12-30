import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import Footer from "./components/Footer";
import Nav from "./components/Nav";
import About from "./screens/about";
import { Achievements } from "./screens/achievements";
import Contact from "./screens/contact";
import Experience from "./screens/experience";
import Home from "./screens/home";
import { Playground } from "./screens/playground";
import Research from "./screens/research";
import Skills from "./screens/skills";
import Work from "./screens/work";
import { scrollToSection } from "./lib/scroll";

const App = () => {
  // Sections don't exist until React renders, so open on the URL's section here.
  useEffect(() => {
    if (window.location.hash) scrollToSection(window.location.hash.slice(1), false);
  }, []);

  return (
    // Respect the user's reduced-motion setting across the app.
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-surface text-body">
        <Nav />
        <main>
          <Home />
          <About />
          <Work />
          <Research />
          <Experience />
          <Skills />
          <Playground />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
