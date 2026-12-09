import { SlCalender } from "react-icons/sl";
import { BsSuitcaseLgFill } from "react-icons/bs";
function ExperienceCard({
  period,
  title,
  place,
  description,
  Responsibilities,
}) {
  return (
    <div className="group bg-card/40 backdrop-blur-xl border border-line/50 p-6 rounded-2xl transition-all duration-400 hover:translate-x-1 hover:shadow-2xl hover:shadow-teal-500/10 hover:bg-card/60 hover:border-teal-400/60 mb-6">
      <header className="flex items-center justify-start text-accent font-semibold mb-2">
        <SlCalender className="mr-2 text-lg" />
        <p>{period}</p>
      </header>
      <div className="my-4">
        <h2 className="font-bold text-xl text-heading group-hover:text-accent transition-colors duration-300">
          {title}
        </h2>
        <p className="flex items-center text-body mt-1">
          <BsSuitcaseLgFill className="mr-2 text-icon" />
          {place?.map((line, index) => (
            <span key={index}>{line}</span>
          ))}
        </p>
      </div>
      {/* Description */}
      <p className="text-body mb-4">{description}</p>
      {/* Responsibilities */}
      <ul className="list-disc list-inside space-y-2 text-sm text-body marker:text-icon">
        {Responsibilities?.map((line, index) => {
          return (
            <li
              key={index}
              className="hover:text-heading transition-colors duration-300"
            >
              {line}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default ExperienceCard;
