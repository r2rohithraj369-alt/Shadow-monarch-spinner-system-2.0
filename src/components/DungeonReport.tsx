import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, Skull, ShieldAlert, Award, Star, 
  Zap, Trash2, HelpCircle, Trophy, Sparkles, ChevronRight,
  Info 
} from "lucide-react";
import { DungeonRecord, SkillItem } from "../types";
import { playSystemClick, playSystemDing, playSystemError, playPortalSwoosh } from "../utils/audio";

interface DungeonReportProps {
  pastDungeons: DungeonRecord[];
  skills: SkillItem[];
  onAddDungeonRecord: (record: Omit<DungeonRecord, "id" | "timestamp" | "threatEliminationScore" | "aiDebrief"> & {
    threatEliminationScore: number;
    aiDebrief: string;
    wicketsBreakdown?: Array<{ skillId: string; skillName: string; dismissalType: string; batsmanThreat: string }>;
    boundariesBreakdown?: Array<{ skillId: string; skillName: string; scoreType: "4" | "6"; strokeType: string; rootCause: string; direction: string }>;
    pressureResilienceLevel?: string;
    isMvp?: boolean;
  }) => void;
  onDeleteDungeonRecord: (id: string) => void;
  isEvaluating: boolean;
  activeAuraUnlocked: string;
}

