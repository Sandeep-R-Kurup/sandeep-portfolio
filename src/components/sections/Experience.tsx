import { experience } from "@/data/profile";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <SectionHeading index="03" title="Experience" kicker="where i've built" />
      <ol className="relative border-l border-line pl-8 sm:pl-10">
        <span aria-hidden="true" className="absolute -left-px top-0 h-full w-px bg-gradient-to-b from-cyan via-violet to-transparent" />
        {experience.filter((j) => !j.todo).map((job, i) => (
          <li key={job.company} className="relative mb-14 last:mb-0">
            <span aria-hidden="true" className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-violet bg-ink shadow-[0_0_16px_rgba(139,92,246,0.8)] sm:-left-[49px]" />
            <Reveal delay={i * 0.05}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl font-semibold">
                  {job.title} <span className="text-gradient">@ {job.company}</span>
                </h3>
                <span className="font-mono text-sm text-muted">{job.period}</span>
              </div>
              <p className="mt-1 text-sm text-muted">
                {job.org ? `${job.org} · ` : ""}
                {job.location}
              </p>
              <ul className="mt-4 space-y-2.5">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[#cfcfe0]">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2">
                {job.stack.map((s) => (
                  <li key={s} className="rounded-md bg-violet/10 px-2 py-0.5 font-mono text-xs text-violet">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
