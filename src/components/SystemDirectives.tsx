import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Compass, Zap, Award, Star, ListFilter, AlertTriangle, 
  HelpCircle, Sparkles, Trophy, Clock, CheckCircle, Flame,
  ShieldAlert, BookOpen, AlertCircle, Play, ChevronRight, 
  RefreshCw, Cpu, Layers, Sliders, Skull, PlusCircle, Check
} from "lucide-react";
import { SystemDirective, PracticeQuest, SkillItem } from "../types";
import { playSystemClick, playSystemDing, playPortalSwoosh } from "../utils/audio";

interface SystemDirectivesProps {
  directives: SystemDirective[];
  activeQuestId: string | null;
  onSelectQuest: (id: string | null) => void;
  onDeployToChamber: (id: string) => void;
  onForceTriggerSecretQuest: () => void;
  
  // Dynamic features
  skills: SkillItem[];
  practiceQuests: PracticeQuest[];
  activePracticeQuestId: string | null;
  onActivatePracticeQuest: (id: string | null) => void;
  onAddCustomQuest: (quest: PracticeQuest) => void;
  onNavigateToTab: (tab: string) => void;
  playerRank: string;
  playerLevel: number;
}

export default function SystemDirectives({
  directives = [],
  activeQuestId,
  onSelectQuest,
  onDeployToChamber,
  onForceTriggerSecretQuest,
  
  skills = [],
  practiceQuests = [],
  activePracticeQuestId,
  onActivatePracticeQuest,
  onAddCustomQuest,
  onNavigateToTab,
  playerRank,
  playerLevel,
}: SystemDirectivesProps) {
  // Tabs for separating lore story vs generator
  const [activeBoardTab, setActiveBoardTab] = useState<"STORY" | "GENERATOR">("GENERATOR");
  const [filterCategory, setFilterCategory] = useState<string>("ALL");
  const [completionStreak, setCompletionStreak] = useState<number>(5);

  // Synthesizer State
  const [synthSkillId, setSynthSkillId] = useState<string>(skills[0]?.id || "s1");
  const [synthCategory, setSynthCategory] = useState<"PRACTICE" | "CHALLENGE" | "OTHER">("CHALLENGE");
  const [synthDifficulty, setSynthDifficulty] = useState<"EASY" | "MEDIUM" | "CHALLENGING" | "MONARCH">("CHALLENGING");
  const [customTheme, setCustomTheme] = useState<string>("");
  const [isSynthesizing, setIsSynthesizing] = useState<boolean>(false);
  const [synthTerminalLogs, setSynthTerminalLogs] = useState<string[]>([]);
  const [synthSuccessMessage, setSynthSuccessMessage] = useState<string | null>(null);

  // Dynamic quests display filter
  const [dynamicFilterCat, setDynamicFilterCat] = useState<"ALL" | "PRACTICE" | "CHALLENGE" | "OTHER">("ALL");

  const filterChoices = [
    { id: "ALL", label: "All Directives" },
    { id: "RANK_UP", label: "Rank Up" },
    { id: "TITLE", label: "Title" },
    { id: "SKILL", label: "Skill Level" },
    { id: "ATTRIBUTE", label: "Attribute" },
    { id: "SECRET", label: "Secret" },
    { id: "EMERGENCY", label: "Emergency" },
    { id: "BOSS", label: "Boss Quests" },
  ];

  const filteredDirectives = directives.filter((d) => {
    if (filterCategory === "ALL") return true;
    
    const mappedId = d.category.toUpperCase();
    if (filterCategory === "RANK_UP") return mappedId.includes("ASCENSION") || mappedId.includes("RANK");
    if (filterCategory === "TITLE") return mappedId.includes("TITLE") || mappedId.includes("SECRET");
    if (filterCategory === "SKILL") return mappedId.includes("EVOLUTION") || mappedId.includes("SKILL");
    if (filterCategory === "ATTRIBUTE") return d.rewardAttribute !== "None";
    if (filterCategory === "SECRET") return d.isSecret || mappedId.includes("SECRET");
    if (filterCategory === "EMERGENCY") return d.category === "EMERGENCY";
    if (filterCategory === "BOSS") return d.title.toLowerCase().includes("boss") || d.rewardXp > 800;

    return d.category === filterCategory;
  });

  const getCategoryColor = (cat: string) => {
    switch (cat.toUpperCase()) {
      case "EMERGENCY":
        return "text-[#FF2B2B] bg-red-950/25 border-red-500/30 shadow-[0_0_8px_rgba(255,43,43,0.15)]";
      case "SECRET":
        return "text-indigo-400 bg-indigo-950/20 border-indigo-500/20";
      case "BOSS":
        return "text-yellow-405 text-yellow-400 bg-amber-950/20 border-yellow-500/30 shadow-[0_0_12px_rgba(255,215,0,0.20)]";
      case "ASCENSION":
      case "RANK_UP":
        return "text-[#7B2FFF] bg-[#7B2FFF]/10 border-[#7B2FFF]/30";
      default:
        return "text-cyan-400 bg-cyan-950/20 border-cyan-500/20";
    }
  };

  const getDifficultyBadge = (xp: number) => {
    if (xp >= 1000) return { rank: "Lethal S-Rank Match", style: "text-red-500 border-red-500 bg-red-950/20" };
    if (xp >= 500) return { rank: "Standard A-Rank Trial", style: "text-[#7B2FFF] border-[#7B2FFF] bg-purple-950/20" };
    if (xp >= 250) return { rank: "Rookie B-Rank Net", style: "text-cyan-404 text-cyan-400 border-cyan-500 bg-cyan-950/20" };
    return { rank: "Apprentice E-Rank Drill", style: "text-gray-400 border-gray-800 bg-black/40" };
  };

  const handleSynthesizeAIQuest = async () => {
    playSystemClick();
    setIsSynthesizing(true);
    setSynthSuccessMessage(null);
    setSynthTerminalLogs([
      "🔮 INITIALIZING SOVEREIGN COMPILER...",
      "📡 TARGETING KINETIC COGNITION GRID...",
    ]);

    const chosenSkill = skills.find(s => s.id === synthSkillId) || skills[0] || { name: "LEG BREAK", id: "s1" };

    // Beautiful staggering console logging effect
    setTimeout(() => {
      setSynthTerminalLogs(prev => [...prev, `⚡ LOCKED ARSENAL INSTANCE: ${chosenSkill.name.toUpperCase()}`]);
    }, 400);

    setTimeout(() => {
      setSynthTerminalLogs(prev => [...prev, `🌀 SYNTHESIZING ${synthCategory} TYPE TARGETS AT LEVEL ${playerLevel}...`]);
    }, 800);

    setTimeout(() => {
      setSynthTerminalLogs(prev => [...prev, `🌌 COUPLING QUANTUM ENVIRONMENT FOR DIFFICULTY: ${synthDifficulty}...`]);
    }, 1200);

    try {
      // Actually fetch from our newly created REST API!
      const res = await fetch("/api/monarch-ai/generate-quest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: synthCategory,
          difficulty: synthDifficulty,
          skillId: chosenSkill.id,
          skillName: chosenSkill.name,
          playerRank,
          playerLevel,
          customTheme: customTheme.trim() || undefined
        })
      });

      if (!res.ok) {
        throw new Error("API call returned failure status");
      }

      const generatedQuest: PracticeQuest = await res.json();

      setTimeout(() => {
        setSynthTerminalLogs(prev => [...prev, "✨ QUANTUM ASSEMBLY COMPLETED SUCCESSFULLY!"]);
        setIsSynthesizing(false);
        onAddCustomQuest(generatedQuest);
        setSynthSuccessMessage(`QUEST ACTIVATED: "${generatedQuest.name}" is now on your Spellbook board!`);
        setCustomTheme("");
        playSystemDing();
      }, 1800);

    } catch (err) {
      console.error(err);
      setTimeout(() => {
        setSynthTerminalLogs(prev => [...prev, "❌ COMPILER PIPELINE ERROR: Fallback sequence activated."]);
        setIsSynthesizing(false);
        // Create emergency fallback locally
        const cleanId = `pq-dyn-${Date.now()}`;
        const fallbackQuest: PracticeQuest = {
          id: cleanId,
          skillId: chosenSkill.id,
          skillName: chosenSkill.name,
          name: `${chosenSkill.name} Extreme Matrix`,
          description: "A local emergency training challenge compiled under matrix fault conditions. Re-stabilize drift axis.",
          difficulty: synthDifficulty,
          xpReward: 250,
          masteryReward: 600,
          type: synthCategory === "PRACTICE" ? "CHAMBER_NET" : synthCategory === "CHALLENGE" ? "CHAMBER_MATCH_SIM" : "DUNGEON_MATCH",
          requirements: {
            perfectBallsNeeded: 5,
            oversMin: 2
          },
          completed: false,
          attemptsCount: 0,
          lastAttemptStatus: "NONE"
        };
        onAddCustomQuest(fallbackQuest);
        setSynthSuccessMessage("FALLBACK QUEST REGISTERED: Sync established successfully.");
        playSystemDing();
      }, 1850);
    }
  };

  // Filter practice/challenge quests list
  const filteredDynamicQuests = practiceQuests.filter(pq => {
    if (dynamicFilterCat === "ALL") return true;
    if (dynamicFilterCat === "PRACTICE") return pq.type === "CHAMBER_NET";
    if (dynamicFilterCat === "CHALLENGE") return pq.type === "CHAMBER_MATCH_SIM";
    if (dynamicFilterCat === "OTHER") return pq.type === "DUNGEON_MATCH";
    return true;
  });

  const getReqSummary = (pq: PracticeQuest) => {
    const req = pq.requirements;
    const summaries: string[] = [];
    if (req.oversMin) summaries.push(`${req.oversMin} Overs`);
    if (req.perfectBallsNeeded) summaries.push(`${req.perfectBallsNeeded} Perfect Deliveries`);
    if (req.runsMaxLte !== undefined) summaries.push(`Max ${req.runsMaxLte} Runs allowed`);
    if (req.wicketsNeeded) summaries.push(`${req.wicketsNeeded} Wickets`);
    if (req.dotBallsNeeded) summaries.push(`${req.dotBallsNeeded} Dot Balls`);
    if (req.noWidesOrNoBalls) summaries.push("0 Extras");
    return summaries.join(", ");
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* HEADER MATRIX BOARD */}
      <div className="bg-[#080808] border border-gray-900 rounded-2xl p-5 flex flex-col md:flex-row justify-between items-center gap-4 relative overflow-hidden">
        <div className="absolute right-0 top-0 pointer-events-none w-48 h-48 bg-[#7B2FFF]/10 rounded-full filter blur-[80px]" />
        
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 bg-purple-950/40 border border-[#7B2FFF]/40 rounded-xl flex items-center justify-center text-[#7B2FFF] shrink-0 shadow-[0_0_15px_rgba(123,47,255,0.1)]">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-black font-mono tracking-wider text-white uppercase">Sovereign Quest Dashboard</h1>
              <span className="text-[9px] font-mono bg-[#7B2FFF]/10 text-[#7B2FFF] border border-[#7B2FFF]/30 px-1.5 py-0.2 rounded">
                VER 4.8.2
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Select or generate dynamic training tasks. Ranks: E through Monarch titles. Ranks are determined by execution.
            </p>
          </div>
        </div>

        {/* STATUS BRIEF */}
        <div className="flex gap-4 shrink-0 font-mono text-[10.5px]">
          <div className="bg-[#050505] px-3.5 py-1.5 rounded-lg border border-gray-900 leading-tight">
            <span className="text-gray-500 block text-[9px] uppercase">Active Story Directive</span>
            <span className="text-purple-400 font-extrabold truncate max-w-[150px]">
              {directives.find(d => d.id === activeQuestId)?.title || "NONE LOCKED"}
            </span>
          </div>
          <div className="bg-[#050505] px-3.5 py-1.5 rounded-lg border border-gray-900 leading-tight">
            <span className="text-gray-500 block text-[9px] uppercase">Active Training Task</span>
            <span className="text-[#00D9FF] font-extrabold truncate max-w-[150px]">
              {practiceQuests.find(pq => pq.id === activePracticeQuestId)?.name || "NONE ACTIVE"}
            </span>
          </div>
        </div>
      </div>

      {/* TABS SELECTOR */}
      <div className="flex border-b border-gray-900 gap-1.5">
        <button
          onClick={() => { playSystemClick(); setActiveBoardTab("STORY"); }}
          className={`px-5 py-2.5 text-xs font-mono font-black uppercase tracking-wider border-t border-x rounded-t-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeBoardTab === "STORY"
              ? "bg-[#0a0a0a] border-gray-900 border-b-[#0a0a0a] text-purple-400"
              : "bg-transparent border-transparent text-gray-500 hover:text-gray-300"
          }`}
        >
          <Layers className="w-4 h-4" />
          Sovereign Story Directives ({directives.length})
        </button>
        <button
          onClick={() => { playSystemClick(); setActiveBoardTab("GENERATOR"); }}
          className={`px-5 py-2.5 text-xs font-mono font-black uppercase tracking-wider border-t border-x rounded-t-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeBoardTab === "GENERATOR"
              ? "bg-[#0a0a0a] border-gray-900 border-b-[#0a0a0a] text-[#00D9FF]"
              : "bg-transparent border-transparent text-gray-500 hover:text-gray-300"
          }`}
        >
          <Cpu className="w-4 h-4 animate-spin-slow" />
          Dynamic Spell-Creator Quests ({practiceQuests.length})
        </button>
      </div>

      {activeBoardTab === "STORY" ? (
        /* LORE STORY SYSTEM DIRECTIVES */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column Filters */}
          <div className="lg:col-span-4 flex flex-col gap-4 bg-[#0a0a0a] border border-gray-900 p-5 rounded-2xl">
            <div>
              <h3 className="text-xs font-black font-mono text-purple-400 uppercase tracking-widest flex items-center gap-1.5">
                <ListFilter className="w-4.5 h-4.5" /> Story Progression Filters
              </h3>
              <p className="text-[10px] text-gray-500 font-mono mt-0.5">FILTER STREAK AND HIDDEN MATRIX GATEWAY</p>
            </div>

            {/* STREAK */}
            <div className="p-3 bg-black/60 border border-gray-950 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-yellow-500 font-extrabold uppercase">Daily Training Streak</span>
                <span className="text-xs font-mono text-white flex items-center gap-1 leading-none">
                  <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
                  {completionStreak}-DAY BURN
                </span>
              </div>
              <div className="flex gap-1 justify-between">
                {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                  <div 
                    key={d} 
                    className={`h-1.5 flex-1 rounded ${d <= completionStreak ? "bg-amber-500 shadow-[0_0_6px_#FF8C00]" : "bg-gray-900"}`} 
                  />
                ))}
              </div>
            </div>

            {/* Filters checkboxes */}
            <div className="space-y-1">
              <span className="text-[9px] font-mono text-gray-500 uppercase block mb-1">Select Matrix Layer:</span>
              <div className="grid grid-cols-2 gap-1.5">
                {filterChoices.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => { playSystemClick(); setFilterCategory(filter.id); }}
                    className={`py-2 text-[10px] font-mono font-bold uppercase tracking-wider rounded border transition-all cursor-pointer ${
                      filterCategory === filter.id 
                        ? "bg-purple-950/20 border-[#7B2FFF] text-white" 
                        : "bg-black border-gray-950 text-gray-500 hover:text-gray-300"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            {/* FORCE SCAN */}
            <div className="mt-auto pt-4 border-t border-gray-900 space-y-2">
              <span className="text-[9px] font-mono text-gray-500 block">AI DETECTOR MODULE</span>
              <button
                onClick={() => { playSystemClick(); onForceTriggerSecretQuest(); }}
                className="w-full py-2.5 bg-gradient-to-r from-indigo-950 to-purple-950/40 border border-indigo-500/30 hover:border-indigo-400 text-indigo-400 text-xs font-mono font-bold rounded shadow-[0_0_12px_rgba(99,102,241,0.15)] transition cursor-pointer uppercase"
              >
                🛰️ SCAN FOR SECRET STORY PORTALS
              </button>
            </div>
          </div>

          {/* Right Column directives list */}
          <div className="lg:col-span-8 bg-[#0a0a0a] border border-gray-900 p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-900">
              <span className="text-xs font-mono text-gray-400 uppercase font-black">
                STORY DIRECTIVES LOCKED SYSTEM ({filteredDirectives.length} SHOWN)
              </span>
            </div>

            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
              {filteredDirectives.map((quest) => {
                const isActive = quest.id === activeQuestId;
                const diffInfo = getDifficultyBadge(quest.rewardXp);

                return (
                  <div
                    key={quest.id}
                    className={`p-4 rounded-xl border relative transition-all overflow-hidden flex flex-col justify-between ${
                      isActive
                        ? "bg-[#121212] border-[#7B2FFF]/80 shadow-[0_0_15px_rgba(123,47,255,0.08)]"
                        : "bg-black border-gray-950 hover:bg-[#070707] hover:border-gray-900"
                    }`}
                  >
                    {isActive && (
                      <div className="absolute left-0 inset-y-0 w-1 bg-gradient-to-b from-[#7B2FFF] to-[#00D4FF]" />
                    )}

                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-950 pb-2">
                        <div className="flex items-center gap-2">
                          <span className={`text-[8px] font-mono px-2 py-0.5 border rounded uppercase font-bold leading-none ${getCategoryColor(quest.category)}`}>
                            {quest.category}
                          </span>
                          <span className={`text-[8px] font-mono px-1.5 py-0.5 border rounded font-semibold ${diffInfo.style}`}>
                            {diffInfo.rank}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-[9px] font-mono text-gray-500">
                          <Clock className="w-3 h-3" />
                          <span>{quest.isSecret ? "EXPIRES SOON / FAST" : "PERMANENT SENSORIAL DIALS"}</span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-xs font-black text-white uppercase font-mono tracking-wide">
                          {quest.title}
                        </h4>
                        <p className="text-[11px] text-gray-400 leading-relaxed font-sans">
                          {quest.description}
                        </p>
                      </div>

                      <div className="p-2.5 bg-black/60 border border-gray-950 rounded-lg text-[10px] font-mono">
                        <span className="text-gray-500 font-bold block text-[8px] uppercase tracking-wider mb-1">Est Recovery Rewards:</span>
                        <div className="flex flex-wrap gap-4">
                          <div>
                            <span className="text-gray-500">CHARACTER XP:</span>
                            <strong className="text-green-400 ml-1">+{quest.rewardXp} XP</strong>
                          </div>
                          <div>
                            <span className="text-gray-500">KINETIC ATTRIBUTE:</span>
                            <strong className="text-[#00D9FF] ml-1">+{quest.rewardAttribute}</strong>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-4 pt-3.5 border-t border-gray-950">
                      {isActive ? (
                        <button
                          onClick={() => { playPortalSwoosh(); onDeployToChamber(quest.id); }}
                          className="px-5 py-1.5 bg-gradient-to-r from-[#7B2FFF] to-purple-800 text-white font-mono text-[9px] font-black tracking-widest uppercase rounded shadow-[0_0_10px_#7B2FFF]"
                        >
                          OPEN EVOLUTION CHAMBER
                        </button>
                      ) : (
                        <button
                          onClick={() => { playSystemClick(); onSelectQuest(quest.id); }}
                          className="px-4 py-1.5 bg-black border border-gray-900 text-gray-300 font-mono text-[9px] font-bold uppercase hover:text-white hover:border-gray-700 cursor-pointer"
                        >
                          LOCK DIRECTIVE GOAL
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}

              {filteredDirectives.length === 0 && (
                <div className="py-16 text-center space-y-2">
                  <AlertCircle className="w-8 h-8 text-gray-700 mx-auto animate-pulse" />
                  <p className="text-xs font-mono text-gray-500 uppercase">MATRIX COMPLIANCE COMPLETE</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* SPELL COMPILER GENERATOR FOR PRACTICE / CHALLENGES / OTHER QUESTS */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Quantum AI Synthesizer */}
          <div className="lg:col-span-5 bg-[#0a0a0a] border border-gray-900 p-5 rounded-2xl flex flex-col gap-4 relative overflow-hidden">
            <div className="pb-3 border-b border-gray-900 flex justify-between items-center">
              <div>
                <h3 className="text-xs font-black font-mono text-[#00D9FF] uppercase tracking-widest flex items-center gap-1.5">
                  <Cpu className="w-4.5 h-4.5 animate-pulse text-[#00D9FF]" />
                  Quantum Quest Synthesizer
                </h3>
                <p className="text-[10px] text-gray-500 font-mono">SOVEREIGN AI Procedural COMPILER CORE</p>
              </div>
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            </div>

            {/* Inputs Body */}
            <div className="space-y-3 text-xs">
              {/* Target Skill */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-gray-400 block uppercase font-bold">1. Select Target Spin Ball</label>
                <select
                  value={synthSkillId}
                  onChange={(e) => { playSystemClick(); setSynthSkillId(e.target.value); }}
                  className="w-full bg-black border border-gray-900 rounded-lg px-3 py-2 text-gray-300 font-mono focus:outline-none focus:border-cyan-400 text-xs uppercase"
                >
                  {skills.map((skill) => (
                    <option key={skill.id} value={skill.id}>
                      {skill.name} (LV {skill.level} - {skill.rarity})
                    </option>
                  ))}
                  {skills.length === 0 && (
                    <option value="s1">LEG BREAK</option>
                  )}
                </select>
              </div>

              {/* Category */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-gray-400 block uppercase font-bold">2. Quest Type & Arena</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: "PRACTICE", label: "PRACTICE NET", desc: "Chamber Nets" },
                    { id: "CHALLENGE", label: "CHALLENGE SIM", desc: "Simulation" },
                    { id: "OTHER", label: "DUNGEON PURGE", desc: "Match Area" }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => { playSystemClick(); setSynthCategory(cat.id as any); }}
                      className={`p-2.5 rounded-lg border flex flex-col items-center justify-center font-mono leading-tight transition-all cursor-pointer ${
                        synthCategory === cat.id 
                          ? "bg-cyan-950/20 border-[#00D9FF] text-white" 
                          : "bg-black border-gray-950 text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      <span className="font-extrabold text-[10px] uppercase block">{cat.id}</span>
                      <span className="text-[8px] text-gray-500 uppercase mt-0.5">{cat.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-gray-400 block uppercase font-bold">3. Scaling Difficulty Range</label>
                <div className="grid grid-cols-4 gap-1">
                  {["EASY", "MEDIUM", "CHALLENGING", "MONARCH"].map((diff) => (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => { playSystemClick(); setSynthDifficulty(diff as any); }}
                      className={`py-1.5 text-[9px] font-mono font-bold rounded-md border tracking-wider transition cursor-pointer text-center ${
                        synthDifficulty === diff 
                          ? diff === "MONARCH" 
                            ? "bg-red-950/30 border-red-500 text-red-400 font-extrabold shadow-[0_0_8px_rgba(239,68,68,0.2)]"
                            : "bg-cyan-950/20 border-cyan-400 text-cyan-300 font-extrabold"
                          : "bg-black border-gray-950 text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Prompt Text */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-gray-400 block uppercase font-bold">
                  4. Custom AI Synthesis Theme Focus <span className="text-gray-600">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={customTheme}
                  onChange={(e) => setCustomTheme(e.target.value)}
                  placeholder="e.g. strict economy match bounds, zero boundaries allowed..."
                  className="w-full bg-black border border-gray-900 rounded-lg px-3 py-2 text-xs text-gray-300 placeholder-gray-800 font-mono focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* Synthesize Sparkler Button */}
              <div className="pt-2">
                <button
                  type="button"
                  disabled={isSynthesizing}
                  onClick={handleSynthesizeAIQuest}
                  className={`w-full py-3 rounded-xl border font-mono text-xs font-black tracking-widest uppercase flex items-center justify-center gap-2 cursor-pointer transition-all ${
                    isSynthesizing 
                      ? "bg-cyan-950/10 border-gray-900 text-gray-600 cursor-not-allowed" 
                      : "bg-gradient-to-r from-[#00D9FF]/20 to-cyan-950/40 border-cyan-500/40 hover:border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(0,217,255,0.1)] active:scale-98"
                  }`}
                >
                  <RefreshCw className={`w-4 h-4 ${isSynthesizing ? "animate-spin text-gray-600" : "text-cyan-400 animate-pulse"}`} />
                  {isSynthesizing ? "COMPILING SYSTEM MATRIX DIRECTIVE..." : "🔮 ASSEMBLY TRAINING PORTAL"}
                </button>
              </div>
            </div>

            {/* AI Synthesizer Logs terminal */}
            <div className="p-3.5 bg-black border border-gray-950 rounded-xl font-mono text-[9.5px] text-gray-400 min-h-[110px] space-y-1 flex flex-col justify-end">
              <span className="text-[7.5px] text-gray-600 uppercase block font-bold mb-1 border-b border-gray-900 pb-1">COMPILING TERMINAL telemetry</span>
              
              {synthTerminalLogs.map((log, ix) => (
                <div key={ix} className="flex gap-1 items-start">
                  <span className="text-cyan-400">●</span>
                  <span className={`${log.startsWith("❌") ? "text-red-400" : log.startsWith("✨") ? "text-green-400" : ""}`}>{log}</span>
                </div>
              ))}

              {synthTerminalLogs.length === 0 && (
                <p className="text-gray-800 italic text-center py-4">No active synthesis cycles loaded in spool space.</p>
              )}
            </div>

            {/* Success notification banner */}
            <AnimatePresence>
              {synthSuccessMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-3 bg-green-950/20 border border-green-500/30 rounded-xl flex items-center gap-2.5 text-[10.5px] font-mono text-green-300"
                >
                  <CheckCircle className="w-4.5 h-4.5 text-green-400 shrink-0" />
                  <span>{synthSuccessMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: List of generated/practice quests */}
          <div className="lg:col-span-7 bg-[#0a0a0a] border border-gray-900 p-5 rounded-2xl flex flex-col justify-between min-h-[500px]">
            <div className="space-y-4">
              {/* Sub filters */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-900">
                <span className="text-xs font-mono font-black text-[#00D9FF] uppercase tracking-wide">
                  ACTIVE DEPLOYABLE CHRONICLES SYSTEM ({filteredDynamicQuests.length} DETECTED)
                </span>
                
                <div className="flex bg-black p-0.5 rounded border border-gray-900">
                  {[
                    { id: "ALL", label: "ALL" },
                    { id: "PRACTICE", label: "NETS" },
                    { id: "CHALLENGE", label: "SIMS" },
                    { id: "OTHER", label: "DUNGEONS" }
                  ].map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => { playSystemClick(); setDynamicFilterCat(sub.id as any); }}
                      className={`px-2.5 py-1 text-[8.5px] font-mono font-bold rounded cursor-pointer transition ${
                        dynamicFilterCat === sub.id 
                          ? "bg-cyan-955/20 bg-cyan-950/30 border border-cyan-500/30 text-white" 
                          : "text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable list */}
              <div className="space-y-3.5 max-h-[420px] overflow-y-auto pr-1">
                {filteredDynamicQuests.map((quest) => {
                  const isActive = quest.id === activePracticeQuestId;
                  const isDungeonType = quest.type === "DUNGEON_MATCH";
                  const isSimType = quest.type === "CHAMBER_MATCH_SIM";

                  return (
                    <div
                      key={quest.id}
                      className={`p-4 rounded-xl border relative transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                        isActive
                          ? "bg-[#111111] border-[#00D9FF]/70 shadow-[0_0_15px_rgba(0,217,255,0.08)]"
                          : quest.completed
                          ? "bg-[#050505] border-[#011] opacity-50"
                          : "bg-black border-gray-950 hover:bg-[#070707] hover:border-gray-900"
                      }`}
                    >
                      {isActive && (
                        <div className="absolute left-0 inset-y-0 w-1 bg-gradient-to-b from-[#00D9FF] to-cyan-800" />
                      )}

                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between border-b border-gray-950 pb-1.5 flex-wrap gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className={`text-[8px] font-mono px-1.5 py-0.2 rounded border uppercase font-extrabold ${
                              quest.difficulty === "MONARCH" ? "text-yellow-405 text-yellow-400 border-yellow-500/20" :
                              quest.difficulty === "CHALLENGING" ? "text-amber-400 border-amber-500/20" :
                              "text-cyan-400 border-cyan-500/20"
                            }`}>
                              {quest.difficulty} TIER
                            </span>
                            <span className={`text-[8px] font-mono px-1.5 py-0.2 rounded border font-extrabold ${
                              isDungeonType ? "text-[#FF2B2B] border-red-500/20" : isSimType ? "text-purple-400 border-purple-500/20" : "text-cyan-400 border-cyan-500/20"
                            }`}>
                              {isDungeonType ? "MATCH DUNGEON TARGET" : isSimType ? "MATCH SIMULATION" : "NET OVER DRILL"}
                            </span>
                          </div>

                          <div className="text-[9px] font-mono text-gray-500">
                            TARGET CORE: <strong className="text-gray-300 uppercase">{quest.skillName}</strong>
                          </div>
                        </div>

                        {/* Title & Description */}
                        <div>
                          <h4 className="text-xs font-black font-mono text-white uppercase tracking-wider flex items-center gap-2">
                            {quest.name}
                            {quest.completed && <Check className="w-4.5 h-4.5 text-green-400 stroke-[3px]" />}
                          </h4>
                          <p className="text-[10.5px] text-gray-400 font-sans leading-relaxed mt-1">
                            {quest.description}
                          </p>
                        </div>

                        {/* Evaluation requirement block */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-2 bg-black border border-gray-950 rounded-lg text-[10px] font-mono">
                            <span className="text-gray-600 block text-[7.5px] uppercase font-bold tracking-wider mb-0.5">Physical Goal Metrics:</span>
                            <strong className="text-gray-300">{getReqSummary(quest)}</strong>
                          </div>

                          <div className="p-2 bg-black border border-gray-950 rounded-lg text-[10px] font-mono">
                            <span className="text-gray-600 block text-[7.5px] uppercase font-bold tracking-wider mb-0.5">Est Rewards on completion:</span>
                            <strong className="text-green-400">+{quest.xpReward} Player XP</strong> • <strong className="text-yellow-400">+{quest.masteryReward} Mastery</strong>
                          </div>
                        </div>
                      </div>

                      {/* Triggers deployment */}
                      <div className="flex justify-end gap-2.5 mt-3 pt-2.5 border-t border-gray-950">
                        {quest.completed ? (
                          <span className="text-green-400 font-black text-[9.5px] tracking-wider uppercase bg-green-950/15 border border-green-500/20 px-3 py-1 rounded">
                            ✓ SECURED & HARVESTED
                          </span>
                        ) : isActive ? (
                          <button
                            onClick={() => { playPortalSwoosh(); onNavigateToTab(isDungeonType ? "DUNGEONS" : "EVOLUTION_CHAMBER"); }}
                            className="bg-gradient-to-r from-cyan-555 from-cyan-600 to-[#00D9FF] text-black font-mono text-[9px] font-black tracking-widest px-4 py-1.5 rounded uppercase cursor-pointer"
                          >
                            GO ACTIVE: {isDungeonType ? "ENTER DUNGEONS" : "OPEN CHAMBER"}
                          </button>
                        ) : (
                          <button
                            onClick={() => { playSystemClick(); onActivatePracticeQuest(quest.id); }}
                            className="bg-[#121212] border border-gray-800 hover:border-[#00D9FF]/40 text-gray-300 text-[9px] font-mono font-bold tracking-widest px-4 py-1.5 rounded uppercase hover:text-white cursor-pointer"
                          >
                            DEPLOY COMPRESSED QUEST
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

                {filteredDynamicQuests.length === 0 && (
                  <div className="py-20 text-center space-y-2.5 border border-dashed border-gray-900 rounded-2xl bg-black/30">
                    <AlertTriangle className="w-8 h-8 text-gray-800 mx-auto animate-pulse" />
                    <div>
                      <span className="text-[10px] font-mono text-gray-500 block uppercase">NO DEPLOYED ARSENALS INSTANCES FOUND</span>
                      <p className="text-[9px] text-gray-650 max-w-xs mx-auto mt-0.5">Synthesize a brand new leg spin challenge using the left Quantum panel to begin progression cycles.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Hint message footer */}
            <div className="pt-3 border-t border-gray-950 text-[9.5px] font-mono text-gray-600 leading-tight">
              ⚠️ <strong>MONARCH RULE:</strong> Ranks range from E up to S, SS, SSS, and supreme Monarch statuses. Upgrades require flawless execution of objectives inside the Chamber or match conditions. High intensity yields high multipliers.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
