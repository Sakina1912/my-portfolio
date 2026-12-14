import ExperienceCard from "./ExperienceCard";
import CareerBreakCard from "./CareerBreakCard";

// Timeline, newest first. Entries with `type: "break"` are career breaks
// and render as a compact CareerBreakCard; everything else is a job.
// Job wording matches the résumé word for word so the two stay consistent.
// `tech` shows as chips under each job. `description` is optional.
const ExperienceInfo = [
  {
    type: "break",
    period: "Aug 2024 – Present",
    title: "Career Break",
    description:
      "Maternity leave, then retraining in React: Scaler Academy's Full Stack Development program and six React apps built and deployed",
  },
  {
    period: "Aug 2022 – Jul 2024",
    title: "UI/UX Developer",
    place: ["Inquizity Metanoia LLC", " • Mumbai"],
    note: "On maternity leave from Feb 2023 to Aug 2023",
    Responsibilities: [
      "Redesigned the interface of dataSAVI, Inquizity's low-code platform for digitalising supply chain and sales-and-operations planning, taking supplied wireframes through to shipped screens.",
      "Built 8–10 new display types end to end across three layers: the Angular 11 component, the SQL behind it, and the C# code generator templates that emit the display code for each client project.",
      "Built reusable components for multiple client projects, generalising existing display logic so it no longer had to be rewritten for each client.",
      "Cleared UI and layout defects raised by QA and clients, working the bug backlog alongside feature work.",
    ],
    tech: ["Angular 11", "TypeScript", "PrimeNG", "C#", "SQL", "HTML", "SCSS"],
  },
  {
    period: "Jan 2022 – Jul 2022",
    title: "Web Developer Intern",
    place: ["Inquizity Metanoia LLC", " • Mumbai"],
    Responsibilities: [
      "Added features to the web application against client specifications, then wrote up the implementation notes for the rest of the team.",
      "Built new display types to make dense report data easier to read, and converted wireframes into working responsive screens.",
    ],
    tech: ["Angular 11", "TypeScript", "PrimeNG", "SQL", "HTML", "CSS"],
  },
  {
    type: "break",
    period: "Jan 2020 – Jan 2022",
    title: "Career Break",
    description:
      "Deliberate career transition into software development (COVID period); completed web dev certifications and self-directed study",
  },
  {
    period: "Aug 2019 – Jan 2020",
    title: "Technical Support Representative",
    place: ["IBM", " • Hyderabad"],
    Responsibilities: [
      "Handled support tickets for users of a client's enterprise software, diagnosing issues and acting as the point of contact between end users and internal engineering teams through to resolution.",
    ],
  },
];

function Experience() {
  return (
    <section id="Experience">
      <h2 className="section-title">Experience</h2>
      <div className="section-underline"></div>
      <p className="section-subtitle">Where I&apos;ve worked and what I built</p>
      <article>
        {ExperienceInfo.map((info) => {
          const key = `${info.title}-${info.period}`;
          return info.type === "break" ? (
            <CareerBreakCard key={key} {...info} />
          ) : (
            <ExperienceCard key={key} {...info} />
          );
        })}
      </article>
    </section>
  );
}

export default Experience;
