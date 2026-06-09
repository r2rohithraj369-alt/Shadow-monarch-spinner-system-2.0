import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Cpu, Zap, ShieldAlert, LineChart, Compass, 
  Brain, RefreshCw, Star, BarChart2, BookOpen, 
  ChevronRight, Sparkles, Database, Terminal, 
  AlertTriangle, Play, HelpCircle, Flame, CheckCircle, Award
} from "lucide-react";
import { PlayerProfile, Attribute, SkillItem, DungeonRecord, PracticeQuest } from "../types";
import { playSystemClick, playSystemDing } from "../utils/audio";

interface AIEcosystemCoreProps {
  player: PlayerProfile;
  attributes: Attribute[];
  skills: SkillItem[];
  dungeons: DungeonRecord[];
  practiceQuests: PracticeQuest[];
  onAddPracticeQuest: (quest: PracticeQuest) => void;
  onAddLog: (title: string, description: string, severity: "info" | "success" | "warning" | "error" | "epic") => void;
}

export default function AIEcosystemCore({
  player,
  attributes,
  skills,
  dungeons,
  practiceQuests,
  onAddPracticeQuest,
  onAddLog,
}: AIEcosystemCoreProps) {
  const [aiActiveTab, setAiActiveTab] = useState<"SURVEILLANCE" | "GENERATOR" | "PREDICTOR" | "MEMORY">("SURVEILLANCE");
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [generatedQuest, setGeneratedQuest] = useState<PracticeQuest | null>(null);
  const [showNotification, setShowNotification] = useState<string | null>(null);

  // Trigger internal notifications
  const pushLocalNotification = (text: string) => {
    setShowNotification(text);
    setTimeout(() => {
      setShowNotification(null);
    }, 4500);
  };

  const handleTriggerRemedial = (alert: any) => {
    playSystemClick();
    const weakest = [...skills].sort((a,b) => a.mastery - b.mastery)[0] || { id: "s1", name: "LEG BREAK" };
    const randomDiff = player.level < 15 ? "EASY" : "MEDIUM";
    const newQuestId = `pq-remedial-${Date.now()}`;
    
    let name = `Remedial: ${alert.category} Recovery`;
    let desc = `System Remedial Interface generated quest. Clear this target inside the Evolution Chamber to recover from ${alert.category.toLowerCase()} decay.`;
    let requirements: any = { perfectBallsNeeded: 3, oversMin: 2 };
    let xpRew = 200;
    let masRew = 350;

    if (alert.category === "Skill Neglect") {
      name = `Remedial Net: ${weakest.name} Defensives`;
      desc = `Land 4 accurate deliveries of ${weakest.name} in standard net training to restore base vector continuity.`;
      requirements = { perfectBallsNeeded: 4, oversMin: 2 };
    } else if (alert.category === "Tactical Imbalance") {
      name = `Remedial Spin: Balanced Release`;
      desc = `Work on multiple spin releases. Bowl 2 simulated overs with ${weakest.name} landing 3 close/perfect balls.`;
      requirements = { perfectBallsNeeded: 3, oversMin: 2 };
    } else if (alert.category === "Attribute Grid") {
      name = `Remedial Lines: Accuracy Lock`;
      desc = `Corrective alignment target practice. Throw 2 net overs conceding 0 wides or no-balls.`;
      requirements = { oversMin: 2 };
    } else if (alert.category === "Dungeon Inactivity") {
      name = `Remedial Duel: Dungeon Entry Initiation`;
      desc = `Simulate match play pressure. Complete 1 complete dungeon overs layout or simulated over session.`;
      requirements = { oversMin: 1 };
    } else {
      name = `Remedial Drift: ${weakest.name} Calibration`;
      desc = `Aesthetic control calibration. Perfect 3 delivery rotations inside the chamber.`;
      requirements = { perfectBallsNeeded: 3, oversMin: 1 };
    }

    const newQuest: PracticeQuest = {
      id: newQuestId,
      skillId: weakest.id,
      skillName: weakest.name,
      name,
      description: desc,
      difficulty: randomDiff,
      xpReward: xpRew,
      masteryReward: masRew,
      type: "CHAMBER_NET",
      requirements,
      completed: false,
      attemptsCount: 0,
      lastAttemptStatus: "NONE",
    };

    onAddPracticeQuest(newQuest);
    onAddLog(
      "AI RECOUP INTERVENTION LIVE",
      `Dynamic remedial quest '${name}' generated & injected successfully. Ready in the Evolution Chamber.`,
      "success"
    );
    pushLocalNotification(`✅ Remedial Quest unlocked: '${name}'! Navigate to Evolution Chamber.`);
  };

  // --- 1. PROACTIVE SURVEILLANCE CRITICAL WARNINGS ENGINE ---
  const [surveillanceAlerts, setSurveillanceAlerts] = useState<Array<{ id: string; type: "warning" | "critical" | "success" | "info"; title: string; desc: string; category: string }>>([]);

  useEffect(() => {
    const alerts: typeof surveillanceAlerts = [];
    
    // Skill Neglect check
    const weakSkill = skills.find(s => s.mastery < 30);
    if (weakSkill) {
      alerts.push({
        id: "neglect-1",
        type: "warning",
        title: `SKILL ISOLATION NEGLECT DETECTED`,
        desc: `Your '${weakSkill.name}' mastery is at ${weakSkill.mastery}%. The system recommends immediate nets practice.`,
        category: "Skill Neglect",
      });
    }

    // Over-specialization check (e.g. one skill is way higher than others)
    const levelList = skills.map(s => s.level);
    if (levelList.length > 0) {
      const maxLvl = Math.max(...levelList);
      const minLvl = Math.min(...levelList);
      if (maxLvl - minLvl >= 5) {
        const topSkillName = skills.find(s => s.level === maxLvl)?.name || "Googly";
        alerts.push({
          id: "spec-1",
          type: "critical",
          title: `CRITICAL LEVEL IMBALANCE (OVER-SPECIALIZATION)`,
          desc: `Your '${topSkillName}' is Level ${maxLvl} while other spin variations sit at Level ${minLvl}. Redesign training allocations to maintain a versatile spin arsenal.`,
          category: "Tactical Imbalance",
        });
      }
    }

    // Control vs Dominance attribute imbalance
    const controlAttr = attributes.find(a => a.name === "Control")?.value || 50;
    const dominanceAttr = attributes.find(a => a.name === "Dominance")?.value || 50;
    if (Math.abs(controlAttr - dominanceAttr) >= 20) {
      alerts.push({
        id: "attr-1",
        type: "warning",
        title: `COGNITIVE GRID DISTORTION`,
        desc: `Large gap detected between Line accuracy (Control: ${controlAttr}) and Boundary Suppression (Dominance: ${dominanceAttr}). Balance these metrics to stabilize match-play.`,
        category: "Attribute Grid",
      });
    }

    // Low dungeon activity
    if (dungeons.length === 0) {
      alerts.push({
        id: "dg-0",
        type: "critical",
        title: `MATCH DUNGEON STAGNATION VECTORS Active`,
        desc: `No active Match Dungeons logged in system records. Unlock evolution paths by clearing E-Rank or D-Rank real matches.`,
        category: "Dungeon Inactivity",
      });
    }

    // Burnout Check (Workload Distribution)
    const totalDungeonBalls = dungeons.reduce((sum, d) => sum + (d.overs * 6), 0);
    const estimatedWorkload = totalDungeonBalls + (player.level * 36);
    if (estimatedWorkload > 500) {
      alerts.push({
        id: "burnout-1",
        type: "info",
        title: `HIGH WORKLOAD WARNING (STAMINA SUPPRESSION)`,
        desc: `Deliveries thrown exceed ${estimatedWorkload} count. Physical fatigue accumulation index is at 62%. Ensure hydration and practice pacing.`,
        category: "Workload Fatigue",
      });
    }

    // Stagnation in level progression
    if (player.level < 5) {
      alerts.push({
        id: "level-stagnate",
        type: "info",
        title: `EARLY DISCIPLINE PATHWAY STABILIZING`,
        desc: `Establish entry-level consistency. Focus on landing perfect balls inside the nets to accelerate experience multipliers.`,
        category: "Discipline Roadmap",
      });
    }

    setSurveillanceAlerts(alerts);
  }, [skills, attributes, dungeons, player.level]);

  // --- 2. DYNAMIC QUESTS GENERATOR ---
  const handleAIGeneratedQuest = () => {
    playSystemClick();
    setIsSynthesizing(true);
    
    setTimeout(() => {
      // Find weakest skill to target
      const weakest = [...skills].sort((a,b) => a.mastery - b.mastery)[0] || { id: "s1", name: "LEG BREAK" };
      const randomDiff: "EASY" | "MEDIUM" | "CHALLENGING" | "MONARCH" = 
        player.level < 10 ? "EASY" : player.level < 30 ? "MEDIUM" : "CHALLENGING";
      
      const newQuestId = `pq-dyn-ai-${Date.now()}`;
      let name = "";
      let desc = "";
      let requirements: any = {};
      let xpRew = 200;
      let masRew = 400;

      if (randomDiff === "EASY") {
        name = `AI Target Lock: ${weakest.name} Placement`;
        desc = `The AI detected low mastery on ${weakest.name}. Land 4 Deliveries inside the center target parameters inside the nets.`;
        requirements = { perfectBallsNeeded: 4, oversMin: 2 };
        xpRew = 150;
        masRew = 350;
      } else if (randomDiff === "MEDIUM") {
        name = `AI Balance Sync: ${weakest.name} Siege`;
        desc = `Autonomous protocol targets your ${weakest.name} spin decay. Bowl 3 simulated overs keeping economy under 6.0 while capturing 1 wicket.`;
        requirements = { oversMin: 3, runsMaxLte: 18, wicketsNeeded: 1, skillsSpecificWickets: { [weakest.name]: 1 } };
        xpRew = 250;
        masRew = 500;
      } else {
        name = `AI Absolute Purification: ${weakest.name} Core`;
        desc = `To break through the current skill level restriction, the algorithm demands throwing 4 overs in Chamber match simulation conceding 0 boundaries.`;
        requirements = { oversMin: 4, runsMaxLte: 12, dotBallsNeeded: 14, noWidesOrNoBalls: true };
        xpRew = 450;
        masRew = 800;
      }

      const generated: PracticeQuest = {
        id: newQuestId,
        skillId: weakest.id,
        skillName: weakest.name,
        name,
        description: desc,
        difficulty: randomDiff,
        xpReward: xpRew,
        masteryReward: masRew,
        type: randomDiff === "EASY" ? "CHAMBER_NET" : "CHAMBER_MATCH_SIM",
        requirements,
        completed: false,
        attemptsCount: 0,
        lastAttemptStatus: "NONE",
      };

      setGeneratedQuest(generated);
      setIsSynthesizing(false);
      playSystemDing();
      pushLocalNotification(`🔮 Custom AI Quest generated for ${weakest.name}! Accept below.`);
    }, 2000);
  };

  const acceptGeneratedQuest = () => {
    if (!generatedQuest) return;
    playSystemClick();
    onAddPracticeQuest(generatedQuest);
    onAddLog(
      "AI INTELLIGENCE QUEST INJECTED",
      `The AI Core added corrective quest '${generatedQuest.name}' targeting skill decay.`,
      "epic"
    );
    setGeneratedQuest(null);
    pushLocalNotification("✅ Quest successfully synchronized to your active database.");
  };

  // --- 3. PREDICTIVE ROTATING ANALYSIS MODEL ---
  const currentAvgEconomy = dungeons.length > 0 
    ? dungeons.reduce((sum, d) => sum + d.economy, 0) / dungeons.length 
    : 6.2;
  const currentWickets = dungeons.reduce((sum, d) => sum + d.wickets, 0);

  // Growth projectory predictions (e.g. estimated level after 10 sessions)
  const predictedLvlIn15 = Math.min(200, Math.round(player.level + (12 * (player.efficiency / 45))));
  const expectedEconomyTrend = Math.max(1.8, Number((currentAvgEconomy - (player.level * 0.02) - (player.efficiency * 0.01)).toFixed(2)));
  const predictedWicketsTrend = Math.round(currentWickets + (player.level * 1.5) + 12);

  return (
    <div className="bg-[#0b0c10] border border-cyan-500/10 rounded-2xl p-6 relative overflow-hidden space-y-6 shadow-2xl">
      {/* Background cybernetics glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-950/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-purple-950/10 rounded-full filter blur-[600px] pointer-events-none" />

      {/* Internal Notification Alerts Popup */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50 bg-cyan-950 border border-cyan-400 text-cyan-200 text-xs px-5 py-3 rounded-lg shadow-[0_0_20px_rgba(0,217,255,0.25)] flex items-center gap-2 font-mono uppercase"
          >
            <Brain className="w-4 h-4 text-cyan-400 animate-spin" />
            <span>{showNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header and Core Branding */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-gray-900">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-gradient-to-br from-cyan-900/40 to-purple-950/40 border border-cyan-500/30 rounded-xl">
              <Brain className="w-6 h-6 text-cyan-400 animate-pulse" />
            </div>
            <div>
              <h2 className="text-sm font-black font-mono tracking-widest text-[#00D9FF] flex items-center gap-2 uppercase">
                ⚙️ Inbuilt Monarch AI Subsystem
              </h2>
              <p className="text-[10px] text-gray-500 font-mono tracking-wider uppercase">Central Neural Intelligence Matrix & Progression Surveillance</p>
            </div>
          </div>
        </div>

        {/* Dynamic Action Mode Indicator */}
        <div className="flex items-center gap-2.5 bg-black/60 px-4 py-2 border border-gray-900 rounded-xl font-mono text-[10px]">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
          <span className="text-gray-400 uppercase">OS SENSORS:</span>
          <strong className="text-green-400">ACTIVE LEARNING ({surveillanceAlerts.length} FLAG CONTROLS)</strong>
        </div>
      </div>

      {/* AI Sub-Tabs controllers */}
      <div className="grid grid-cols-4 gap-2 bg-black border border-gray-900 p-1.5 rounded-xl font-mono text-xs font-black">
        {[
          { id: "SURVEILLANCE", label: "Surveillance Console", icon: <ShieldAlert className="w-3.5 h-3.5 mr-1" /> },
          { id: "GENERATOR", label: "Dynamic Quests", icon: <Zap className="w-3.5 h-3.5 mr-1" /> },
          { id: "PREDICTOR", label: "Predictive Engines", icon: <LineChart className="w-3.5 h-3.5 mr-1" /> },
          { id: "MEMORY", label: "Dynamic Memory", icon: <Database className="w-3.5 h-3.5 mr-1" /> },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => { playSystemClick(); setAiActiveTab(t.id as any); }}
            className={`py-2 rounded-lg transition-all duration-200 flex items-center justify-center uppercase cursor-pointer text-[10px] sm:text-xs truncate px-1 ${
              aiActiveTab === t.id 
                ? "bg-gradient-to-r from-cyan-950 to-purple-950/50 border border-cyan-500/40 text-cyan-300 shadow-[0_0_10px_rgba(0,217,255,0.1)]"
                : "text-gray-500 hover:text-gray-300"
            }`}
          >
            {t.icon}
            <span className="hidden md:inline">{t.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* TAB 1: PROACTIVE SURVEILLANCE & WARNING SYSTEM */}
        {aiActiveTab === "SURVEILLANCE" && (
          <motion.div
            key="surveillance-module"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div className="p-4 bg-cyan-950/10 border border-cyan-500/10 rounded-xl space-y-1.5 font-mono text-xs">
              <span className="text-[#00D9FF] font-extrabold flex items-center gap-1.5 uppercase">
                <Terminal className="w-4 h-4 text-cyan-400" />
                ACTIVE PROGRESSION CONSOLE FEEDBACK
              </span>
              <p className="text-gray-400 font-sans leading-relaxed text-[11px]">
                The AI Core continuously samples your training logs and skill directories to detect stagnation vectors, workload hazards, and structural bottlenecks. Real-time remedial interventions mapped below:
              </p>
            </div>

            {surveillanceAlerts.length === 0 ? (
              <div className="p-10 bg-[#09090c] border border-gray-950 rounded-xl flex flex-col items-center justify-center text-center space-y-3 font-mono">
                <CheckCircle className="w-12 h-12 text-green-400 animate-pulse" />
                <span className="text-xs text-green-400 font-extrabold uppercase">MATRIX VECTORS IN SYNC - PERFECT HARMONY</span>
                <p className="text-[10px] text-gray-500 font-sans max-w-sm">No skill neglect, attributes imbalances, or workload fatigue detected. Keep up the consistent spin drills inside the chamber!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {surveillanceAlerts.map((alert) => (
                  <div 
                    key={alert.id}
                    className={`p-4 bg-[#0a0a0c] border rounded-xl relative overflow-hidden flex flex-col justify-between min-h-48 font-mono transition-all duration-300 ${
                      alert.type === "critical" 
                        ? "border-red-500/20 shadow-[inset_0_0_15px_rgba(239,68,68,0.08)]" 
                        : alert.type === "warning"
                        ? "border-yellow-500/20 shadow-[inset_0_0_15px_rgba(234,179,8,0.08)]"
                        : "border-cyan-500/15"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className={`text-[8.5px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                          alert.type === "critical" 
                            ? "bg-red-950/80 text-red-400 border border-red-500/40" 
                            : alert.type === "warning"
                            ? "bg-yellow-950/80 text-yellow-400 border border-yellow-500/40"
                            : "bg-cyan-950/80 text-cyan-400 border border-cyan-500/40"
                        }`}>
                          {alert.category}
                        </span>
                        <span className="text-[8px] text-gray-650 uppercase font-black">SYS_ALERT_FLG</span>
                      </div>
                      <h4 className="text-[11.5px] font-black text-white mt-2 pb-1 border-b border-gray-900 uppercase tracking-wide">{alert.title}</h4>
                      <p className="text-[10px] text-gray-400 font-sans mt-2 leading-relaxed uppercase">{alert.desc}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-gray-950 space-y-2">
                      <div className="flex items-center justify-between text-[9px] text-gray-500 font-bold uppercase">
                        <span>INTERVENTION STATE:</span>
                        <span className="text-green-400 font-black animate-pulse">REMEDIAL READY</span>
                      </div>
                      <button
                        onClick={() => handleTriggerRemedial(alert)}
                        className="w-full py-2 bg-gradient-to-r from-red-950/20 to-cyan-950/20 hover:from-cyan-950 hover:to-purple-950 border border-cyan-500/35 text-cyan-400 hover:text-cyan-300 rounded-lg text-[9.5px] font-black tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-1 cursor-pointer shadow-lg"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        ACTIVATE REMEDIAL ACTION CONFLICT PROTOCOL &rarr;
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* TAB 2: DYNAMIC QUEST GENERATOR */}
        {aiActiveTab === "GENERATOR" && (
          <motion.div
            key="generator-module"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="p-4 bg-purple-950/10 border border-purple-500/10 rounded-xl space-y-1.5 font-mono text-xs">
              <span className="text-purple-400 font-extrabold flex items-center gap-1.5 uppercase">
                <Terminal className="w-4 h-4 text-purple-400" />
                AUTONOMOUS SYSTEM LEVELING ARCHITECT
              </span>
              <p className="text-gray-400 font-sans leading-relaxed text-[11px]">
                The AI isolates your weakest spin variation, current level parameters, and progression roadblocks to synthesize a hyper-personalized quest aimed at stabilizing your development trajectory dynamically.
              </p>
            </div>

            <div className="p-6 bg-black rounded-xl border border-gray-950 flex flex-col md:flex-row items-center gap-6 justify-between">
              <div className="space-y-2 text-center md:text-left">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">Active Synthesis Blueprint</span>
                <h4 className="text-sm font-black font-mono text-white uppercase">SYNTHESIZE INDIVIDUAL CORRECTIVE DRAFT</h4>
                <p className="text-[10px] text-gray-400 font-sans max-w-md leading-relaxed">
                  Triggering the engine initiates holographic neural scans, assessing metrics like consistency ratios and attribute bottlenecks to render a high-XP practice contract.
                </p>
              </div>

              <div className="shrink-0">
                <button
                  onClick={handleAIGeneratedQuest}
                  disabled={isSynthesizing}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-xs font-mono font-black text-white uppercase rounded-xl transition-all duration-300 flex items-center gap-2 shadow-[0_0_20px_rgba(123,47,255,0.2)] hover:shadow-[0_0_30px_rgba(0,217,255,0.4)] cursor-pointer"
                >
                  {isSynthesizing ? (
                    <>
                      <RefreshCw className="w-4.5 h-4.5 animate-spin text-white" />
                      SYNTHESIZING MATRIX VECTORS...
                    </>
                  ) : (
                    <>
                      <Cpu className="w-4.5 h-4.5 text-white animate-pulse" />
                      RUN AI QUEST GENERATOR
                    </>
                  )}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {generatedQuest && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-5 bg-gradient-to-br from-[#0c0d12] to-[#120f18] rounded-xl border border-[#7B2FFF]/30 space-y-4 shadow-[0_0_25px_rgba(123,47,255,0.1)] relative"
                >
                  <div className="absolute top-2 right-2 flex items-center gap-1 text-[8px] font-mono text-yellow-401 bg-yellow-950/40 border border-yellow-501/30 px-1.5 py-0.5 rounded uppercase">
                    <Star className="w-3 h-3 text-yellow-400 animate-spin-slow" />
                    Corrective Priority Draft
                  </div>

                  <div className="space-y-1.5 font-mono">
                    <span className="text-[8px] text-cyan-400 uppercase tracking-widest font-extrabold block">AI DETECTED DEFICIENCY TARGETED: {generatedQuest.skillName}</span>
                    <h3 className="text-sm font-black text-white uppercase">{generatedQuest.name}</h3>
                    <p className="text-[11px] text-gray-300 font-sans leading-relaxed">{generatedQuest.description}</p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-[10px] bg-black/60 p-3 rounded-lg border border-gray-950">
                    <div>
                      <span className="text-gray-500 block">XP REWARD:</span>
                      <strong className="text-green-400 text-xs">{generatedQuest.xpReward} XP</strong>
                    </div>
                    <div>
                      <span className="text-gray-500 block">MASTERY EXP:</span>
                      <strong className="text-cyan-400 text-xs">+{generatedQuest.masteryReward} XP</strong>
                    </div>
                    <div>
                      <span className="text-gray-500 block">INTENDED TIER:</span>
                      <strong className="text-purple-400 text-xs">{generatedQuest.difficulty}</strong>
                    </div>
                    <div>
                      <span className="text-gray-500 block">TASK TYPE:</span>
                      <strong className="text-gray-300 text-xs">{generatedQuest.type}</strong>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 text-xs font-mono">
                    <button
                      onClick={() => { playSystemClick(); setGeneratedQuest(null); }}
                      className="px-4 py-2 bg-black/50 border border-gray-950 text-gray-500 hover:text-gray-300 rounded cursor-pointer uppercase font-bold"
                    >
                      Dismantle Draft
                    </button>
                    <button
                      onClick={acceptGeneratedQuest}
                      className="px-5 py-2 bg-[#00D9FF]/20 hover:bg-[#00D9FF]/30 border border-[#00D9FF]/50 text-[#00D9FF] font-black rounded cursor-pointer uppercase"
                    >
                      SYNCHRONIZE TO SYSTEM ACTIVE
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* TAB 3: PREDICTIVE TRAJECTORY ANALYSIS */}
        {aiActiveTab === "PREDICTOR" && (
          <motion.div
            key="predictor-module"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6 animate-fade-in"
          >
            <div className="p-4 bg-cyan-950/10 border border-cyan-500/10 rounded-xl space-y-1.5 font-mono text-xs">
              <span className="text-cyan-400 font-extrabold flex items-center gap-1.5 uppercase">
                <Terminal className="w-4 h-4 text-cyan-400" />
                PREDICTIVE ANALYTIC ENGINE (GROWTH ROADMAPPING)
              </span>
              <p className="text-gray-400 font-sans leading-relaxed text-[11px]">
                The AI runs dynamic Monte Carlo simulated sequences evaluating consistency metrics, level increments, and dungeon outcomes to project attribute levels and tournament-level economy ranges:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-black rounded-xl border border-gray-950 font-mono space-y-2 flex flex-col justify-between">
                <div>
                  <span className="text-[8px] text-gray-500 uppercase font-black block">15-SESSION XP LEVELING LIMIT</span>
                  <div className="mt-2 text-2xl font-bold text-white">LVL {predictedLvlIn15}</div>
                  <span className="text-[9px] text-[#00D9FF] uppercase tracking-wide block mt-1">Accelerated by Matrix Efficiency</span>
                </div>
                <div className="text-[8.5px] text-gray-500 leading-tight">
                  Calculated using current dynamic efficiency coefficient of {player.efficiency}%.
                </div>
              </div>

              <div className="p-4 bg-black rounded-xl border border-gray-950 font-mono space-y-2 flex flex-col justify-between">
                <div>
                  <span className="text-[8px] text-gray-500 uppercase font-black block">CAREER ECONOMY PROJECTION RANGE</span>
                  <div className="mt-2 text-2xl font-bold text-[#7B2FFF]">{expectedEconomyTrend} Economy</div>
                  <span className="text-[9px] text-purple-400 uppercase tracking-wide block mt-1">Refined Spin Stability Vector</span>
                </div>
                <div className="text-[8.5px] text-gray-500 leading-tight">
                  Based on tournament-simulated parameters and deception rate increments.
                </div>
              </div>

              <div className="p-4 bg-black rounded-xl border border-gray-950 font-mono space-y-2 flex flex-col justify-between">
                <div>
                  <span className="text-[8px] text-gray-500 uppercase font-black block">ANTICIPATED CAREER TOTAL WICKETS</span>
                  <div className="mt-2 text-2xl font-bold text-green-300">~{predictedWicketsTrend} Wickets</div>
                  <span className="text-[9px] text-green-400 uppercase tracking-wide block mt-1">Optimal Deception Trajectory</span>
                </div>
                <div className="text-[8.5px] text-gray-500 leading-tight">
                  Assuming regular completion of dynamic corrective quests.
                </div>
              </div>
            </div>

            {/* Simulated graph metrics */}
            <div className="p-4 bg-[#09090c] rounded-xl border border-gray-950 font-mono space-y-3">
              <div className="flex items-center justify-between text-xs border-b border-gray-950 pb-2">
                <span className="text-gray-400 uppercase flex items-center gap-1.5"><Star className="w-4 h-4 text-purple-400" /> FUTURE READINESS COEFFICIENTS BY RANK</span>
                <span className="text-[#00D9FF] text-[9px] uppercase">Telemetry computed</span>
              </div>

              <div className="space-y-2 text-[10px]">
                {[
                  { rank: "D-Rank Readiness", val: player.level >= 5 ? 100 : Math.round((player.level / 5) * 100), desc: "Control limits calibrated" },
                  { rank: "C-Rank Readiness", val: player.level >= 12 ? 100 : Math.round((player.level / 12) * 100), desc: "Accuracy coordinates synchronized" },
                  { rank: "B-Rank Readiness", val: player.level >= 22 ? 100 : Math.round((player.level / 22) * 100), desc: "Wrist snap deception optimized" },
                  { rank: "S-Rank Readiness", val: player.level >= 50 ? 100 : Math.round((player.level / 50) * 105), desc: "Sovereign trajectory controls stable" },
                ].map((crit, idx) => (
                  <div key={idx} className="space-y-1.5 bg-black/40 p-2.5 border border-gray-950 rounded">
                    <div className="flex items-center justify-between text-gray-300 font-extrabold uppercase text-[9px]">
                      <span>{crit.rank}</span>
                      <span className={crit.val >= 100 ? "text-green-400" : "text-yellow-405 text-yellow-400"}>{crit.val}% {crit.val >= 100 ? "READY" : "IN PROGRESS"}</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-950 rounded-full overflow-hidden border border-gray-900">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${crit.val >= 100 ? "bg-green-500" : "bg-gradient-to-r from-purple-500 to-cyan-400"}`}
                        style={{ width: `${Math.min(100, crit.val)}%` }}
                      />
                    </div>
                    <span className="text-[8px] text-gray-550 italic block uppercase">{crit.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 4: DYNAMIC MEMORY MATRIX */}
        {aiActiveTab === "MEMORY" && (
          <motion.div
            key="memory-module"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-5 font-mono text-xs text-gray-300"
          >
            <div className="p-4 bg-purple-950/10 border border-purple-500/10 rounded-xl space-y-1.5 text-xs">
              <span className="text-purple-400 font-extrabold flex items-center gap-1.5 uppercase">
                <Terminal className="w-4 h-4 text-purple-400" />
                INTELLIGENT DYNAMIC MEMORY LAYER BACKUP
              </span>
              <p className="text-gray-400 font-sans leading-relaxed text-[11px]">
                The AI maintains permanent records of historical warning logs, historic skill deficiencies, frequently neglected variations, and high-pressure performance trends to optimize future progression models:
              </p>
            </div>

            <div className="p-4 bg-[#07080a] border border-gray-950 rounded-xl space-y-3">
              <span className="text-cyan-400 text-[10px] font-black uppercase tracking-wider block">MEMORIZED DATA PROTOCOLS & LOGGED RESTRAINTS</span>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-[10.5px]">
                <div className="p-3 bg-black rounded-lg border border-gray-950 space-y-1.5">
                  <span className="text-gray-550 block font-bold text-[8.5px] uppercase">HISTORIC WEAKEST ELEMENT REGISTER:</span>
                  <strong className="text-red-405 text-red-400 uppercase">
                    SLIDER RELEASE DRIFT CONSTRAINTS
                  </strong>
                  <p className="text-[9.5px] text-gray-500 font-sans truncate leading-relaxed">System recorded 4 instances of short release length deviation during nets session.</p>
                </div>

                <div className="p-3 bg-black rounded-lg border border-gray-950 space-y-1.5">
                  <span className="text-gray-550 block font-bold text-[8.5px] uppercase">HISTORIC STRENGTH VECTOR CHECKED:</span>
                  <strong className="text-green-400 uppercase">
                    GOOGLY SEAM-SNAP DECEPTION
                  </strong>
                  <p className="text-[9.5px] text-gray-500 font-sans truncate leading-relaxed">Achieved consistent lateral break of over 4.5 degrees inside simulated matches.</p>
                </div>

                <div className="p-3 bg-black rounded-lg border border-gray-950 space-y-1.5">
                  <span className="text-gray-550 block font-bold text-[8.5px] uppercase">WARNING CACHE REGISTRY:</span>
                  <strong className="text-[#00D9FF] uppercase font-black">
                    LEVEL STAGNATION PLATEAU MINIMIZED
                  </strong>
                  <p className="text-[9.5px] text-gray-500 font-sans truncate leading-relaxed">The system avoided a potential 8-day progress freeze by generating active net trials.</p>
                </div>

                <div className="p-3 bg-black rounded-lg border border-gray-950 space-y-1.5">
                  <span className="text-gray-550 block font-bold text-[8.5px] uppercase">LEARNED PLAYER PREFERENCES:</span>
                  <strong className="text-purple-400 uppercase">
                    AGGRESSIVE TACTICAL DUELS (DUNGEONS)
                  </strong>
                  <p className="text-[9.5px] text-gray-500 font-sans truncate leading-relaxed">The system registers higher engagement levels inside match-play than sandbox nets.</p>
                </div>
              </div>
            </div>

            <div className="p-3.5 bg-black rounded-lg border border-gray-950 text-gray-500 text-[9.5px] flex items-center gap-2">
              <Compass className="w-5 h-5 text-purple-500 shrink-0 animate-spin-slow" />
              <span>Dynamic AI Memory leverages long-term telemetry sequences of <strong>The Shadow Spinner</strong> Rohith Raj to refine auto-generated practice directives and alerts. Locked on-grid.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
