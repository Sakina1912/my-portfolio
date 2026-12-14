function AboutMeCards({ title, children }) {
  return (
    <div
      className="card flex flex-col justify-center items-center w-full min-h-[150px]"
    >
      <h3 className="text-3xl font-bold text-center text-accent mb-3">
        {title}
      </h3>
      <div className="flex flex-col justify-center items-center gap-2 text-sm text-body">
        {children}
      </div>
    </div>
  );
}
export default AboutMeCards;
