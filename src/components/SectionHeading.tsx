import Reveal from "./Reveal";

export default function SectionHeading({ index, title, kicker }: { index: string; title: string; kicker?: string }) {
  return (
    <Reveal className="mb-12">
      <p className="font-mono text-sm text-cyan">
        {index} <span className="text-muted">/</span> {kicker ?? title.toLowerCase()}
      </p>
      <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
    </Reveal>
  );
}
