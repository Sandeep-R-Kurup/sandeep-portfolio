"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { projects, type Project } from "@/data/profile";
import Diagram from "../Diagram";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

function Detail({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={p.title}
        className="glass max-h-[85svh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
          <button onClick={onClose} aria-label="Close" className="rounded-full border border-line p-2 text-muted hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>
        {p.diagram && (
          <div className="my-6 rounded-2xl border border-line bg-ink/70 p-4">
            <Diagram kind={p.diagram} />
          </div>
        )}
        <h4 className="font-mono text-xs uppercase tracking-widest text-cyan">Problem</h4>
        <p className="mt-2 text-[#cfcfe0]">{p.problem}</p>
        <h4 className="mt-6 font-mono text-xs uppercase tracking-widest text-cyan">Architecture</h4>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#cfcfe0]">
          {p.architecture.map((a) => <li key={a}>{a}</li>)}
        </ul>
        <h4 className="mt-6 font-mono text-xs uppercase tracking-widest text-cyan">Impact</h4>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#cfcfe0]">
          {p.impact.map((a) => <li key={a}>{a}</li>)}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <li key={s} className="rounded-md bg-violet/10 px-2 py-0.5 font-mono text-xs text-violet">{s}</li>
          ))}
        </ul>
        {p.links && (
          <div className="mt-6 flex gap-4">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-cyan hover:underline">
                {l.label} <ArrowUpRight className="h-4 w-4" />
              </a>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const visible = projects.filter((p) => !p.todo);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <SectionHeading index="04" title="Projects" kicker="case studies" />
      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <button
              onClick={() => setOpen(p)}
              className="glass glow-card group flex h-full w-full flex-col rounded-3xl p-6 text-left"
            >
              {p.diagram && (
                <div className="mb-5 rounded-2xl border border-line bg-ink/70 p-3">
                  <Diagram kind={p.diagram} />
                </div>
              )}
              <h3 className="flex items-center justify-between gap-3 font-display text-xl font-semibold">
                {p.title}
                <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" />
              </h3>
              <p className="mt-2 text-muted">{p.summary}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                {p.stack.slice(0, 5).map((s) => (
                  <li key={s} className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-[#d6d6e6]">{s}</li>
                ))}
              </ul>
            </button>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>{open && <Detail p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
