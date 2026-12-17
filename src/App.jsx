import './App.css';
import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorFollower from './components/CursorFollower';
import BackgroundEffects from './components/BackgroundEffects';
import RevealSection from './components/ui/RevealSection';
import { ThemeProvider } from './contexts/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <div className="App animated-bg bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white relative overflow-x-clip min-h-screen transition-colors duration-300 selection:bg-indigo-500 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-indigo-600 focus:text-white focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>

        {/* Interactive mouse-following cursor & ambient spotlight */}
        <CursorFollower />

        {/* Ambient floating dust motes & sparks */}
        <BackgroundEffects />

        {/* Luminous dynamic blurred mesh orbs */}
        <div className="animated-orb orb-1" aria-hidden="true"></div>
        <div className="animated-orb orb-2" aria-hidden="true"></div>
        <div className="animated-orb orb-3" aria-hidden="true"></div>

        <div className="relative z-10">
          <Navbar />
          <main id="main-content">
            <About />
            <RevealSection>
              <Skills />
            </RevealSection>
            <RevealSection>
              <Experience />
            </RevealSection>
            <RevealSection>
              <Projects />
            </RevealSection>
            <RevealSection>
              <Contact />
            </RevealSection>
          </main>
          <Footer />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
