"use client";
import { useState } from "react";
import { Team, HackathonPlan, HackathonInput } from "@/lib/types";
import { Sparkles, Loader2, RefreshCw, ChevronDown, ChevronUp, Zap, Code2 } from "lucide-react";

interface AIIdea {
  title: string;
  tagline: string;
  description: string;
  techStack: string[];
  track: string;
  difficulty: "Easy" | "Medium" | "Hard";
  wowFactor: string;
}

interface Props {
  team: Team;
  plan: HackathonPlan;
  input: HackathonInput;
}

const DIFFICULTY_COLORS: Record<string, string> = {
  Easy: "bg-green-600/20 text-green-300 border-green-700/40",
  Medium: "bg-yellow-600/20 text-yellow-300 border-yellow-700/40",
  Hard: "bg-red-600/20 text-red-300 border-red-700/40",
};

export default function AIIdeaGenerator({ team, plan, input }: Props) {
  const [ideas, setIdeas] = useState<AIIdea[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [genCount, setGenCount] = useState(0);

  async function generate() {
    setLoading(true);
    setError(null);
    setOpen(true);
    try {
      const res = await fetch("/api/generate-ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          theme: plan.theme,
          tracks: plan.tracks,
          teamName: team.name,
          participants: input.participants,
          duration: input.duration,
          domain: input.domain,
          learningGoals: input.learningGoals,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Unknown error");
      setIdeas(data.ideas);
      setGenCount((c) => c + 1);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="border border-purple-800/40 rounded-xl overflow-hidden">
      <button
        onClick={ideas.length ? () => setOpen((o) => !o) : generate}
        className="w-full flex items-center justify-between px-4 py-3 bg-purple-900/20 hover:bg-purple-900/30 transition-colors"
      >
        <div className="flex items-center gap-2 text-purple-300 text-sm font-semibold">
          <Sparkles size={14} />
          AI-Generated Ideas (Gemini)
          {genCount > 0 && (
            <span className="text-xs text-purple-500 font-normal">· gen #{genCount}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {ideas.length > 0 && !loading && (
            <button
              onClick={(e) => { e.stopPropagation(); generate(); }}
              className="flex items-center gap-1 text-xs text-purple-400 hover:text-white transition-colors border border-purple-700/40 rounded-lg px-2 py-0.5"
            >
              <RefreshCw size={11} />
              New ideas
            </button>
          )}
          {loading ? (
            <Loader2 size={14} className="text-purple-400 animate-spin" />
          ) : open ? (
            <ChevronUp size={14} className="text-purple-400" />
          ) : (
            <ChevronDown size={14} className="text-purple-400" />
          )}
        </div>
      </button>

      {open && (
        <div className="p-4 space-y-4 bg-gray-900/60">
          {loading && (
            <div className="flex items-center gap-2 text-purple-300 text-sm py-2">
              <Loader2 size={14} className="animate-spin" />
              Gemini is thinking up fresh ideas...
            </div>
          )}

          {error && (
            <div className="text-red-400 text-sm bg-red-900/20 border border-red-800/40 rounded-lg p-3">
              {error}
            </div>
          )}

          {!loading && ideas.map((idea, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 border border-gray-700 space-y-3">
              {/* Header */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-bold text-white">{idea.title}</h4>
                  <p className="text-purple-300 text-xs font-medium italic mt-0.5">{idea.tagline}</p>
                </div>
                <div className="flex gap-1.5 shrink-0 flex-col items-end">
                  <span className={"badge border text-xs " + (DIFFICULTY_COLORS[idea.difficulty] ?? "bg-gray-600/20 text-gray-300")}>
                    {idea.difficulty}
                  </span>
                  <span className="badge bg-purple-600/20 text-purple-300 border border-purple-700/40 text-xs">
                    {idea.track}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-300 text-sm leading-relaxed">{idea.description}</p>

              {/* Wow factor */}
              <div className="flex items-start gap-2 bg-purple-900/20 rounded-lg px-3 py-2">
                <Zap size={13} className="text-purple-400 mt-0.5 shrink-0" />
                <p className="text-purple-200 text-xs leading-relaxed">{idea.wowFactor}</p>
              </div>

              {/* Tech stack */}
              <div className="flex items-center gap-2 flex-wrap">
                <Code2 size={12} className="text-gray-500" />
                {idea.techStack.map((t, j) => (
                  <span key={j} className="badge bg-gray-700 text-gray-300 text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
