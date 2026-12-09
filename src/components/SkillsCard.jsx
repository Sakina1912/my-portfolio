function SkillsCard({ title, skills }) {
  return (
    // <main>
    <article className="flex-1 bg-card/40 backdrop-blur-xl border border-line/50 rounded-2xl p-6 hover:-translate-y-2 hover:bg-card/60 hover:border-teal-400/60 hover:shadow-2xl hover:shadow-teal-500/10 transition-all duration-400 ease-out">
      <h3 className="text-accent text-xl font-semibold mb-4">{title}</h3>
      <ul className="space-y-3">
        {skills.map((skill) => {
          const Icon = skill.SkillIcon;
          return (
            <li
              key={skill.SkillName}
              className="flex items-center text-body hover:text-heading transition-colors duration-300"
            >
              <Icon className="text-lg text-icon mr-3" />
              <span className="font-medium">{skill.SkillName}</span>
            </li>
          );
        })}
      </ul>
    </article>
  );
}

export default SkillsCard;
