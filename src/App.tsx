import { useTheme } from "./hooks/useTheme";
import { useActiveSection, useReveal } from "./hooks/usePortfolioEffects";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Work from "./components/Work";
import Process from "./components/Process";
import Available from "./components/Available";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const active = useActiveSection();
  useReveal();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="site-shell">
        <Header theme={theme} onToggleTheme={toggleTheme} active={active} />
        <main id="main" tabIndex={-1}>
          <Hero />
          <About />
          <Services />
          <Skills />
          <Work />
          <Process />
          <Available />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
