import { useState } from "react";
import { HiOutlineArrowNarrowDown } from "react-icons/hi";
import { MdLocationPin } from "react-icons/md";
import LandingSectionCards from "./LandingSectionCards";
import ContactForm from "./ContactForm";
import resume from "../assets/SakinaVora_Resume.pdf";

// Proof points from the résumé summary. Keep these in sync with it.
const HERO_STATS = [
  {
    value: "1+ yr",
    label: "Production experience",
    detail: "Enterprise UIs in Angular",
  },
  {
    value: "6",
    label: "React apps",
    detail: "Live and on GitHub",
  },
  {
    value: "Full Stack",
    label: "Scaler Academy",
    detail: "In progress",
  },
];

function LandingSection() {
  const [showContactForm, setShowContactForm] = useState(false);

  return (
    <section className="flex w-full flex-col items-center justify-center py-6">
      <div className="flex-col flex flex-wrap items-center justify-center p-2 mt-7 text-white">
        <h1 className="flex flex-wrap items-center justify-center text-3xl sm:text-5xl md:text-6xl font-bold leading-tight bg-gradient-to-r from-brand-100 to-brand-200 bg-clip-text text-transparent animate-fade-in">
          Hi, I&apos;m <span className="ml-3 text-brand-300">Sakina</span>
        </h1>
        <p className="my-3 text-lg text-brand-100 text-center animate-slide-up">
          Frontend Developer | React Developer
        </p>

        <p
          className="my-3 max-w-2xl text-lg text-brand-100 text-center animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          Frontend developer with 1+ year building data-heavy enterprise UIs in
          Angular and TypeScript, now shipping in React.
        </p>

        <div
          className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 animate-slide-up"
          style={{ animationDelay: "0.3s" }}
        >
          <p className="flex items-center gap-1 text-brand-200/80 italic">
            <MdLocationPin aria-hidden="true" />
            Navi Mumbai, India
          </p>
          <p className="flex items-center gap-2 rounded-full border border-brand-400/40 bg-brand-500/15 px-3 py-1 text-sm font-medium text-brand-100">
            {/* Pulsing dot: a small "live" signal. motion-safe = only when
                the visitor hasn't asked for reduced motion */}
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
            </span>
            Available immediately · Open to relocation
          </p>
        </div>

        <p
          className="mt-4 mb-2 text-base text-brand-200/80 italic text-center animate-slide-up"
          style={{ animationDelay: "0.4s" }}
        >
          “From solving equations to crafting interfaces”
        </p>
      </div>

      <div
        className="flex flex-wrap flex-col sm:flex-row items-center justify-center gap-4 mt-2 animate-slide-up"
        style={{ animationDelay: "0.5s" }}
      >
        <a href="#Projects" className="btn-primary w-full sm:w-auto">
          View My Work
        </a>
        <a
          href={resume}
          download
          data-goatcounter-click="download-resume"
          data-goatcounter-title="Download Resume"
          className="btn-outline w-full sm:w-auto"
        >
          Download Resume
        </a>
        <button
          onClick={() => setShowContactForm(true)}
          className="btn-outline w-full sm:w-auto"
        >
          Get in Touch
        </button>
      </div>
      {showContactForm && (
        <ContactForm setShowContactForm={setShowContactForm} />
      )}

      {/* Proof points */}
      <ul
        className="grid w-full max-w-4xl grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 p-2 mt-8 animate-slide-up"
        style={{ animationDelay: "0.6s" }}
      >
        {HERO_STATS.map((stat) => (
          <LandingSectionCards key={stat.label} {...stat} />
        ))}
      </ul>
      <div>
        <HiOutlineArrowNarrowDown
          className="text-3xl text-brand-200 animate-bounce my-6"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
export default LandingSection;
