import { SlCalender } from "react-icons/sl";
import { BsSuitcaseLgFill } from "react-icons/bs";
function ExperienceCard({
  period,
  title,
  place,
  note,
  description,
  Responsibilities,
  tech,
}) {
  return (
    <div className="card mb-6">
      <header className="flex items-center justify-start text-accent font-semibold mb-2">
        <SlCalender className="mr-2 text-lg" />
        <p>{period}</p>
      </header>
      <div className="my-4">
        <h3 className="font-bold text-xl text-heading">
          {title}
        </h3>
        <p className="flex items-center text-body mt-1">
          <BsSuitcaseLgFill className="mr-2 text-icon" />
          {place?.map((line, index) => (
            <span key={index} className="whitespace-pre">{line}</span>
          ))}
        </p>
        {/* Optional note, e.g. leave during the role */}
        {note && <p className="mt-1 text-sm italic text-muted">Note: {note}</p>}
      </div>
      {/* Description (optional) */}
      {description && (
        <p className="text-body mb-4 max-w-3xl">{description}</p>
      )}
      {/* Responsibilities. pl-5 + list-outside so wrapped lines line up
          with the text, not under the bullet */}
      <ul className="list-disc list-outside pl-5 space-y-2 text-sm text-body marker:text-icon max-w-3xl">
        {Responsibilities?.map((line, index) => (
          <li key={index}>{line}</li>
        ))}
      </ul>
      {/* Tech used in this role, same chip style as the project cards */}
      {tech?.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech used">
          {tech.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ExperienceCard;
