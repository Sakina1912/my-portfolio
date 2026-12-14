import { SlCalender } from "react-icons/sl";

// A lighter, compact entry for career breaks in the Experience timeline:
// dashed border and no fill, so it reads as context between jobs rather
// than as a job itself.
function CareerBreakCard({ period, title, description }) {
  return (
    <div className="mb-6 rounded-2xl border border-dashed border-line/70 px-6 py-4">
      <p className="flex flex-wrap items-center gap-x-2 text-sm">
        <span className="font-semibold text-heading">{title}</span>
        <span className="text-muted" aria-hidden="true">
          ·
        </span>
        <span className="flex items-center text-accent font-medium">
          <SlCalender className="mr-1.5" />
          {period}
        </span>
      </p>
      <p className="mt-1 text-sm italic text-muted max-w-3xl">{description}</p>
    </div>
  );
}

export default CareerBreakCard;
