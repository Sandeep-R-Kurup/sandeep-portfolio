import { profile, education } from "@/data/profile";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

export default function About() {
  const initials = profile.name.split(" ").map((p) => p[0]).slice(0, 2).join("");
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <SectionHeading index="01" title="About" />
      <div className="grid items-start gap-12 md:grid-cols-[280px_1fr]">
        <Reveal>
          <div className="relative mx-auto aspect-square w-56 overflow-hidden rounded-3xl border border-line bg-panel md:w-full">
            {profile.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center bg-gradient-to-br from-cyan/20 via-violet/20 to-pink/20 font-display text-6xl font-bold text-white/80">
                {initials}
              </div>
            )}
          </div>
        </Reveal>
        <div>
          {profile.about.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="mb-5 text-lg leading-relaxed text-[#cfcfe0]">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <p className="font-mono text-sm text-muted">
              {education.degree} · {education.school} · {education.year}
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {profile.stats.map((s, i) => (
              <Reveal key={s.label} delay={0.1 * i}>
                <div className="glass glow-card rounded-2xl p-5">
                  <div className="font-display text-3xl font-bold text-gradient">{s.value}</div>
                  <div className="mt-1 text-sm text-muted">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
