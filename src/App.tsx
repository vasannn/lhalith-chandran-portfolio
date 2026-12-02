import { MotionConfig } from "framer-motion";
import About from "./components/About";
import Awards from "./components/Awards";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Patents from "./components/Patents";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-graphite-950 text-cleanroom-silver antialiased selection:bg-cleanroom-blue selection:text-graphite-950">
        <a className="skip-link" href="#main">Skip to content</a>
        <Navbar />
        <main id="main">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Education />
          <Skills />
          <Patents />
          <Awards />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
