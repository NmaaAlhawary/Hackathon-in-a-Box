"use client";
import { useState } from "react";
import { Team, HackathonPlan, HackathonInput } from "@/lib/types";
import { generateIdeaPrompt } from "@/lib/generator";
import { Users, RefreshCw, Sparkles, Award } from "lucide-react";
import AIIdeaGenerator from "@/components/AIIdeaGenerator";
import CertificateModal from "@/components/CertificateModal";
import { useLang } from "@/components/LanguageContext";
import { translations } from "@/lib/i18n";

interface Props {
  teams: Team[];
  plan: HackathonPlan;
  input: HackathonInput;
}

const SKILL_COLORS: Record<string, string> = {
  Beginner: "bg-green-600/20 text-green-300 border-green-700/40",
  Intermediate: "bg-yellow-600/20 text-yellow-300 border-yellow-700/40",
  Advanced: "bg-red-600/20 text-red-300 border-red-700/40",
};

export default function TeamsPanel({ teams, plan, input }: Props) {
  const { lang } = useLang();
  const t = translations[lang];
  const [ideaOverrides, setIdeaOverrides] = useState<Record<number, string>>({});
  const [certTeam, setCertTeam] = useState<Team | null>(null);

  function rerollIdea(team: Team) {
    const track = plan.tracks[Math.floor(Math.random() * plan.tracks.length)];
    const idea = generateIdeaPrompt(track, plan.theme);
    setIdeaOverrides((o) => ({ ...o, [team.id]: idea }));
  }

  return (
    <div className="space-y-4">
      {certTeam && (
        <CertificateModal team={certTeam} plan={plan} onClose={() => setCertTeam(null)} />
      )}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="section-title">{t.teams}</h2>
          <p className="section-sub">
            {teams.length} {t.teamsGenerated}{" "}
            {teams.reduce((acc, t2) => acc + t2.members.length, 0)} {t.participants2}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {teams.map((team) => (
          <div key={team.id} className="card space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                  style={{ background: "linear-gradient(135deg,#4f46e5,#7c3aed)" }}>
                  {team.id}
                </div>
                <h3 className="font-bold text-white text-lg">Team {team.name}</h3>
              </div>
              <span className="badge bg-gray-700 text-gray-300">
                <Users size={12} />
                {team.members.length}
              </span>
            </div>

            <div>
              <p className="label mb-2">{t.members}</p>
              <div className="grid grid-cols-2 gap-2">
                {team.members.map((m, i) => (
                  <div key={i} className="flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 min-w-0"
                    style={{ background: "rgba(15,23,42,0.8)", border: "1px solid rgba(99,102,241,0.12)" }}>
                    <div className="w-6 h-6 shrink-0 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{ background: "rgba(79,70,229,0.2)", color: "#a5b4fc" }}>
                      {m.name[0]}
                    </div>
                    <span className="text-sm text-gray-200 truncate">{m.name}</span>
                    <span className={"badge border text-xs shrink-0 " + (SKILL_COLORS[m.skill] ?? "bg-gray-600/20 text-gray-300")}>
                      {m.skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl p-3"
              style={{ background: "rgba(79,70,229,0.07)", border: "1px solid rgba(99,102,241,0.18)" }}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: "#818cf8" }}>
                  <Sparkles size={12} />
                  {t.ideaStarter}
                </div>
                <button onClick={() => rerollIdea(team)}
                  className="transition-colors text-gray-500 hover:text-indigo-400" title="Reroll idea">
                  <RefreshCw size={14} />
                </button>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                {ideaOverrides[team.id] ?? team.ideaPrompt}
              </p>
            </div>

            <AIIdeaGenerator team={team} plan={plan} input={input} />

            {/* Certificate button */}
            <button onClick={() => setCertTeam(team)}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold transition-all"
              style={{ border: "1px solid rgba(124,58,237,0.3)", background: "rgba(124,58,237,0.08)", color: "#c4b5fd" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(124,58,237,0.18)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(124,58,237,0.08)"; }}>
              <Award size={14} />
              {t.certificate}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
