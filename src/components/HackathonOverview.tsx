"use client";

import { useState } from "react";
import type { HackathonInput, HackathonPlan } from "@/lib/types";
import {
  AlertTriangle,
  BookOpen,
  Clock,
  Cpu,
  Gavel,
  Layers,
  Lightbulb,
  ListChecks,
  Rocket,
  SearchX,
  Star,
  Target,
  Trophy,
  Users,
  Zap,
} from "lucide-react";

interface Props {
  plan: HackathonPlan;
  input: HackathonInput;
}

function Section({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="card space-y-4">
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <span className="text-indigo-400">{icon}</span>
        <h2 className="text-lg font-bold text-white">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function ExpandableCapability({
  capability,
}: {
  capability: HackathonPlan["capabilities"][number];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-700">
      <button
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between bg-slate-900/80 px-4 py-3 text-left"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
            {capability.number}
          </div>
          <span className="font-semibold text-white">{capability.name}</span>
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {open ? "Hide" : "Open"}
        </span>
      </button>

      {open && (
        <div className="space-y-4 bg-slate-950/70 px-4 py-4 text-sm text-slate-300">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-indigo-400">
              What it is
            </p>
            <p>{capability.what}</p>
          </div>

          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-indigo-400">
              Why it matters
            </p>
            <p>{capability.why}</p>
          </div>

          {capability.helps?.length ? (
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                What it helps you do
              </p>
              <ul className="space-y-1">
                {capability.helps.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-emerald-400">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {capability.examples?.length ? (
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                Examples
              </p>
              <div className="flex flex-wrap gap-2">
                {capability.examples.map((item) => (
                  <span
                    key={item}
                    className="badge border border-amber-700/40 bg-amber-600/10 text-amber-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {capability.outputs?.length ? (
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-fuchsia-400">
                Outputs
              </p>
              <div className="flex flex-wrap gap-2">
                {capability.outputs.map((item) => (
                  <span
                    key={item}
                    className="badge border border-fuchsia-700/40 bg-fuchsia-600/10 text-fuchsia-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

export default function HackathonOverview({ plan, input }: Props) {
  return (
    <div className="space-y-6">
      <section className="card space-y-4 border-indigo-800/40 bg-gradient-to-br from-indigo-950/70 via-slate-950 to-slate-900">
        <div className="flex flex-wrap gap-2">
          <span className="badge bg-slate-800 text-slate-200">
            <Users size={12} />
            {input.participants} participants
          </span>
          <span className="badge bg-slate-800 text-slate-200">
            <Clock size={12} />
            {input.duration}
          </span>
          <span className="badge bg-slate-800 text-slate-200">
            <Cpu size={12} />
            {input.domain}
          </span>
        </div>

        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">{plan.name}</h1>
          {plan.tagline ? (
            <p className="mt-1 text-sm italic text-indigo-200">{plan.tagline}</p>
          ) : null}
          <p className="mt-3 text-sm font-semibold text-indigo-300">{plan.theme}</p>
        </div>

        {plan.visionStatement ? (
          <div className="rounded-2xl border border-indigo-700/40 bg-indigo-900/20 px-4 py-3 text-sm font-semibold text-white">
            {plan.visionStatement}
          </div>
        ) : null}

        {plan.missionStatement ? (
          <div className="border-l-4 border-indigo-500 pl-4 text-sm font-semibold text-indigo-100">
            Mission: {plan.missionStatement}
          </div>
        ) : null}

        <p className="text-sm leading-relaxed text-slate-300">{plan.description}</p>
      </section>

      {plan.problemStatement ? (
        <Section icon={<AlertTriangle size={18} />} title="The Problem to Solve">
          <div className="rounded-2xl border border-rose-800/30 bg-rose-950/20 p-4">
            <p className="font-semibold text-rose-200">{plan.problemStatement.headline}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                <SearchX size={14} />
                Context
              </p>
              <p className="text-sm text-slate-300">{plan.problemStatement.context}</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-400">
                <Users size={14} />
                Impact
              </p>
              <p className="text-sm text-slate-300">{plan.problemStatement.impact}</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-yellow-400">
                <Target size={14} />
                Current Gap
              </p>
              <p className="text-sm text-slate-300">{plan.problemStatement.currentGap}</p>
            </div>
            <div className="rounded-2xl border border-indigo-700/30 bg-indigo-950/20 p-4">
              <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                <Rocket size={14} />
                Hackathon Answer
              </p>
              <p className="text-sm text-slate-300">{plan.problemStatement.hackathonAnswer}</p>
            </div>
          </div>
        </Section>
      ) : null}

      {plan.winningProjectCriteria?.length ? (
        <Section icon={<Star size={18} />} title="What a Winning Project Looks Like">
          <div className="space-y-2">
            {plan.winningProjectCriteria.map((criterion) => (
              <div
                key={criterion}
                className="flex gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3"
              >
                <span className="text-emerald-400">✓</span>
                <p className="text-sm text-slate-200">{criterion}</p>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {plan.capabilities?.length ? (
        <Section icon={<Layers size={18} />} title="Core Capabilities">
          <div className="space-y-3">
            {plan.capabilities.map((capability) => (
              <ExpandableCapability key={capability.number} capability={capability} />
            ))}
          </div>
        </Section>
      ) : null}

      <Section icon={<Lightbulb size={18} />} title="Challenge Tracks">
        <div className="grid gap-4 md:grid-cols-3">
          {plan.tracks.map((track) => (
            <div
              key={track.name}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4"
            >
              <h3 className="font-semibold text-white">{track.name}</h3>
              <p className="mt-2 text-sm text-slate-400">{track.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {track.exampleIdeas.map((idea) => (
                  <span key={idea} className="badge bg-indigo-600/10 text-indigo-200">
                    {idea}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {plan.timeline?.length ? (
        <Section icon={<Clock size={18} />} title="Timeline">
          <div className="space-y-3">
            {plan.timeline.map((item) => (
              <div
                key={`${item.time}-${item.activity}`}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                  {item.time}
                </p>
                <p className="mt-1 font-semibold text-white">{item.activity}</p>
                <p className="mt-1 text-sm text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {plan.rules?.length ? (
        <Section icon={<ListChecks size={18} />} title="Rules">
          <ul className="space-y-2">
            {plan.rules.map((rule) => (
              <li key={rule} className="flex gap-2 text-sm text-slate-300">
                <span className="text-indigo-400">•</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {plan.judgingCriteria?.length ? (
        <Section icon={<Gavel size={18} />} title="Judging Criteria">
          <div className="grid gap-4 md:grid-cols-2">
            {plan.judgingCriteria.map((criterion) => (
              <div
                key={criterion.name}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-white">{criterion.name}</p>
                  <span className="badge bg-emerald-600/10 text-emerald-200">
                    {criterion.weight}%
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-400">{criterion.description}</p>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {plan.awards?.length ? (
        <Section icon={<Trophy size={18} />} title="Awards">
          <div className="grid gap-4 md:grid-cols-2">
            {plan.awards.map((award) => (
              <div
                key={award.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4"
              >
                <p className="font-semibold text-white">{award.title}</p>
                <p className="mt-1 text-sm text-slate-400">{award.description}</p>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      <Section icon={<BookOpen size={18} />} title="Learning Goals">
        <p className="text-sm leading-relaxed text-slate-300">{input.learningGoals}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {input.skillLevels.map((skill) => (
            <span key={skill} className="badge bg-indigo-600/10 text-indigo-200">
              {skill}
            </span>
          ))}
        </div>
      </Section>

      {plan.finalStandard ? (
        <section className="card border-indigo-700/40 bg-indigo-950/20">
          <div className="flex gap-3">
            <Zap size={18} className="mt-0.5 shrink-0 text-indigo-300" />
            <div>
              <p className="font-semibold text-indigo-200">Final Standard</p>
              <p className="mt-1 text-sm italic leading-relaxed text-slate-300">
                {plan.finalStandard}
              </p>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
