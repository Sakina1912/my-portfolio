// Cards with many skills use two columns so they don't get much taller
// than the others
const TWO_COLUMN_FROM = 7;

function SkillsCard({ title, note, skills }) {
  const twoColumns = skills.length >= TWO_COLUMN_FROM;

  return (
    <article className="card">
      <h3 className="text-accent text-xl font-semibold">{title}</h3>
      {note && <p className="mt-1 text-sm italic text-muted">{note}</p>}
      <ul
        className={`mt-4 grid gap-3 ${twoColumns ? "grid-cols-2" : "grid-cols-1"}`}
      >
        {skills.map((skill) => {
          const Icon = skill.SkillIcon;
          return (
            <li key={skill.SkillName} className="flex items-center text-body">
              <Icon className="text-lg text-icon mr-3 shrink-0" aria-hidden="true" />
              <span className="font-medium">{skill.SkillName}</span>
            </li>
          );
        })}
      </ul>
    </article>
  );
}

export default SkillsCard;
