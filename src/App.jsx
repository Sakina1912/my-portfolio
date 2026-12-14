import "./App.css";
import Navbar from "./components/Navbar";
import LandingSection from "./components/LandingSection";
import AboutMe from "./components/AboutMe";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Project from "./components/Project";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <>
      <div className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-950">
        {/* Background overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-brand-800/20 via-transparent to-brand-800/10" />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />

          <main className="flex flex-1 items-center justify-center px-4 py-8">
            <LandingSection />
          </main>
        </div>
      </div>
      {/* Background spans the full width; only the content is limited to max-w-6xl */}
      <div className="bg-gradient-to-b from-page via-page-tint to-page">
        {/* Order chosen for recruiters: recent React work first, then
            professional experience, skills, and the personal story last.
            Keep NAV_LINKS in Navbar.jsx in the same order. */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 py-20">
          <section>
            <Project />
          </section>
          <section>
            <Experience />
          </section>
          <section>
            <Skills />
          </section>
          <section>
            <AboutMe />
          </section>
        </main>
      </div>
      <footer>
        <Contact />
      </footer>
      <ScrollToTop />
    </>
  );
}

export default App;
