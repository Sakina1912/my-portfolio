import AboutMeCards from "./AboutMeCards";
import { motion } from "motion/react";
// The "1+ yr" and "6 React apps" numbers live in the hero (LandingSection),
// so they aren't repeated here
const cardInfo = [
  {
    title: "Tech Stack",
    content: [
      "Worked with:",
      "Angular • TypeScript • SCSS",
      "Currently Working with:",
      "React • Tailwind • JavaScript",
    ],
  },
];

function AboutMe() {
  return (
    <section id="About">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="section-title">
          About Me
        </h2>
        <div className="section-underline"></div>
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-8 p-5">
          <div className="space-y-4 leading-relaxed text-body max-w-prose">
            {/* Key terms are bold so recruiters can pick them out while skimming */}
            <p>
              I&apos;m a frontend developer who enjoys turning ideas into
              clean, responsive interfaces, currently building with{" "}
              <strong className="font-semibold text-heading">
                React, JavaScript and Tailwind CSS
              </strong>
              .
            </p>
            <p>
              My path here wasn&apos;t a straight line. I studied{" "}
              <strong className="font-semibold text-heading">
                mathematics
              </strong>{" "}
              (a Master&apos;s degree), taught myself web development, and
              spent{" "}
              <strong className="font-semibold text-heading">
                1+ year in production
              </strong>{" "}
              building data-heavy enterprise UIs in Angular and TypeScript at
              Inquizity Metanoia in Mumbai.
            </p>
            <p>
              After a career break for motherhood, I&apos;ve retrained in React
              and{" "}
              <strong className="font-semibold text-heading">
                built and deployed six React apps
              </strong>
              , including a full e-commerce storefront. I&apos;m now on{" "}
              <strong className="font-semibold text-heading">
                Scaler&apos;s Full Stack Development program
              </strong>{" "}
              to grow into end-to-end development.
            </p>
            <p>
              I bring a mathematician&apos;s eye for logic and structure, and
              real care for the small details users notice.
            </p>
            <p className="font-semibold text-heading">
              Available immediately for frontend or React roles: Mumbai, remote,
              or anywhere in India (open to relocation).
            </p>
          </div>
          {/* cards  */}
          <div className="flex flex-col gap-4 mx-5">
            {cardInfo.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                // animate={{ opacity: 1, y: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.2 }}
                className="w-full overflow-hidden"
              >
                <AboutMeCards title={card.title}>
                  {card.content.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </AboutMeCards>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
