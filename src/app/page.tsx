"use client";
import { useState } from "react";
import InputForm from "@/components/InputForm";
import HackathonOverview from "@/components/HackathonOverview";
import TeamsPanel from "@/components/TeamsPanel";
import Leaderboard from "@/components/Leaderboard";
import ExportPanel from "@/components/ExportPanel";
import { HackathonInput, HackathonPlan, Team } from "@/lib/types";
import { generateHackathonPlan, generateTeams } from "@/lib/generator";
import { Trophy, Users, LayoutDashboard, Download, Zap, Loader2, Globe } from "lucide-react";
import { useLang } from "@/components/LanguageContext";
import { translations } from "@/lib/i18n";

type Tab = "overview" | "teams" | "leaderboard" | "export";

export default function Home() {
  const { lang, toggleLang } = useLang();
  const t = translations[lang];
  const [input, setInput] = useState<HackathonInput | null>(null);
  const [plan, setPlan] = useState<HackathonPlan | null>(null);
  const [teams, setTeams] = useState<Team[]>([]);
  const [tab, setTab] = useState<Tab>("overview");
  const [generating, setGenerating] = useState(false);

  async function handleGenerate(data: HackathonInput) {
    setGenerating(true);
    setTab("overview");

    // Start with a deterministic plan immediately for teams
    const staticPlan = generateHackathonPlan(data);

    try {
      // Call Gemini to get a vivid AI-generated hackathon plan
      const res = await fetch("/api/generate-hackathon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang }),
      });
      const json = await res.json();
      if (res.ok && json.plan) {
        const aiPlan = json.plan as HackathonPlan;
        // Merge: use AI content but keep deterministic timeline & judging as fallback
        const merged: HackathonPlan = {
          ...staticPlan,
          name: aiPlan.name ?? staticPlan.name,
          theme: aiPlan.theme ?? staticPlan.theme,
          description: aiPlan.description ?? staticPlan.description,
          tracks: aiPlan.tracks?.length ? aiPlan.tracks : staticPlan.tracks,
          rules: aiPlan.rules?.length ? aiPlan.rules : staticPlan.rules,
          surpriseConstraint: aiPlan.surpriseConstraint ?? staticPlan.surpriseConstraint,
          // keep static timeline & judging criteria
        };
        const t = generateTeams(data.participants, data.teamSize, data.skillLevels, merged);
        setInput(data);
        setPlan(merged);
        setTeams(t);
      } else {
        throw new Error(json.error ?? "AI failed");
      }
    } catch {
      // Fallback to static plan if Gemini fails
      const t = generateTeams(data.participants, data.teamSize, data.skillLevels, staticPlan);
      setInput(data);
      setPlan(staticPlan);
      setTeams(t);
    } finally {
      setGenerating(false);
    }
  }

  const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: t.overview, icon: <LayoutDashboard size={16} /> },
    { id: "teams", label: t.teams, icon: <Users size={16} /> },
    { id: "leaderboard", label: t.leaderboard, icon: <Trophy size={16} /> },
    { id: "export", label: t.export, icon: <Download size={16} /> },
  ];

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-indigo-900/30"
        style={{ background: "rgba(2,8,23,0.85)", backdropFilter: "blur(20px)" }}>
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl overflow-hidden"
              style={{ background: "linear-gradient(135deg,#4f46e5,#7c3aed)", boxShadow: "0 0 20px rgba(79,70,229,0.5)" }}>
              <Zap size={20} className="text-white" />
              <div className="absolute inset-0 rounded-2xl" style={{ background: "linear-gradient(135deg,rgba(255,255,255,0.15),transparent)" }} />
            </div>
            <div>
              <h1 className="text-base font-extrabold text-white leading-none tracking-tight">{t.appName}</h1>
              <p className="text-xs mt-0.5" style={{ color: "#6366f1" }}>{t.appSub}</p>
            </div>
          </div>

          {/* Right: status chip + lang toggle */}
          <div className="flex items-center gap-3">
            {plan && !generating && (
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                style={{ background: "rgba(79,70,229,0.15)", border: "1px solid rgba(99,102,241,0.25)", color: "#a5b4fc" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                {plan.name}
              </div>
            )}
            <button onClick={toggleLang}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-semibold transition-all"
              style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(99,102,241,0.2)", color: "#94a3b8" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = "#f1f5f9"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(99,102,241,0.4)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = "#94a3b8"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(99,102,241,0.2)"; }}>
              <Globe size={14} />
              {t.langToggle}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 items-start">
        {/* Sidebar */}
        <aside>
          <InputForm onGenerate={handleGenerate} loading={generating} />
        </aside>

        {/* Main panel */}
        <section>
          {generating ? (
            <div className="flex flex-col items-center justify-center min-h-[500px] text-center gap-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-3xl flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg,rgba(79,70,229,0.2),rgba(124,58,237,0.2))", border: "1px solid rgba(99,102,241,0.3)" }}>
                  <Loader2 size={40} className="text-indigo-400 animate-spin" />
                </div>
                <div className="absolute inset-0 rounded-3xl animate-ping opacity-20"
                  style={{ background: "rgba(79,70,229,0.3)" }} />
              </div>
              <div>
                <h2 className="text-3xl font-extrabold text-white mb-2 tracking-tight">{t.geminiTitle}</h2>
                <p className="text-slate-400 max-w-md mx-auto leading-relaxed">{t.geminiSub}</p>
              </div>
              <div className="flex gap-2">
                {["Theme", "Tracks", "Teams", "Rules"].map((s, i) => (
                  <div key={s} className="px-3 py-1 rounded-full text-xs font-medium animate-pulse"
                    style={{ background: "rgba(79,70,229,0.15)", color: "#818cf8", border: "1px solid rgba(99,102,241,0.2)", animationDelay: `${i * 0.2}s` }}>
                    {s}
                  </div>
                ))}
              </div>
            </div>
          ) : !plan ? (
            <div className="flex flex-col items-center justify-center min-h-[500px] text-center gap-6">
              {/* Hero illustration */}
              <div className="relative w-28 h-28">
                <div className="absolute inset-0 rounded-3xl"
                  style={{ background: "linear-gradient(135deg,rgba(79,70,229,0.15),rgba(124,58,237,0.15))", border: "1px solid rgba(99,102,241,0.2)" }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Zap size={48} className="text-indigo-400" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-indigo-500 animate-bounce" />
                <div className="absolute -bottom-1 -left-1 w-3 h-3 rounded-full bg-violet-500 animate-bounce" style={{ animationDelay: "0.3s" }} />
              </div>
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight mb-3"
                  style={{ background: "linear-gradient(135deg,#f8fafc,#a5b4fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  {t.readyTitle}
                </h2>
                <p className="text-slate-400 max-w-md mx-auto leading-relaxed">{t.readySub}</p>
              </div>
              {/* Feature chips */}
              <div className="flex flex-wrap justify-center gap-2 max-w-sm">
                {["AI-Powered", "Problem-First", "Full Roadmap", "Team Builder", "Certificate"].map(f => (
                  <span key={f} className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{ background: "rgba(79,70,229,0.12)", border: "1px solid rgba(99,102,241,0.2)", color: "#818cf8" }}>
                    {f}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Tab bar */}
              <div className="flex gap-1 p-1 mb-6 rounded-2xl w-fit"
                style={{ background: "rgba(15,23,42,0.8)", border: "1px solid rgba(99,102,241,0.15)", backdropFilter: "blur(12px)" }}>
                {TABS.map((tb) => (
                  <button
                    key={tb.id}
                    onClick={() => setTab(tb.id)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                    style={tab === tb.id
                      ? { background: "linear-gradient(135deg,#4f46e5,#7c3aed)", color: "#fff", boxShadow: "0 4px 12px rgba(79,70,229,0.4)" }
                      : { color: "#64748b" }}
                    onMouseEnter={e => { if (tab !== tb.id) (e.currentTarget as HTMLButtonElement).style.color = "#f1f5f9"; }}
                    onMouseLeave={e => { if (tab !== tb.id) (e.currentTarget as HTMLButtonElement).style.color = "#64748b"; }}
                  >
                    {tb.icon}
                    {tb.label}
                  </button>
                ))}
              </div>

              {tab === "overview" && <HackathonOverview plan={plan} input={input!} />}
              {tab === "teams" && <TeamsPanel teams={teams} plan={plan} input={input!} />}
              {tab === "leaderboard" && <Leaderboard teams={teams} criteria={plan.judgingCriteria} />}
              {tab === "export" && <ExportPanel plan={plan} teams={teams} input={input!} />}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
