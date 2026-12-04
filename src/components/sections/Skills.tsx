import { BrainCircuit, Cloud, Database, Layout, Server, ShieldCheck } from "lucide-react";
import { skills } from "@/data/profile";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

const icons = [BrainCircuit, Server, Layout, Cloud, Database, ShieldCheck];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <SectionHeading index="02" title="Skills" kicker="toolkit" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={g.title} delay={i * 0.06}>
              <div className="glass glow-card h-full rounded-2xl p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="rounded-xl bg-gradient-to-br from-cyan/20 to-violet/20 p-2.5">
                    <Icon className="h-5 w-5 text-cyan" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold">{g.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-md border border-line bg-ink/60 px-2.5 py-1 font-mono text-xs text-[#d6d6e6]">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
