import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, PlusCircle, Award, Swords, ArrowUpRight, 
  Flame, CheckCircle2, AlertTriangle, Play, Sparkles, 
  Compass, Zap, HelpCircle, ShieldAlert, Check, ShieldCheck
} from "lucide-react";
import { SkillItem, SkillRarity, PracticeQuest } from "../types";
import { 
  playSystemClick, playSystemDing, 
  playSystemLevelUp, playSystemError 
} from "../utils/audio";
import { getSkillTitle, getSkillTitleDetails } from "../utils/skillTitles";

interface SkillInventoryProps {
  skills: SkillItem[];
  practiceQuests: PracticeQuest[];
  activeQuestId: string | null;
  onActivatePracticeQuest: (questId: string) => void;
  onGeneratePracticeQuest: (skillId: string, skillName: string, difficulty: "EASY" | "MEDIUM" | "CHALLENGING" | "MONARCH") => void;
  onRegisterCustomSkill: (skill: { name: string; description: string; rarity: SkillRarity }) => void;
  onConfirmSkillEvolution: (id: string, newName: string, newRarity: SkillRarity, newLevel: number, attributeBoost: { name: string; value: number }) => void;
  onNavigateToTab: (tab: string) => void;
}

export default function SkillInventory({
  skills = [],
  practiceQuests = [],
  activeQuestId = null,
  onActivatePracticeQuest,
  onGeneratePracticeQuest,
  onRegisterCustomSkill,
  onConfirmSkillEvolution,
  onNavigateToTab,
}: SkillInventoryProps) {
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(skills[0]?.id || null);
  const [customSkillName, setCustomSkillName] = useState("");
  const [customSkillDesc, setCustomSkillDesc] = useState("");
  const [customSkillRarity, setCustomSkillRarity] = useState<SkillRarity>("COMMON");
  const [showAddNewForm, setShowAddNewForm] = useState(false);

  // Practice Quest generator level of choice
  const [selectedDifficulty, setSelectedDifficulty] = useState<"EASY" | "MEDIUM" | "CHALLENGING" | "MONARCH">("CHALLENGING");

  // Evolution Physical Quest Submission states
  const [showEvolutionTrialPanel, setShowEvolutionTrialPanel] = useState(false);
  const [trialVerificationInput, setTrialVerificationInput] = useState("");
  const [trialErrorMsg, setTrialErrorMsg] = useState("");
  const [trialSuccessMsg, setTrialSuccessMsg] = useState("");

  const selectedSkill = skills.find((s) => s.id === selectedSkillId) || skills[0];

  const getRarityColor = (rarity: SkillRarity) => {
    switch (rarity) {
      case "LEGENDARY":
        return "text-[#FFD700] bg-[#FFD700]/10 border-[#FFD700]/30 shadow-[0_0_10px_rgba(255,215,0,0.25)]";
      case "EPIC":
        return "text-[#7B2FFF] bg-[#7B2FFF]/10 border-[#7B2FFF]/30 shadow-[0_0_10px_rgba(123,47,255,0.2)]";
      case "RARE":
        return "text-[#00D9FF] bg-[#00D9FF]/10 border-[#00D9FF]/30 shadow-[0_0_10px_rgba(0,217,255,0.2)]";
      default:
        return "text-gray-400 bg-gray-900 border-gray-700";
    }
  };

  const handleCreateCustomSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customSkillName.trim()) return;

    onRegisterCustomSkill({
      name: customSkillName,
      description: customSkillDesc || "A custom synthesized leg-spin kinetic variant logged in the Monarch registry.",
      rarity: customSkillRarity,
    });

    setCustomSkillName("");
    setCustomSkillDesc("");
    setShowAddNewForm(false);
    playSystemDing();
  };

  const handleSynthesizeQuest = () => {
    if (!selectedSkill) return;
    playSystemClick();
    onGeneratePracticeQuest(selectedSkill.id, selectedSkill.name, selectedDifficulty);
  };

  // Physical breakthrough pass - keeps Actual Base Name pristine now!
  const handleTriggerEvolutionTrial = () => {
    if (!selectedSkill) return;
    playSystemClick();
    setTrialErrorMsg("");
    setTrialSuccessMsg("");
    setTrialVerificationInput("");
    setShowEvolutionTrialPanel(true);
  };

  const handleConfirmPhysicalTrialSuccess = () => {
    if (!selectedSkill) return;

    if (trialVerificationInput.trim().length < 5) {
      playSystemError();
      setTrialErrorMsg("THE MATRIX REQUIRES MORE FEEDBACK. State details of your physical ball count, flight vectors, or match outcome details.");
      return;
    }

    playSystemLevelUp();
    
    // Increment Rarity
    const currentRarity = selectedSkill.rarity;
    let nextRarity: SkillRarity = "RARE";
    if (currentRarity === "COMMON") nextRarity = "RARE";
    else if (currentRarity === "RARE") nextRarity = "EPIC";
    else if (currentRarity === "EPIC") nextRarity = "LEGENDARY";
    else nextRarity = "LEGENDARY";

    // Keep name primitive as requested: "monarch class is like i dont know why its there in name it should be like an title gained"
    const evolvedName = selectedSkill.name; 
    const nextLevel = selectedSkill.level + 2;

    // Attributes boosted list
    const boostAttr = { name: "CONTROL", value: 5 };

    setTrialSuccessMsg(`EVOLUTION PASS DETECTED! Unlocked ${nextRarity} Tier, Skill Level upgraded to LV ${nextLevel}, +5 CONTROL point permanently boosted!`);
    
    onConfirmSkillEvolution(selectedSkill.id, evolvedName, nextRarity, nextLevel, boostAttr);
  };

  // Retrieve quests only targeting the selected skill
  const skillRelatedQuests = practiceQuests.filter(pq => pq.skillId === (selectedSkill?.id || ""));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 bg-[#080808]/95 border border-purple-500/10 rounded-2xl relative overflow-hidden">
      
      {/* Visual background lights */}
      <div className="absolute right-0 bottom-0 pointer-events-none w-80 h-80 bg-purple-950/5 rounded-full filter blur-[120px]" />

      {/* LEFT LIST PANEL: REPERTOIRE ABILITIES */}
      <div className="lg:col-span-5 flex flex-col gap-4 border-r border-gray-900 pr-0 lg:pr-6">
        <div className="flex items-center justify-between pb-3 border-b border-gray-900">
          <div>
            <h3 className="text-sm font-bold font-mono tracking-wider text-[#7B2FFF] flex items-center gap-2">
              <BookOpen className="w-4.5 h-4.5 text-purple-400" /> ABILITY SPELLBOOK
            </h3>
            <span className="text-[10px] text-gray-500 font-mono">ACTIVE DELIVERY REPERTOIRES</span>
          </div>
          <button
            onClick={() => { playSystemClick(); setShowAddNewForm(!showAddNewForm); }}
            className="text-xs font-mono font-bold text-cyan-400 hover:text-white flex items-center gap-1.5 transition cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            REGISTER NEW VARIATION
          </button>
        </div>

        {/* Dynamic ADD CUSTOM SKILL interface */}
        <AnimatePresence>
          {showAddNewForm && (
            <motion.form
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              onSubmit={handleCreateCustomSkill}
              className="p-4 bg-[#0a0a0a] border border-[#00D9FF]/30 rounded-xl space-y-3 overflow-hidden"
            >
              <h4 className="text-xs font-bold font-mono text-cyan-400 uppercase">SYNTHESIZE NEW SKILL ARCHETYPE</h4>
              
              <div>
                <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">Spin Variation Name</label>
                <input
                  type="text"
                  placeholder="e.g. MONARCH FLIGHT SLIDER"
                  required
                  value={customSkillName}
                  onChange={(e) => setCustomSkillName(e.target.value)}
                  className="w-full bg-black border border-gray-900 rounded px-2.5 py-1.5 text-xs text-white placeholder-gray-800 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">Combat Description</label>
                <textarea
                  placeholder="State biomechanic release points, wrist action turn properties..."
                  value={customSkillDesc}
                  onChange={(e) => setCustomSkillDesc(e.target.value)}
                  className="w-full bg-black border border-gray-900 rounded px-2.5 py-1.5 text-xs text-white placeholder-gray-800 focus:outline-none focus:border-cyan-400 h-16 resize-none"
                />
              </div>

              <div className="flex gap-4 items-center justify-between">
                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Rarity Matrix</label>
                  <select
                    value={customSkillRarity}
                    onChange={(e) => setCustomSkillRarity(e.target.value as SkillRarity)}
                    className="bg-black border border-gray-900 rounded px-2.5 py-1 text-xs text-gray-300 font-mono focus:outline-none focus:border-cyan-400"
                  >
                    <option value="COMMON">COMMON TIER</option>
                    <option value="RARE">RARE TIER</option>
                    <option value="EPIC">EPIC TIER</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="px-4.5 py-1.5 bg-[#7B2FFF] text-white text-[11px] font-mono font-bold tracking-wider rounded border border-purple-500/30 hover:bg-purple-650 transition cursor-pointer"
                >
                  CONFIRM SYNTHESIS
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Skill Cards grid list */}
        <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
          {skills.map((skill) => {
            const isSelected = skill.id === selectedSkillId;
            const isBreakthroughReady = skill.mastery >= 1000;
            const titleDetails = getSkillTitleDetails(skill.level);

            return (
              <div
                key={skill.id}
                onClick={() => { playSystemClick(); setSelectedSkillId(skill.id); }}
                className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden group flex items-center justify-between ${
                  isSelected
                    ? "bg-[#101010] border-[#7B2FFF]/60 shadow-[0_0_15px_rgba(123,47,255,0.08)]"
                    : "bg-black border-gray-900 hover:border-gray-800 hover:bg-[#0c0c0c]"
                }`}
              >
                {isBreakthroughReady && (
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-[#FFD700] animate-pulse shadow-[0_0_10px_#FFA500]" />
                )}

                <div className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${isBreakthroughReady ? "bg-yellow-400 shadow-[0_0_8px_#FFA500]" : isSelected ? "bg-[#7B2FFF] shadow-[0_0_8px_#7B2FFF]" : "bg-gray-700"} animate-pulse`} />
                  <div>
                    <h4 className="text-xs font-bold font-mono tracking-wider text-gray-200 group-hover:text-white uppercase flex items-center gap-1.5">
                      {skill.name}
                    </h4>
                    
                    {/* DYNAMIC TITLE DISPLAY */}
                    <span className={`text-[9px] font-mono border rounded px-1.5 py-0.2 mt-1 inline-block ${titleDetails.colorClass}`}>
                      {titleDetails.title}
                    </span>

                    <div className="flex items-center gap-2 mt-1 font-mono">
                      <span className="text-[10px] font-bold text-cyan-400">
                        LEVEL {skill.level}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded border uppercase ${getRarityColor(skill.rarity)}`}>
                    {skill.rarity}
                  </span>
                  {isBreakthroughReady && (
                    <span className="text-[8px] font-mono text-yellow-400 font-bold tracking-widest leading-none block animate-bounce">
                      BREAKREADY
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT PREVIEW DETAILS PANEL: PROGRESS & PRACTISE QUESTS */}
      <div className="lg:col-span-7 flex flex-col justify-between bg-black/90 rounded-xl border border-gray-900 p-6 relative">
        <AnimatePresence mode="wait">
          {selectedSkill ? (
            <motion.div
              key={selectedSkill.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div className="flex items-start justify-between border-b border-gray-900 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded border font-bold uppercase tracking-widest ${getRarityColor(selectedSkill.rarity)}`}>
                      {selectedSkill.rarity} SKILL INSTANCE
                    </span>
                    <span className="text-[9.5px] font-mono text-gray-500 font-bold">ID: SPIN-{selectedSkill.id.substring(0, 4).toUpperCase()}</span>
                  </div>
                  <h2 className="text-lg font-black font-mono tracking-wider text-white uppercase mt-1.5 flex items-center gap-2">
                    {selectedSkill.name}
                  </h2>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="text-[10px] font-mono text-gray-500 uppercase">UNIVERSAL DEVELOPMENT TITLE:</span>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 border rounded uppercase ${getSkillTitleDetails(selectedSkill.level).colorClass}`}>
                      {getSkillTitle(selectedSkill.level)}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[9px] font-mono text-gray-400 block uppercase">TRAINING RANGE</span>
                  <span className="text-2xl font-black font-mono text-cyan-400">
                    LVL {selectedSkill.level}
                  </span>
                </div>
              </div>

              {/* Progress Mastery Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-gray-400 uppercase tracking-wider text-[10px]">INTEGRATION KINETIC MASTERY</span>
                  <span className="text-cyan-400 font-extrabold">{selectedSkill.mastery} Mastery Points</span>
                </div>
                <div className="relative w-full h-3 bg-black rounded overflow-hidden border border-gray-900 flex items-center">
                  <div
                    className="h-full bg-gradient-to-r from-purple-700 via-purple-500 to-cyan-500 rounded shadow-[0_0_8px_rgba(6,182,212,0.4)] transition-all"
                    style={{ width: `${Math.min((selectedSkill.mastery / 1000) * 100, 100)}%` }}
                  />
                </div>
                <span className="text-[9.5px] text-gray-500 block font-mono">
                  Quests completed perfectly inside the Evolution Chamber or Dungeons are the ONLY path to trigger Mastery XP spikes!
                </span>
              </div>

              {/* Description Body */}
              <div className="bg-[#050505] border border-gray-900 p-4 rounded-lg">
                <span className="text-[9px] font-mono text-purple-400 block tracking-wider uppercase font-black mb-1">SOVEREIGN TRAJECTORY INDEX</span>
                <p className="text-xs text-gray-300 leading-relaxed italic">
                  "{selectedSkill.description || "Synthesized spin flight trajectory with high rotational frequency."}"
                </p>
              </div>

              {/* PRACTICE QUESTS MATRIX AND CONTROLS (REPLACES DUMMY AI DRILL PANEL) */}
              <div className="bg-[#0b0b0b] border border-gray-900 p-4 rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold font-mono text-purple-400 uppercase flex items-center gap-1.5">
                    <Swords className="w-4 h-4 text-purple-400" />
                    PRACTICE QUESTS CONTROL HUB
                  </h4>
                  <span className="text-[9px] font-mono text-gray-500">REAL ACHIEVEMENT CRITICAL LEVELING</span>
                </div>

                {/* Available quests List */}
                <div className="space-y-2">
                  <span className="text-[9px] font-mono text-gray-400 uppercase block font-bold">1. CHOOSE ACTIVE DEVELOPMENT QUEST</span>
                  
                  {skillRelatedQuests.length > 0 ? (
                    <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                      {skillRelatedQuests.map((quest) => {
                        const isActive = quest.id === activeQuestId;
                        return (
                          <div 
                            key={quest.id}
                            className={`p-3 rounded-lg border text-xs font-mono transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
                              isActive 
                                ? "bg-purple-950/20 border-[#7B2FFF] text-white" 
                                : quest.completed 
                                ? "bg-green-950/10 border-green-950 text-gray-500 opacity-60" 
                                : "bg-black border-gray-900 text-gray-300"
                            }`}
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className={`text-[8.5px] px-1.5 py-0.2 rounded border font-bold ${
                                  quest.difficulty === "MONARCH" ? "text-red-400 border-red-500/20" :
                                  quest.difficulty === "CHALLENGING" ? "text-amber-400 border-amber-500/20" :
                                  "text-cyan-400 border-cyan-500/20"
                                }`}>
                                  {quest.difficulty}
                                </span>
                                <span className={`text-[8.5px] px-1.5 py-0.2 rounded border font-bold ${
                                  quest.type === "DUNGEON_MATCH" ? "text-[#FF2B2B]" : "text-[#7B2FFF]"
                                }`}>
                                  {quest.type === "DUNGEON_MATCH" ? "DUNGEON MATCH" : quest.type === "CHAMBER_MATCH_SIM" ? "CHAMBER MATCH SIM" : "CHAMBER NET DRILL"}
                                </span>
                                <span className="font-bold text-gray-200">{quest.name}</span>
                              </div>
                              <p className="text-[10px] text-gray-400 font-sans leading-relaxed">{quest.description}</p>
                              <div className="flex items-center gap-2 text-[9.5px]">
                                <span className="text-yellow-400 font-bold">Rewards: +{quest.masteryReward} Mastery XP</span>
                                <span>•</span>
                                <span className="text-cyan-400">+{quest.xpReward} Player XP</span>
                              </div>
                            </div>

                            <div className="shrink-0">
                              {quest.completed ? (
                                <span className="text-green-400 font-black text-xs flex items-center gap-1.5 uppercase bg-green-950/20 px-2.5 py-1 rounded border border-green-500/10">
                                  <ShieldCheck className="w-4 h-4 text-green-400" /> Completed
                                </span>
                              ) : isActive ? (
                                <button
                                  onClick={() => onNavigateToTab(quest.type === "DUNGEON_MATCH" ? "DUNGEONS" : "EVOLUTION_CHAMBER")}
                                  className="w-full sm:w-auto px-3.5 py-1.5 bg-[#7B2FFF] text-white hover:bg-purple-650 transition rounded font-extrabold uppercase tracking-wide cursor-pointer flex items-center gap-1"
                                >
                                  <Play className="w-3 h-3 fill-white" /> GO TO TRAIN
                                </button>
                              ) : (
                                <button
                                  onClick={() => onActivatePracticeQuest(quest.id)}
                                  className="w-full sm:w-auto px-3 py-1.5 bg-[#121212] hover:bg-[#1f1f1f] border border-gray-900 hover:border-[#7B2FFF]/30 text-gray-300 hover:text-white transition rounded uppercase font-bold cursor-pointer"
                                >
                                  DEPLOY QUEST
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="py-6 text-center bg-black/40 border border-gray-900 rounded-lg italic text-gray-500 text-[10.5px]">
                      No custom practice quests generated. Synthesize a challenge below.
                    </div>
                  )}
                </div>

                {/* Synthesis interface */}
                <div className="p-3 bg-black/80 border border-gray-900 rounded-lg space-y-3.5">
                  <span className="text-[9px] font-mono text-gray-400 uppercase block font-bold">2. SYNTHESIZE DYNAMIC CHALLENGE QUEST</span>
                  
                  <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-400 uppercase">Difficulty level:</span>
                      <div className="flex bg-[#030303] p-0.5 rounded border border-gray-800">
                        {["EASY", "MEDIUM", "CHALLENGING", "MONARCH"].map((diff) => (
                          <button
                            key={diff}
                            type="button"
                            onClick={() => setSelectedDifficulty(diff as any)}
                            className={`px-2 py-0.8 text-[8.5px] font-mono font-bold rounded cursor-pointer transition ${
                              selectedDifficulty === diff 
                                ? "bg-[#7B2FFF]/10 border border-[#7B2FFF]/40 text-white" 
                                : "text-gray-500 hover:text-gray-300"
                            }`}
                          >
                            {diff}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleSynthesizeQuest}
                      className="px-4 py-1.5 bg-gradient-to-r from-purple-950/40 to-indigo-950/40 border border-[#7B2FFF]/40 hover:border-purple-400 text-purple-400 hover:text-white font-mono text-[10.5px] font-bold rounded transition cursor-pointer uppercase tracking-wider"
                    >
                      SYNTHESIZE SKILL QUEST
                    </button>
                  </div>
                </div>
              </div>

              {/* ACTION ROW */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-gray-900">
                
                {/* STRICT COMPLIANCE: NO MORE MANUAL BOOST Mastery button */}
                <div className="p-3.5 bg-black border border-orange-500/10 rounded-xl flex items-center gap-3">
                  <ShieldAlert className="w-5 h-5 shrink-0 text-orange-400 animate-pulse" />
                  <div className="space-y-0.5 leading-tight">
                    <span className="text-[9.5px] font-mono text-gray-400 uppercase font-black">Practice Quest Lock Active</span>
                    <p className="text-[8px] text-gray-500 font-sans">
                      Complete active practice quests inside the Evolution Chamber perfectly to spike mastery and trigger leveling up.
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleTriggerEvolutionTrial}
                  disabled={selectedSkill.mastery < 1000}
                  className={`py-3.5 rounded font-mono text-xs font-black tracking-widest uppercase flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    selectedSkill.mastery >= 1000
                      ? "bg-gradient-to-r from-yellow-600 to-amber-700 border border-yellow-500/40 text-white shadow-[0_0_15px_#D4AF37]"
                      : "bg-[#0a0a0a] border-gray-900 text-gray-600 cursor-not-allowed border opacity-20"
                  }`}
                >
                  <Award className="w-4.5 h-4.5 text-yellow-400" />
                  Perform Evolution Trial
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-2">
              <ShieldAlert className="w-10 h-10 text-gray-750 animate-pulse" />
              <span className="text-xs font-mono text-gray-500">Spellbook is empty. Synthesize an archetype.</span>
            </div>
          )}
        </AnimatePresence>

        {/* PHYSICAL VERIFICATION EVOLUTION PORTAL MODAL */}
        <AnimatePresence>
          {showEvolutionTrialPanel && selectedSkill && (
            <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-6 backdrop-blur-md">
              <div className="max-w-md w-full p-6 bg-[#030303] border-2 border-yellow-500/65 rounded-2xl text-center space-y-5 relative shadow-[0_0_40px_rgba(255,215,0,0.25)]">
                
                <div className="space-y-1">
                  <span className="text-[10px] text-yellow-450 text-yellow-400 font-mono tracking-[0.25em] font-black uppercase block animate-pulse">SPIN BREAKER ASCENSION TRIAL</span>
                  <h4 className="text-base font-black text-white uppercase font-mono tracking-wider">
                    EVOLUTION COMPLIANCE: {selectedSkill.name}
                  </h4>
                </div>

                <div className="p-4 bg-[#0a0a0a] border border-gray-900 rounded text-left space-y-2">
                  <span className="text-[9px] font-mono text-red-500 font-extrabold uppercase block mr-1">THE BLIND SPOT TRIAL REQUIRED</span>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans mt-1">
                    To complete this breakthrough and ascend, you must bowl in your next real-life training session:
                    <strong className="text-yellow-450 text-yellow-400"> deliver 3 consecutive spin variants resulting in a Perfect length classification AND report a simulated Dot Ball count or Sturn Bowled wicket outcome.</strong>
                  </p>
                </div>

                {/* Narrative execution feedback area */}
                <div className="text-left space-y-1.5">
                  <label className="block text-[8.5px] font-mono text-gray-500 uppercase">SUBMIT EMPIRICAL TRIAL METRICS (DESCRIBE OUTCOME)</label>
                  <textarea
                    placeholder="Describe how the sequence executed, bowler setup, or wicket details in the nets..."
                    value={trialVerificationInput}
                    onChange={(e) => setTrialVerificationInput(e.target.value)}
                    className="w-full bg-black border border-gray-900 rounded p-2.5 text-xs text-white focus:outline-none focus:border-yellow-400 h-20 resize-none placeholder-gray-850"
                  />
                </div>

                {trialErrorMsg && (
                  <div className="bg-red-950/20 border border-red-500/40 p-2.5 rounded text-[10px] text-red-400 font-mono text-left flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" />
                    <span>{trialErrorMsg}</span>
                  </div>
                )}

                {trialSuccessMsg && (
                  <div className="bg-green-950/20 border border-green-500/40 p-2.5 rounded text-[10.5px] text-green-400 font-mono text-left flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-green-400" />
                    <span>{trialSuccessMsg}</span>
                  </div>
                )}

                <div className="flex gap-3 justify-center">
                  {!trialSuccessMsg && (
                    <>
                      <button
                        onClick={handleConfirmPhysicalTrialSuccess}
                        className="px-6 py-2 bg-yellow-500 hover:bg-yellow-400 text-black font-mono text-xs font-bold tracking-widest uppercase rounded shadow-[0_0_12px_rgba(255,215,0,0.3)] cursor-pointer"
                      >
                        CONCLUDE TRIAL PASS
                      </button>

                      <button
                        onClick={() => { playSystemClick(); setShowEvolutionTrialPanel(false); }}
                        className="px-4 py-2 bg-[#141414] border border-gray-900 text-gray-400 font-mono text-xs font-bold uppercase rounded hover:border-gray-800 hover:text-white cursor-pointer"
                      >
                        ABANDON
                      </button>
                    </>
                  )}

                  {trialSuccessMsg && (
                    <button
                      onClick={() => { playSystemClick(); setShowEvolutionTrialPanel(false); }}
                      className="px-6 py-2 bg-[#7B2FFF] hover:bg-purple-650 text-white font-mono text-xs font-bold tracking-widest uppercase rounded cursor-pointer"
                    >
                      RETURN TO SPELLBOOK
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
