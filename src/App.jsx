import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ChatBot from "./components/common/ChatBot";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Gallery from "./components/sections/Gallery";
import Contact from "./components/sections/Contact";

import { useTheme } from "./context/ThemeContext";

function App() {
  useTheme();

  return (
    <div className="min-h-screen bg-bg text-ink transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-xl focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Gallery />
        <Contact />
      </main>

      <Footer />

      {/* AI Chatbot — floating bottom-right */}
      <ChatBot />
    </div>
  );
}

export default App;