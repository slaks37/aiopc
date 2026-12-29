import figures from "./finance.json";
import references from "./references.json";

// Scenario inputs, not measured business results. A commission is already net of the merchant's share.
export function getEstimate(title: string, override?: number) {
  if (!Object.hasOwn(figures, title)) return null;
  const x = figures[title as keyof typeof figures];
  const volume = override ?? x.volume;
  const total = x.price * volume;
  return {
    ...x,
    volume,
    total,
    unitsForGoal: Math.ceil((7000000 + x.fixed) / (x.price - x.cost)),
    breakEven: Math.ceil(x.fixed / (x.price - x.cost)),
    capital: x.setup + x.fixed + x.cost * x.batch,
    profit: total - x.cost * volume - x.fixed,
    links: x.sources.map((key) => references[key as keyof typeof references]),
  };
}
