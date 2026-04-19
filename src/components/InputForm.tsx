"use client";
import { useState } from "react";
import { HackathonInput } from "@/lib/types";
import { Zap, Loader2, Sparkles } from "lucide-react";
import { useLang } from "@/components/LanguageContext";
import { translations } from "@/lib/i18n";

const DOMAINS = ["AI", "Web", "Sustainability", "Healthcare", "FinTech", "EdTech", "Gaming", "IoT", "Other"];
const DURATIONS = ["8 hours", "12 hours", "24 hours", "36 hours", "48 hours", "72 hours", "1 week"];
const SKILL_OPTIONS = ["Beginner", "Intermediate", "Advanced"];

interface Props {
  onGenerate: (input: HackathonInput) => void;
  loading?: boolean;
}

export default function InputForm({ onGenerate, loading = false }: Props) {
  const { lang } = useLang();
  const t = translations[lang];
  const [form, setForm] = useState<HackathonInput>({
    participants: 30,
    skillLevels: ["Beginner", "Intermediate", "Advanced"],
    duration: "24 hours",
    domain: "AI",
    teamSize: 4,
    learningGoals: "",
  });

  function toggleSkill(skill: string) {
    setForm((f) => ({
      ...f,
      skillLevels: f.skillLevels.includes(skill)
        ? f.skillLevels.filter((s) => s !== skill)
        : [...f.skillLevels, skill],
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.skillLevels.length === 0) return alert("Select at least one skill level.");
    onGenerate(form);
  }

  return (
    <div className="sticky top-24 rounded-2xl overflow-hidden"
      style={{
        background: "linear-gradient(160deg,rgba(15,23,42,0.95) 0%,rgba(17,24,39,0.98) 100%)",
        border: "1px solid rgba(99,102,241,0.18)",
        boxShadow: "0 0 0 1px rgba(255,255,255,0.03) inset, 0 24px 48px -12px rgba(0,0,0,0.7), 0 0 80px -20px rgba(79,70,229,0.15)",
      }}>
      {/* Header stripe */}
      <div className="px-6 py-5 border-b" style={{ borderColor: "rgba(99,102,241,0.12)", background: "linear-gradient(90deg,rgba(79,70,229,0.08),rgba(124,58,237,0.08))" }}>
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl"
            style={{ background: "linear-gradient(135deg,#4f46e5,#7c3aed)", boxShadow: "0 0 16px rgba(79,70,229,0.4)" }}>
            <Sparkles size={15} className="text-white" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-tight">{t.setupTitle}</h2>
            <p className="text-xs mt-0.5" style={{ color: "#6366f1" }}>Powered by Gemini AI</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-5">
        {/* Row: Participants + Team Size */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">{t.participants}</label>
            <input type="number" min={2} max={500} className="input" value={form.participants}
              onChange={(e) => setForm({ ...form, participants: parseInt(e.target.value) || 2 })} />
          </div>
          <div>
            <label className="label">{t.teamSize}</label>
            <input type="number" min={1} max={10} className="input" value={form.teamSize}
              onChange={(e) => setForm({ ...form, teamSize: parseInt(e.target.value) || 1 })} />
          </div>
        </div>

        {/* Duration */}
        <div>
          <label className="label">{t.duration}</label>
          <select className="input" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })}>
            {DURATIONS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        {/* Domain */}
        <div>
          <label className="label">{t.domain}</label>
          <select className="input" value={form.domain} onChange={(e) => setForm({ ...form, domain: e.target.value })}>
            {DOMAINS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        {/* Skill Levels */}
        <div>
          <label className="label">{t.skillLevels}</label>
          <div className="flex flex-wrap gap-2 mt-1">
            {SKILL_OPTIONS.map((skill) => {
              const active = form.skillLevels.includes(skill);
              return (
                <button key={skill} type="button" onClick={() => toggleSkill(skill)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all"
                  style={active
                    ? { background: "linear-gradient(135deg,rgba(79,70,229,0.3),rgba(124,58,237,0.3))", borderColor: "rgba(99,102,241,0.5)", color: "#a5b4fc" }
                    : { background: "rgba(15,23,42,0.6)", borderColor: "rgba(99,102,241,0.15)", color: "#475569" }}>
                  {skill}
                </button>
              );
            })}
          </div>
        </div>

        {/* Problem */}
        <div>
          <label className="label">{t.problemLabel}</label>
          <textarea className="input resize-none h-24" placeholder={t.problemPlaceholder}
            value={form.learningGoals}
            onChange={(e) => setForm({ ...form, learningGoals: e.target.value })} />
          <p className="text-xs mt-1.5 leading-relaxed" style={{ color: "#475569" }}>{t.problemHint}</p>
        </div>

        {/* Submit */}
        <button type="submit" disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all"
          style={{
            background: loading ? "rgba(79,70,229,0.4)" : "linear-gradient(135deg,#4f46e5,#7c3aed)",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: loading ? "none" : "0 4px 20px rgba(79,70,229,0.4), 0 0 0 1px rgba(255,255,255,0.05) inset",
            cursor: loading ? "not-allowed" : "pointer",
          }}>
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Zap size={16} />}
          {loading ? t.generating : t.generate}
        </button>
      </form>
    </div>
  );
}
