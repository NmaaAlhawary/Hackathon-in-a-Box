"use client";
import { useState, useCallback } from "react";
import { Team, JudgingCriterion, Score } from "@/lib/types";
import { Trophy, Star } from "lucide-react";

interface Props {
  teams: Team[];
  criteria: JudgingCriterion[];
}

const MEDAL = ["🥇", "🥈", "🥉"];

export default function Leaderboard({ teams, criteria }: Props) {
  const [judgeId, setJudgeId] = useState("Judge 1");
  const [scores, setScores] = useState<Record<string, Record<string, number>>>({});
  // scores[judgeId][teamId-criterionName] = value

  const setScore = useCallback(
    (teamId: number, criterion: string, value: number) => {
      setScores((prev) => ({
        ...prev,
        [judgeId]: {
          ...(prev[judgeId] ?? {}),
          [`${teamId}-${criterion}`]: value,
        },
      }));
    },
    [judgeId]
  );

  function getScore(teamId: number, criterion: string): number {
    return scores[judgeId]?.[`${teamId}-${criterion}`] ?? 0;
  }

  function getTeamTotal(teamId: number): number {
    return criteria.reduce((sum, c) => {
      const raw = getScore(teamId, c.name);
      return sum + (raw * c.weight) / 100;
    }, 0);
  }

  const ranked = [...teams]
    .map((t) => ({ ...t, total: getTeamTotal(t.id) }))
    .sort((a, b) => b.total - a.total);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="section-title">Judge Scoring & Leaderboard</h2>
        <p className="section-sub">Score each team per criterion (0–10). Totals are weighted automatically.</p>
      </div>

      {/* Judge selector */}
      <div className="flex items-center gap-3 flex-wrap">
        <span className="text-sm text-gray-400 font-medium">Scoring as:</span>
        {["Judge 1", "Judge 2", "Judge 3"].map((j) => (
          <button
            key={j}
            onClick={() => setJudgeId(j)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
              judgeId === j
                ? "bg-brand-600 border-brand-500 text-white"
                : "bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500"
            }`}
          >
            {j}
          </button>
        ))}
      </div>

      {/* Scoring table */}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="text-left py-2 pr-4 text-gray-400 font-medium">Team</th>
              {criteria.map((c) => (
                <th key={c.name} className="text-center py-2 px-2 text-gray-400 font-medium">
                  {c.name}
                  <span className="block text-xs text-gray-600 font-normal">({c.weight}%)</span>
                </th>
              ))}
              <th className="text-center py-2 pl-4 text-gray-400 font-medium">Total</th>
            </tr>
          </thead>
          <tbody>
            {teams.map((team) => (
              <tr key={team.id} className="border-b border-gray-800 last:border-0">
                <td className="py-3 pr-4 font-medium text-white whitespace-nowrap">Team {team.name}</td>
                {criteria.map((c) => (
                  <td key={c.name} className="py-3 px-2 text-center">
                    <input
                      type="number"
                      min={0}
                      max={10}
                      step={0.5}
                      className="w-16 text-center bg-gray-800 border border-gray-700 rounded-lg px-2 py-1 text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                      value={getScore(team.id, c.name)}
                      onChange={(e) => setScore(team.id, c.name, parseFloat(e.target.value) || 0)}
                    />
                  </td>
                ))}
                <td className="py-3 pl-4 text-center font-bold text-brand-400">
                  {getTeamTotal(team.id).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Ranked leaderboard */}
      <div>
        <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
          <Trophy size={18} className="text-yellow-400" />
          Live Rankings
        </h3>
        <div className="space-y-2">
          {ranked.map((team, i) => (
            <div
              key={team.id}
              className={`flex items-center gap-4 rounded-xl px-4 py-3 border transition-all ${
                i === 0
                  ? "bg-yellow-900/20 border-yellow-700/40"
                  : i === 1
                  ? "bg-gray-700/20 border-gray-600/40"
                  : i === 2
                  ? "bg-amber-900/20 border-amber-700/40"
                  : "bg-gray-900 border-gray-800"
              }`}
            >
              <span className="text-2xl w-8 text-center">{MEDAL[i] ?? `#${i + 1}`}</span>
              <div className="flex-1">
                <p className="font-semibold text-white">Team {team.name}</p>
                <p className="text-xs text-gray-400">{team.members.length} members</p>
              </div>
              <div className="flex items-center gap-1 text-brand-400 font-bold text-lg">
                <Star size={16} className="text-brand-400" />
                {team.total.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