export default function DungeonReport({
  pastDungeons = [],
  skills = [],
  onAddDungeonRecord,
  onDeleteDungeonRecord,
  isEvaluating,
  activeAuraUnlocked,
}: DungeonReportProps) {
  const [matchName, setMatchName] = useState("");
  const [rank, setRank] = useState<"E" | "D" | "C" | "B" | "A" | "S">("B");
  const [overs, setOvers] = useState(4);
  const [runs, setRuns] = useState(22);
  const [dotBalls, setDotBalls] = useState(12);
  const [showLogForm, setShowLogForm] = useState(false);

  // Pressure moment level state
  const [pressureLevel, setPressureLevel] = useState<"NO" | "LOW" | "MEDIUM" | "HIGH" | "EXTREME">("MEDIUM");
  const [isMvp, setIsMvp] = useState(false);

  // Nested collections entered on the fly
  interface WicketInput {
    skillId: string;
    dismissalType: string;
    batsmanThreat: "F" | "E" | "D" | "C" | "B" | "A" | "S";
  }

  interface BoundaryInput {
    skillId: string;
    scoreType: "4" | "6";
    strokeType: string;
    rootCause: string;
    direction: string;
  }

  const [wicketsInMatch, setWicketsInMatch] = useState<WicketInput[]>([]);
  const [boundariesInMatch, setBoundariesInMatch] = useState<BoundaryInput[]>([]);

  // Input states for single wicket/boundary entry item
  const [selectedWktSkillId, setSelectedWktSkillId] = useState<string>(skills[0]?.id || "");
  const [wktDismissType, setWktDismissType] = useState<string>("Bowled");
  const [wktThreat, setWktThreat] = useState<"F" | "E" | "D" | "C" | "B" | "A" | "S">("B");

  const [selectedBndSkillId, setSelectedBndSkillId] = useState<string>(skills[0]?.id || "");
  const [bndType, setBndType] = useState<"4" | "6">("4");
  const [bndStroke, setBndStroke] = useState<string>("Drive");
  const [bndCause, setBndCause] = useState<string>("Short Ball");
  const [bndDirection, setBndDirection] = useState<string>("long off");

  const handleAddWicketItem = () => {
    playSystemClick();
    if (!selectedWktSkillId) return;
    setWicketsInMatch([
      ...wicketsInMatch,
      { skillId: selectedWktSkillId, dismissalType: wktDismissType, batsmanThreat: wktThreat }
    ]);
  };

  const handleRemoveWicketItem = (idx: number) => {
    playSystemClick();
    setWicketsInMatch(wicketsInMatch.filter((_, i) => i !== idx));
  };

  const handleAddBoundaryItem = () => {
    playSystemClick();
    if (!selectedBndSkillId) return;
    setBoundariesInMatch([
      ...boundariesInMatch,
      { skillId: selectedBndSkillId, scoreType: bndType, strokeType: bndStroke, rootCause: bndCause, direction: bndDirection }
    ]);
  };

  const handleRemoveBoundaryItem = (idx: number) => {
    playSystemClick();
    setBoundariesInMatch(boundariesInMatch.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matchName.trim()) return;

    playSystemClick();

    // DYNAMIC THREAT ELIMINATION FORMULA CALCULATION
    const activeEconomy = Number((runs / overs).toFixed(2)) || 5.5;
    
    // Wickets and Dots represent strong points
    const wicketsCount = wicketsInMatch.length;
    const dotPercentage = Math.round((dotBalls / (overs * 6)) * 100) || 30;

    let baseScore = 60;
    // Economy factor: lower is better. Target is 6.0 econ.
    const econMultiplier = Math.max(100 - (activeEconomy * 7), 5);
    // Wicket score addition: high threat batsman gives bonus!
    let wicketPower = wicketsCount * 12;
    wicketsInMatch.forEach(w => {
      if (w.batsmanThreat === "S" || w.batsmanThreat === "A") wicketPower += 5; // Elite batsman premium
    });

    // Penalties for boundaries
    const boundaryPenalty = boundariesInMatch.length * 4;

    // Pressure multiplier
    let pressureBonus = 0;
    if (pressureLevel === "EXTREME") pressureBonus = 12;
    else if (pressureLevel === "HIGH") pressureBonus = 6;

    // MVP booster
    const mvpBonus = isMvp ? 10 : 0;

    let calculatedThreatElim = Math.round((econMultiplier * 0.35) + (dotPercentage * 0.25) + wicketPower - boundaryPenalty + pressureBonus + mvpBonus + 25);
    calculatedThreatElim = Math.min(Math.max(calculatedThreatElim, 12), 99);

    // AI Debrief compilation
    let selectedWktSkillStr = wicketsInMatch.map(w => skills.find(s => s.id === w.skillId)?.name || "variation").join(", ");
    let debriefText = `Dungeon threat rank: ${rank}-Rank. Threat neutralized successfully with a ${calculatedThreatElim}% security rating. `;
    if (wicketsCount > 0) {
      debriefText += `Logged ${wicketsCount} lethal Skill Takedowns using ${selectedWktSkillStr} variations. `;
    } else {
      debriefText += "Zero key wickets registered during the spell, less striker containment. ";
    }
    if (boundariesInMatch.length > 2) {
      debriefText += `conceded ${boundariesInMatch.length} boundaries. Root causes trace back to length overpitches and high short ball rates. System recommends Slider drills immediately.`;
    } else {
      debriefText += "Impeccable execution to restrict boundary releases. Target tracking matrix is fully secure.";
    }

    onAddDungeonRecord({
      matchName,
      rank,
      overs,
      runs,
      wickets: wicketsCount,
      economy: activeEconomy,
      dotBalls,
      boundaries: boundariesInMatch.length,
      dismissalType: wicketsInMatch[0]?.dismissalType || "Dot Containment",
      threatEliminationScore: calculatedThreatElim,
      aiDebrief: debriefText,
      wicketsBreakdown: wicketsInMatch.map(w => ({
        skillId: w.skillId,
        skillName: skills.find(s => s.id === w.skillId)?.name || "Leggy",
        dismissalType: w.dismissalType,
        batsmanThreat: w.batsmanThreat
      })),
      boundariesBreakdown: boundariesInMatch.map(b => ({
        skillId: b.skillId,
        skillName: skills.find(s => s.id === b.skillId)?.name || "Leggy",
        scoreType: b.scoreType,
        strokeType: b.strokeType,
        rootCause: b.rootCause,
        direction: b.direction
      })),
      pressureResilienceLevel: pressureLevel,
      isMvp
    });

    // Reset controls
    setMatchName("");
    setWicketsInMatch([]);
    setBoundariesInMatch([]);
    setIsMvp(false);
    setShowLogForm(false);
    playSystemDing();
  };

  // AI Weakness identification scanner (e.g. if high ratio of conceded boundaries are due to dragging down short balls of a specific skill)
  const getAIWeaknessAlert = () => {
    const recordsWithBoundaries = pastDungeons.filter(d => d.boundariesBreakdown && d.boundariesBreakdown.length > 0);
    if (recordsWithBoundaries.length === 0) return null;

    // Accrue boundaries by skill and cause
    const skillCauseCount: Record<string, { total: number; shortBall: number }> = {};
    recordsWithBoundaries.forEach(rec => {
      (rec.boundariesBreakdown || []).forEach(b => {
        if (!skillCauseCount[b.skillName]) {
          skillCauseCount[b.skillName] = { total: 0, shortBall: 0 };
        }
        skillCauseCount[b.skillName].total += 1;
        if (b.rootCause === "Short Ball") {
          skillCauseCount[b.skillName].shortBall += 1;
        }
      });
    });

    // Investigate if there's any critical threshold breached (>60% boundaries on Short Ball of a skill)
    for (const [skillName, stats] of Object.entries(skillCauseCount)) {
      const ratio = stats.shortBall / stats.total;
      if (stats.total >= 3 && ratio >= 0.6) {
        return {
          skillName,
          percentage: Math.round(ratio * 100),
          allCount: stats.total,
          rectificationQuest: `EMERGENCY DIRECTIVE: Slider Rectification Session is automatically requested due to unsafe length triggers.`
        };
      }
    }
    return null;
  };

  const activeWeaknessAlert = getAIWeaknessAlert();

  const getRankColor = (rnk: string) => {
    switch (rnk) {
      case "S":
        return "text-[#FFD700] border-[#FFD700]/30 shadow-[0_0_8px_rgba(255,215,0,0.3)] font-black";
      case "A":
        return "text-[#FF2B2B] border-[#FF2B2B]/30 shadow-[0_0_8px_rgba(255,43,43,0.35)] font-bold";
      case "B":
        return "text-[#7B2FFF] border-[#7B2FFF]/30 shadow-[0_0_8px_rgba(123,47,255,0.3)] font-bold";
      case "C":
        return "text-[#00D9FF] border-[#00D9FF]/30 font-bold";
      default:
        return "text-gray-405 border-gray-900";
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 bg-[#0c0c0c]/90 rounded-2xl border border-red-500/10 shadow-[0_4px_30px_rgba(0,0,0,0.6)] backdrop-blur-md relative overflow-hidden">
      
      {/* Laser threat indicator top beam */}
      <div className="absolute top-0 inset-x-0 h-[2.5px] bg-red-600 shadow-[0_0_12px_#FF2B2B]" />

      {/* LEFT FORM/ENTRY CONSOLE */}
      <div className="lg:col-span-6 flex flex-col gap-4">
        <div className="flex items-center justify-between pb-3 border-b border-gray-900">
          <div>
            <h3 className="text-sm font-bold font-mono tracking-wider text-[#FF2B2B] flex items-center gap-2">
              <Skull className="w-4 h-4 animate-pulse text-red-500" /> BATTLE DIRECTORIES
            </h3>
            <span className="text-[10px] text-gray-500 font-mono">MATCH TELEMETRY RECONSTRUCTS</span>
          </div>

          <button
            onClick={() => { playSystemClick(); setShowLogForm(!showLogForm); }}
            className="text-xs font-mono font-bold text-cyan-400 hover:text-white flex items-center gap-1.5 transition uppercase cursor-pointer"
          >
            {showLogForm ? "CLOSE LOG PANEL" : "LOG NEW MATCH DUNGEON"}
          </button>
        </div>

        {/* LOG FORM CONSOLE */}
        <AnimatePresence>
          {(showLogForm || pastDungeons.length === 0) && (
            <motion.form
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              onSubmit={handleSubmit}
              className="p-4 bg-[#141414]/95 border border-red-500/20 rounded-xl space-y-4 overflow-hidden"
            >
              <h4 className="text-xs font-bold font-mono text-cyan-400 uppercase tracking-widest">RECORD MATCH TELEMETRY</h4>

              <div>
                <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">Dungeon / Match Name Identifier</label>
                <input
                  type="text"
                  placeholder="e.g. Selection Match - Challengers Cup"
                  required
                  value={matchName}
                  onChange={(e) => setMatchName(e.target.value)}
                  className="w-full bg-black/60 border border-gray-900 rounded px-2.5 py-1.5 text-xs text-white placeholder-gray-700 focus:outline-none focus:border-[#FF2B2B]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div>
                  <label className="block text-[9px] text-gray-400 uppercase mb-1">Combat Level (Threat Rank)</label>
                  <select
                    value={rank}
                    onChange={(e) => setRank(e.target.value as any)}
                    className="w-full bg-black border border-gray-900 rounded px-2.5 py-1.5 text-xs text-cyan-400 focus:outline-none"
                  >
                    <option value="S">S-RANK (Elite Team)</option>
                    <option value="A">A-RANK (First Division)</option>
                    <option value="B">B-RANK (Club Match)</option>
                    <option value="C">C-RANK (Friendly Spell)</option>
                    <option value="D">D-RANK (Academy Drill)</option>
                    <option value="E">E-RANK (Solo Practice)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] text-gray-400 uppercase mb-1">Situational Stress Threshold</label>
                  <select
                    value={pressureLevel}
                    onChange={(e) => setPressureLevel(e.target.value as any)}
                    className="w-full bg-black border border-gray-900 rounded px-2.5 py-1.5 text-xs text-yellow-405 text-yellow-500 focus:outline-none"
                  >
                    <option value="NO">NO PRESSURE (1.0x)</option>
                    <option value="LOW">LOW PRESSURE (1.1x)</option>
                    <option value="MEDIUM">MEDIUM (1.2x)</option>
                    <option value="HIGH">HIGH CONTEXT (1.6x)</option>
                    <option value="EXTREME">EXTREME CLUTCH (2.5x Reward/Ruin)</option>
                  </select>
                </div>
              </div>

              {/* Spell Metrics */}
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>
                  <label className="block text-[9px] font-mono text-gray-500 uppercase mb-1">Overs bowled</label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    required
                    value={overs}
                    onChange={(e) => setOvers(Number(e.target.value))}
                    className="w-full bg-black border border-gray-900 rounded px-2 py-1 text-center text-white"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-mono text-gray-500 uppercase mb-1">Runs Conceded</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={runs}
                    onChange={(e) => setRuns(Number(e.target.value))}
                    className="w-full bg-black border border-gray-900 rounded px-2 py-1 text-center text-white"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-mono text-gray-500 uppercase mb-1">Dot Balls Bowled</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={dotBalls}
                    onChange={(e) => setDotBalls(Number(e.target.value))}
                    className="w-full bg-black border border-gray-900 rounded px-2 py-1 text-center text-white"
                  />
                </div>
              </div>

              {/* MVP check */}
              <div className="flex items-center gap-2 bg-black/40 p-2 border border-gray-950 rounded">
                <input
                  type="checkbox"
                  id="mvp-toggle"
                  checked={isMvp}
                  onChange={(e) => { playSystemClick(); setIsMvp(e.target.checked); }}
                  className="w-4 h-4 cursor-pointer accent-[#FFD700]"
                />
                <label htmlFor="mvp-toggle" className="text-[10px] font-mono text-yellow-405 text-yellow-400 font-bold uppercase tracking-wider cursor-pointer">
                  PROVEN PLAYER OF THE BATTLE (MVP BONUS TRIGGER)
                </label>
              </div>

              {/* NESTED BUILDER Section 1: Skill Takedowns (Wickets) */}
              <div className="border border-gray-900 rounded p-3 bg-black/40 space-y-2">
                <span className="text-[10px] font-mono text-green-400 font-bold uppercase tracking-wider block">
                  🛡️ LOG TAKEDOWNS (WICKETS BREAKDOWN)
                </span>
                
                <div className="flex flex-wrap gap-2 items-end">
                  <div className="flex-1 min-w-[120px]">
                    <span className="text-[8px] font-mono text-gray-400 uppercase block mb-0.5">Skill Weapon Used</span>
                    <select
                      value={selectedWktSkillId}
                      onChange={(e) => setSelectedWktSkillId(e.target.value)}
                      className="bg-[#050505] border border-gray-950 rounded p-1 text-[10px] text-gray-300 w-full font-mono"
                    >
                      {skills.map(s => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex-1 min-w-[100px]">
                    <span className="text-[8px] font-mono text-gray-400 block mb-0.5">Dismissal Type</span>
                    <select
                      value={wktDismissType}
                      onChange={(e) => setWktDismissType(e.target.value)}
                      className="bg-[#050505] border border-gray-950 rounded p-1 text-[10px] text-gray-300 w-full font-mono"
                    >
                      <option value="Bowled">Bowled</option>
                      <option value="LBW">LBW</option>
                      <option value="Caught">Caught</option>
                      <option value="Stumped">Stumped</option>
                    </select>
                  </div>

                  <div>
                    <span className="text-[8px] font-mono text-gray-400 block mb-0.5">Batter Level</span>
                    <select
                      value={wktThreat}
                      onChange={(e) => setWktThreat(e.target.value as any)}
                      className="bg-[#050505] border border-gray-950 rounded p-1 text-[10px] text-yellow-400 font-mono w-12"
                    >
                      <option value="S">S</option>
                      <option value="A">A</option>
                      <option value="B">B</option>
                      <option value="C">C</option>
                      <option value="D">D</option>
                      <option value="E">E</option>
                      <option value="F">F</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddWicketItem}
                    className="px-2 py-1 bg-green-950 border border-green-500/30 rounded text-[10px] font-mono text-green-400 font-bold uppercase shrink-0 hover:bg-green-600 hover:text-white"
                  >
                    ADD
                  </button>
                </div>

                {/* Listing added wickets */}
                <div className="space-y-1 mt-1.5">
                  {wicketsInMatch.map((w, i) => (
                    <div key={i} className="flex justify-between items-center text-[10px] font-mono bg-black p-1.5 border border-gray-950 rounded">
                      <span>WKT {i+1}: <strong className="text-cyan-400 uppercase">{skills.find(s=>s.id===w.skillId)?.name}</strong> • {w.dismissalType} (Striker: {w.batsmanThreat}-Rank)</span>
                      <button type="button" onClick={() => handleRemoveWicketItem(i)} className="text-red-500 font-bold px-1 hover:text-white text-[9px]">REMOVE</button>
                    </div>
                  ))}
                </div>
              </div>

              {/* NESTED BUILDER Section 2: Conceded boundaries diagnostics */}
              <div className="border border-gray-900 rounded p-3 bg-black/40 space-y-2">
                <span className="text-[10px] font-mono text-[#FF2B2B] font-bold uppercase tracking-wider block">
                  💥 BOUNDARY ANALYSIS (PUNCHED DIAGNOSTIC ENTRYS)
                </span>

                <div className="flex flex-wrap gap-2 items-end">
                  <div className="flex-1 min-w-[100px]">
                    <span className="text-[8px] font-mono text-gray-400 block mb-0.5">Punched Skill</span>
                    <select
                      value={selectedBndSkillId}
                      onChange={(e) => setSelectedBndSkillId(e.target.value)}
                      className="bg-[#050505] border border-gray-950 rounded p-1 text-[10px] text-gray-400 w-full font-mono"
                    >
                      {skills.map(s => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="text-[8px] font-mono text-gray-400 block mb-0.5">Hits</span>
                    <select value={bndType} onChange={(e) => setBndType(e.target.value as any)} className="bg-black border border-gray-950 text-xs text-white p-1 rounded font-mono">
                      <option value="4">4 RUNS</option>
                      <option value="6">6 RUNS</option>
                    </select>
                  </div>

                  <div>
                    <span className="text-[8px] font-mono text-gray-400 block mb-0.5">Stroke type</span>
                    <select value={bndStroke} onChange={(e) => setBndStroke(e.target.value)} className="bg-black border border-gray-950 text-xs text-white p-1 rounded font-mono">
                      <option value="Drive">Drive</option>
                      <option value="Pull">Pull</option>
                      <option value="Cut">Cut</option>
                      <option value="Sweep">Sweep</option>
                    </select>
                  </div>

                  <div>
                    <span className="text-[8px] font-mono text-gray-400 block mb-0.5">Root Length Error</span>
                    <select value={bndCause} onChange={(e) => setBndCause(e.target.value)} className="bg-black border border-gray-950 text-xs text-white p-1 rounded font-mono">
                      <option value="Close Ball">Close Ball</option>
                      <option value="Just Short">Just Short</option>
                      <option value="Good Length">Good Length</option>
                      <option value="Short Ball">Short Ball</option>
                      <option value="Full Toss">Full Toss</option>
                    </select>
                  </div>

                  <div>
                    <span className="text-[8px] font-mono text-gray-400 block mb-0.5">Direction</span>
                    <select value={bndDirection} onChange={(e) => setBndDirection(e.target.value)} className="bg-black border border-gray-950 text-xs text-white p-1 rounded font-mono">
                      <option value="deep point">Deep Point</option>
                      <option value="deep extracovers">Deep Extra Covers</option>
                      <option value="deep sweeper covers">Deep Sweeper Covers</option>
                      <option value="deep country">Deep Country</option>
                      <option value="long off">Long Off</option>
                      <option value="long on">Long On</option>
                      <option value="deep mid wicket">Deep Mid Wicket</option>
                      <option value="deep square leg">Deep Square Leg</option>
                      <option value="deep fine leg">Deep Fine Leg</option>
                      <option value="deep third man">Deep Third Man</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddBoundaryItem}
                    className="px-2 py-1 bg-red-950 border border-red-500/30 rounded text-[10px] font-mono text-red-400 font-bold uppercase shrink-0 hover:bg-red-600 hover:text-white"
                  >
                    ADD
                  </button>
                </div>

                {/* Listing added boundaries */}
                <div className="space-y-1 mt-1.5">
                  {boundariesInMatch.map((b, i) => (
                    <div key={i} className="flex justify-between items-center text-[10px] font-mono bg-black p-1.5 border border-gray-950 rounded">
                      <span>{b.scoreType === "4" ? "FOUR" : "SIX"}: <strong className="text-red-400 uppercase">{skills.find(s=>s.id===b.skillId)?.name}</strong> • {b.strokeType} to <span className="text-orange-400 font-bold capitalize">{b.direction}</span> trigger: <strong className="text-red-400 italic">{b.rootCause}</strong></span>
                      <button type="button" onClick={() => handleRemoveBoundaryItem(i)} className="text-red-500 font-bold px-1 hover:text-white text-[9px]">REMOVE</button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isEvaluating}
                className="w-full py-2.5 bg-gradient-to-r from-red-600 to-amber-700 hover:from-red-500 hover:to-amber-600 disabled:opacity-30 text-white font-mono text-xs font-black tracking-wider uppercase rounded shadow-[0_0_12px_rgba(255,43,43,0.2)] transition cursor-pointer"
              >
                {isEvaluating ? "SYSTEM RECONSTRUCTING THREAT..." : "SUBMIT FOR REAL-TIME DEBRIEF"}
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        {/* LIST OF HISTORICAL DUNGEON RECORDS */}
        <div className="space-y-2 pointer-events-auto max-h-[340px] overflow-y-auto pr-1">
          {pastDungeons.map((record) => (
            <div
              key={record.id}
              className="p-3 bg-black/60 border border-gray-950 hover:border-gray-900 rounded-xl flex items-center justify-between group transition-all"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`text-[9px] px-1.5 py-0.5 rounded border leading-none uppercase ${getRankColor(record.rank)}`}>
                    {record.rank}-RANK
                  </span>
                  <h5 className="text-xs font-bold font-sans text-gray-200 uppercase truncate max-w-[170px]">
                    {record.matchName}
                  </h5>
                </div>
                <div className="flex gap-3 text-[10px] font-mono text-gray-500">
                  <span>TAKEDOWNS: <strong className="text-green-400">{record.wickets}</strong></span>
                  <span>OVERS: {record.overs}</span>
                  <span>ECON: {record.economy}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="text-[8px] font-mono text-gray-500 block uppercase">THREAT RATIO</span>
                  <span className="text-xs font-bold font-mono text-[#FF2B2B]">
                    {record.threatEliminationScore}%
                  </span>
                </div>

                <button
                  onClick={() => onDeleteDungeonRecord(record.id)}
                  className="p-1 h-7 w-7 text-gray-600 hover:text-red-400 hover:bg-red-500/10 rounded border border-transparent hover:border-red-500/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT METRICS TELEMETRY PANELS */}
      <div className="lg:col-span-6 bg-[#111]/45 border border-gray-950 rounded-xl p-6 flex flex-col justify-between relative overflow-hidden">
        
        <div className="space-y-5">
          <div className="flex items-center justify-between border-b border-gray-900 pb-3 mb-2">
            <div>
              <span className="text-[10px] font-mono text-[#FF2B2B] uppercase tracking-wider font-bold">THREAT COMPILATION CONSOLE</span>
              <h4 className="text-sm font-bold text-white uppercase mt-0.5">ELIMINATION STAT DEBRIEF</h4>
            </div>
            {pastDungeons.length > 0 && (
              <span className="text-[9.5px] text-gray-500 font-mono italic">
                {pastDungeons[0].timestamp}
              </span>
            )}
          </div>

          {/* ⚠️ CRITICAL INTERVENING ACTIVE AI WEAKNESS ALERT */}
          {activeWeaknessAlert && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-3.5 bg-red-950/20 border-2 border-red-500/40 rounded-xl flex items-start gap-3 shadow-[0_0_15px_rgba(239,68,68,0.15)] animate-pulse"
            >
              <ShieldAlert className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="text-[9px] text-[#FF2B2B] uppercase font-mono font-black tracking-widest block">AI SHADOW WEAKNESS ALERT</span>
                <span className="text-[11px] font-bold text-gray-200 block">
                  Punched Short-Angle defect on "{activeWeaknessAlert.skillName}" !
                </span>
                <p className="text-[10px] text-gray-400 leading-relaxed font-sans">
                  {activeWeaknessAlert.percentage}% of conceded boundaries on this delivery come from dragging down Short length balls. The AI coach has requested an urgent stabilization Quest.
                </p>
                <span className="text-[9px] text-cyan-400 font-mono block font-bold leading-tight uppercase mt-1">
                  {activeWeaknessAlert.rectificationQuest}
                </span>
              </div>
            </motion.div>
          )}

          {pastDungeons.length > 0 ? (
            <div className="space-y-5">
              {/* Massive circular Score Gauge indicator */}
              <div className="flex items-center gap-5">
                <div className="w-24 h-24 rounded-full border-4 border-dashed border-[#FF2B2B]/60 p-1 flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-[#FF2B2B]/5 rounded-full animate-ping" />
                  <div className="text-center">
                    <span className="text-[9px] font-mono text-gray-500 block uppercase font-bold">THREAT</span>
                    <span className="text-3xl font-black font-mono text-[#FF2B2B] leading-none">
                      {pastDungeons[0].threatEliminationScore}
                    </span>
                    <span className="text-[8px] font-mono text-gray-450 block mt-0.5">ELIM %</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider block">
                    ACTIVE COMBAT AURA STATUS
                  </span>
                  <div className="text-xs font-sans font-black text-white flex items-center gap-1.5 uppercase">
                    <Zap className="text-yellow-400 w-4 h-4" />
                    {pastDungeons[0].isMvp ? "PLAYER OF THE BATTLE • PERFORMANCE XP BOOST (+200 XP)" : "CONQUERED DUNGEON"}
                  </div>
                  {pastDungeons[0].pressureResilienceLevel && (
                    <span className="inline-block text-[9px] font-mono font-bold bg-yellow-950/25 px-2 py-0.5 rounded border border-yellow-500/20 text-yellow-400 mt-1 uppercase">
                      STRESS CAP: {pastDungeons[0].pressureResilienceLevel} RESOLVED
                    </span>
                  )}
                </div>
              </div>

              {/* Detailed Debrief Statement text */}
              <div className="bg-black/60 border border-gray-950 p-4 rounded-xl relative">
                <span className="text-[9px] font-mono text-gray-500 block uppercase mb-1">MONARCH DEBRIEF MATRIX</span>
                <p className="text-xs text-gray-300 leading-relaxed italic">
                  "{pastDungeons[0].aiDebrief || "Neutered system threat. Target tracking coordinates successfully locked inside current limits."}"
                </p>
                <div className="absolute bottom-2.5 right-2 flex items-center gap-1.5 text-[9px] font-mono text-green-400 uppercase font-black">
                  <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
                  AUDITED
                </div>
              </div>

              {/* Skill usage contribution stats list */}
              {pastDungeons[0].boundariesBreakdown && pastDungeons[0].boundariesBreakdown.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-gray-500 block uppercase tracking-wider">PUNCHED BOUNDARY DETAILS BY ADVERSARIES</span>
                  
                  <div className="grid grid-cols-2 gap-2">
                    {pastDungeons[0].boundariesBreakdown.map((b, idx) => (
                      <div key={idx} className="bg-black p-2 rounded border border-gray-950 text-[10px] font-mono space-y-0.5">
                        <div className="flex justify-between items-center">
                          <span className="text-red-405 text-red-500 font-semibold">{b.scoreType === "4" ? "FOUR Conceded" : "SIX Conceded"}</span>
                          <span className="text-gray-500 text-[8px] bg-black px-1 rounded">{b.strokeType} to <strong className="text-orange-400 font-extrabold capitalize">{b.direction || "boundary"}</strong></span>
                        </div>
                        <span className="text-gray-300 uppercase block truncate">{b.skillName}</span>
                        <span className="text-[8.5px] text-gray-500 block">Root: <strong className="text-red-400/90 font-mono font-normal">{b.rootCause}</strong></span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
              <ShieldAlert className="w-10 h-10 text-gray-700 animate-pulse" />
              <div>
                <span className="text-xs font-mono text-gray-400 block uppercase">DUNGEON INTERNET OF THINGS OFFLINE</span>
                <p className="text-[10px] text-gray-600 max-w-xs mt-1">Please log your next real life cricket spell or tournament match on the left panel to begin threat evaluation.</p>
              </div>
            </div>
          )}

        </div>

        <div className="mt-6 pt-4 border-t border-gray-950 text-center">
          <span className="text-[9px] font-mono text-gray-600">
            FORMULA STATS COMPLY WITH STANDARD ECB / BCCI METRIC DISMISSAL DATA DIRECTORIES
          </span>
        </div>
      </div>
    </div>
  );
}
