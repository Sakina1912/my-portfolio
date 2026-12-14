// One proof-point card in the hero: a big value, a label and a small detail.
// The hero is always dark, so these use light text on a translucent card.
function LandingSectionCards({ value, label, detail }) {
  return (
    <li className="rounded-2xl border border-brand-300/30 bg-white/5 px-4 py-5 text-center backdrop-blur-xl">
      <p className="font-heading text-3xl font-bold text-brand-300">{value}</p>
      <p className="mt-1 font-semibold text-white">{label}</p>
      <p className="mt-1 text-sm text-brand-100/80">{detail}</p>
    </li>
  );
}

export default LandingSectionCards;
