"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "../Icons";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}[]#*";

function useScramble(text: string, enabled: boolean) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const total = text.length * 3;
    const id = setInterval(() => {
      frame++;
      setOut(
        text
          .split("")
          .map((c, i) => (c === " " || i < frame / 3 ? c : CHARS[Math.floor(Math.random() * CHARS.length)]))
          .join("")
      );
      if (frame >= total) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
  }, [text, enabled]);
  return out;
}

export default function Hero() {
  const reduce = useReducedMotion();
  const role = useScramble(profile.role, !reduce);

  return (
    <section id="top" className="relative flex min-h-svh items-center pt-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-panel/60 px-3 py-1 font-mono text-xs text-muted"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
          Open to opportunities<span className="hidden sm:inline"> · {profile.location}</span>
        </motion.p>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl"
        >
          {profile.name}
          <br />
          <span className="text-gradient" aria-label={profile.role}>
            {role}
          </span>
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 max-w-2xl text-lg text-muted sm:text-xl"
        >
          {profile.tagline} LangChain &amp; LangGraph agents, RAG, and production APIs on Node.js, FastAPI and Spring
          Boot, deployed on AWS with Terraform.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan via-violet to-pink px-6 py-3 font-medium text-ink transition-transform hover:scale-[1.03]"
          >
            View work <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-medium transition-colors hover:border-violet"
          >
            <Download className="h-4 w-4" /> Download resume
          </a>
          <div className="ml-1 flex gap-3">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-line p-3 text-muted transition-colors hover:text-white">
              <GithubIcon className="h-5 w-5" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-line p-3 text-muted transition-colors hover:text-white">
              <LinkedinIcon className="h-5 w-5" />
            </a>
          </div>
        </motion.div>

        <p className="mt-16 hidden font-mono text-xs text-muted md:block" aria-hidden="true">
          ↖ move your cursor, the background is a live fluid simulation
        </p>
      </div>
    </section>
  );
}
