"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "../Icons";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <SectionHeading index="05" title="Let's build something" kicker="contact" />
      <Reveal>
        <div className="glass rounded-3xl p-8 sm:p-12">
          <p className="max-w-2xl text-lg text-[#cfcfe0]">
            I&apos;m open to AI engineering and backend roles, remote or hybrid. The fastest way to reach me is email.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan via-violet to-pink px-6 py-3 font-medium text-ink"
            >
              <Mail className="h-4 w-4" /> {profile.email}
            </a>
            <button
              onClick={copy}
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-3 text-sm transition-colors hover:border-violet"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy email"}
            </button>
          </div>
          <div className="mt-8 flex gap-6 text-muted">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <LinkedinIcon className="h-5 w-5" /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <GithubIcon className="h-5 w-5" /> GitHub
            </a>
          </div>
        </div>
      </Reveal>
      <footer className="mt-20 flex flex-col items-center justify-between gap-2 border-t border-line pt-8 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="font-mono text-xs">Built with Next.js · WebGL fluid simulation</p>
      </footer>
    </section>
  );
}
