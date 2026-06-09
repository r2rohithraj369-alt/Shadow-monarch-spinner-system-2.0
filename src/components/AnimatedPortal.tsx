import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Trophy, Zap, Compass, AlertTriangle, 
  CheckCircle, Flame, Star, ShieldCheck, ChevronRight,
  Info, AlertOctagon, HelpCircle 
} from "lucide-react";
import { playSystemClick, playSystemError, playSystemLevelUp, playPortalSwoosh } from "../utils/audio";
import { PracticeQuest } from "../types";

interface AnimatedPortalProps {
  onSuccess: (rankPassed: string, proposedTitle: string) => void;
  onFailure: () => void;
  attemptsLeft: number;
  completed: boolean;
  failed: boolean;
  nextTitleProposed: string;
  challengeText: string;
  currentLevel: number;
  currentControl: number;
  isQuestCompleted: boolean;
  nextStatus: string;
  onAcknowledge?: () => void;
  
  // Custom interactive testing quest props
  practiceQuests?: PracticeQuest[];
  activePracticeQuestId?: string | null;
  onActivatePracticeQuest?: (questId: string | null) => void;
  onAddPracticeQuest?: (quest: PracticeQuest) => void;
  onNavigateToTab?: (tabId: string) => void;
  weakestSkillName?: string;
  weakestSkillId?: string;
}

export default function AnimatedPortal({
  onSuccess,
  onFailure,
  attemptsLeft,
  completed,
  failed,
  nextTitleProposed,
  challengeText,
  currentLevel,
  currentControl,
  isQuestCompleted,
  nextStatus = "D-Rank",
  onAcknowledge,
  practiceQuests = [],
  activePracticeQuestId = null,
  onActivatePracticeQuest,
  onAddPracticeQuest,
  onNavigateToTab,
  weakestSkillName = "LEG BREAK",
  weakestSkillId = "s1"
}: AnimatedPortalProps) {
  
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  // Define required standards based on next status
  let reqLevel = 15;
  let reqControl = 60;
  let reqQuestLabel = "Quest";

  if (nextStatus === "D-Rank") {
    reqLevel = 5;
    reqControl = 45;
    reqQuestLabel = "D-Rank Prep";
  } else if (nextStatus === "C-Rank") {
    reqLevel = 12;
    reqControl = 55;
    reqQuestLabel = "C-Rank Prep";
  } else if (nextStatus === "B-Rank") {
    reqLevel = 22;
    reqControl = 65;
    reqQuestLabel = "B-Rank Prep";
  } else if (nextStatus === "A-Rank") {
    reqLevel = 35;
    reqControl = 70;
    reqQuestLabel = "A-Rank Prep";
  } else if (nextStatus === "S-Rank") {
    reqLevel = 50;
    reqControl = 75;
    reqQuestLabel = "S-Rank Prep";
  } else if (nextStatus === "SS-Rank") {
    reqLevel = 70;
    reqControl = 80;
    reqQuestLabel = "SS-Rank Prep";
  } else if (nextStatus === "SSS-Rank") {
    reqLevel = 90;
    reqControl = 85;
    reqQuestLabel = "SSS-Rank Prep";
  } else {
    // Monarch Realm
    reqLevel = 100;
    reqControl = 90;
    reqQuestLabel = "Monarch Trial";
  }

  const levelSufficient = currentLevel >= reqLevel;
  const controlSufficient = currentControl >= reqControl;
  // gate baseline is unlocked if level and control constraints are met
  const gateUnlocked = levelSufficient && controlSufficient;

  // Check if testing quest already exists or is completed
  const ascensionQuest = practiceQuests.find(q => q.id === "ascension-testing-quest");
  const isQuestFinished = ascensionQuest?.completed === true;
  const isQuestSelected = activePracticeQuestId === "ascension-testing-quest";

  const handleStartAscensionTrial = () => {
    playSystemClick();
    setIsSynthesizing(true);

    setTimeout(() => {
      setIsSynthesizing(false);
      const targetQuestId = "ascension-testing-quest";

      if (onAddPracticeQuest && !ascensionQuest) {
        const newQuest: PracticeQuest = {
          id: targetQuestId,
          skillId: weakestSkillId,
          skillName: weakestSkillName,
          name: `Ascension Trial: ${nextStatus} Eligibility Check`,
          description: `Deliver at least 12 Perfect Balls of ${weakestSkillName} inside the Evolution Chamber to verify your dynamic release and claim rank ascension!`,
          difficulty: "MONARCH",
          xpReward: 500,
          masteryReward: 800,
          type: "CHAMBER_NET",
          requirements: {
            perfectBallsNeeded: 12,
            oversMin: 5
          },
          completed: false,
          attemptsCount: 0,
          lastAttemptStatus: "NONE"
        };
        onAddPracticeQuest(newQuest);
      }

      if (onActivatePracticeQuest) {
        onActivatePracticeQuest(targetQuestId);
      }

      if (onNavigateToTab) {
        onNavigateToTab("EVOLUTION_CHAMBER");
      }
    }, 1500);
  };

  const handleClaimSuccess = () => {
    playSystemClick();
    onSuccess(nextStatus, nextTitleProposed || "Monarch Shadow");
  };

  return (
    <div className="relative flex flex-col items-center justify-center p-6 bg-[#030303] rounded-2xl border-2 border-[#7B2FFF]/30 shadow-[0_0_35px_rgba(123,47,255,0.15)] max-w-xl mx-auto overflow-hidden">
      
      {/* Royal Background Radial gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-purple-950/5 to-black pointer-events-none" />

      {/* HEADER SECTION */}
      <div className="text-center space-y-1 w-full pb-3 border-b border-gray-950 mb-4 z-10">
        <span className="text-[10px] text-yellow-400 font-mono tracking-[0.25em] font-black uppercase block">THE PROVING GROUND GATEWAYS</span>
        <h3 className="text-base font-black font-mono tracking-wider text-white uppercase flex items-center justify-center gap-1.5">
          <Trophy className="w-4 h-4 text-purple-400" />
          RANK ASCENSION GATE: {nextStatus} ({nextTitleProposed})
        </h3>
      </div>

      {/* COMPLETED SUCCESSFUL SCREEN */}
      {completed ? (
        <div className="p-8 text-center space-y-4 w-full z-10 relative">
          <div className="w-16 h-16 rounded-full bg-emerald-950/40 border border-emerald-500/40 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(16,185,129,0.3)] animate-pulse">
            <ShieldCheck className="w-8 h-8 text-emerald-400" />
          </div>
          <div className="space-y-1">
            <h4 className="text-emerald-400 font-mono text-sm font-black uppercase tracking-wider">RANK ASCENSION SECURED!</h4>
            <p className="text-xs text-gray-305 text-gray-400 leading-relaxed font-sans max-w-sm mx-auto">
              The system telemetry confirms you successfully cleared the testing trial! Your profile is permanently upgraded with enhanced spin limiters.
            </p>
          </div>
          <div className="p-4 bg-gradient-to-r from-green-950/20 to-black/80 border border-emerald-950 rounded text-center font-mono">
            <span className="text-[9px] text-[#7B2FFF] uppercase block tracking-wider font-bold">SOVEREIGN PROFILE CLASSIFICATION</span>
            <span className="text-lg font-black text-white block mt-1 uppercase">ROHITH RAJ — {nextStatus}</span>
            <span className="text-[10px] text-gray-500 block mt-0.5">Title Unlocked: <strong className="text-emerald-400">{nextTitleProposed || "The Phantom Bowler"}</strong></span>
          </div>

          {onAcknowledge && (
            <button
              onClick={onAcknowledge}
              className="mt-4 px-6 py-2.5 bg-gradient-to-r from-emerald-900 to-green-950/80 hover:from-emerald-800 text-green-400 border border-green-500/40 rounded font-mono text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.15)]"
            >
              ACKNOWLEDGE AND PREPARE NEXT RANK GATEWAY &rarr;
            </button>
          )}
        </div>
      ) : (
        <div className="w-full relative z-10 space-y-4">
          {/* BASELINE REQUIREMENTS HUD */}
          <div className="bg-[#0a0a0c] p-4.5 rounded-xl border border-gray-950 text-left space-y-3">
            <span className="text-[9px] text-[#7B2FFF] font-mono tracking-[0.15em] font-extrabold block uppercase">ACTIVE GATE PRE-REQUISITE CHECKLISTS</span>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10.5px] font-mono text-gray-300">
              {/* Req 1: Level */}
              <div className={`p-2 rounded border flex flex-col justify-between ${levelSufficient ? "bg-green-950/15 border-green-500/20" : "bg-red-950/15 border-red-500/20"}`}>
                <span className="text-gray-500 text-[8px] uppercase">1. Player Level</span>
                <span className="font-bold text-white mt-1">LV {currentLevel} / {reqLevel}</span>
                <span className={`text-[8.5px] mt-1 ${levelSufficient ? "text-emerald-400 font-bold" : "text-red-400"}`}>
                  {levelSufficient ? "Unlocked ✓" : `Needs Level ${reqLevel}`}
                </span>
              </div>

              {/* Req 2: Control */}
              <div className={`p-2 rounded border flex flex-col justify-between ${controlSufficient ? "bg-green-950/15 border-green-500/20" : "bg-red-950/15 border-red-500/20"}`}>
                <span className="text-gray-500 text-[8px] uppercase">2. Accuracy Cap</span>
                <span className="font-bold text-white mt-1">Control {currentControl} / {reqControl}</span>
                <span className={`text-[8.5px] mt-1 ${controlSufficient ? "text-emerald-400 font-bold" : "text-red-400"}`}>
                  {controlSufficient ? "Unlocked ✓" : `Needs ${reqControl} Accuracy`}
                </span>
              </div>
            </div>

            {!gateUnlocked ? (
              <div className="flex items-start gap-2 bg-red-950/15 border-2 border-red-500/35 p-3 rounded-lg text-xs text-gray-400 leading-relaxed font-sans">
                <AlertOctagon className="w-4 h-4 text-red-500 shrink-0 mt-0.5 animate-pulse" />
                <span>
                  <strong>THE GATE IS SEALED.</strong> You cannot initiate the Proving Ground until all baseline level and calibration stats are satisfied. Keep bowling in training to unlock!
                </span>
              </div>
            ) : (
              <div className="bg-emerald-950/10 border border-emerald-500/20 p-2 text-center text-emerald-400 text-[10px] font-mono uppercase font-bold tracking-wide">
                ✓ ALL PRE-REQUISITES SATISFIED. MATRIX CHANNELS READIED.
              </div>
            )}
          </div>

          {/* ACTIVE QUESTE/TRIAL INTERFACE */}
          {gateUnlocked && (
            <div className="bg-black/60 border border-gray-900 rounded-xl p-4.5 space-y-4 font-mono">
              <span className="text-[9.5px] text-[#00D4FF] font-black uppercase tracking-wider block border-b border-gray-900 pb-1.5">
                ASCENSION TESTING DIRECTIVE MONITOR
              </span>

              {isSynthesizing ? (
                <div className="py-6 flex flex-col items-center justify-center space-y-3">
                  <div className="w-10 h-10 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                  <span className="text-xs text-purple-400 font-bold tracking-widest uppercase animate-pulse">SYNTHESIZING CORRECTIVE PROVING GATE...</span>
                </div>
              ) : isQuestFinished ? (
                /* Quest Cleared - Ready for promotion claim! */
                <div className="space-y-4">
                  <div className="p-3.5 bg-emerald-950/15 border-2 border-emerald-500/30 rounded-xl space-y-1">
                    <span className="text-xs font-bold text-emerald-400 block uppercase">✓ TRIAL OBJECTIVE CLEARED!</span>
                    <p className="text-[11px] text-gray-400 font-sans leading-relaxed">
                      You successfully bowled 12 Perfect Balls of <strong>{weakestSkillName}</strong> inside the Evolution Chamber! State calibration is complete. Claim your rank now.
                    </p>
                  </div>

                  <button
                    onClick={handleClaimSuccess}
                    className="w-full py-3 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-black font-black text-xs tracking-widest uppercase rounded-lg border border-white/10 transition-all duration-300 transform active:scale-[0.98] shadow-[0_0_20px_rgba(16,185,129,0.3)] cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Star className="w-4 h-4 fill-black animate-spin" />
                    DECREE ASCENSION PERFECT & CLAIM {nextStatus} &rarr;
                  </button>
                </div>
              ) : ascensionQuest ? (
                /* Quest Active but NOT Cleared Yet */
                <div className="space-y-4">
                  <div className="p-4 bg-purple-950/15 border-l-4 border-[#7B2FFF] rounded-r-xl space-y-1 shadow-inner">
                    <span className="text-[9.5px] text-[#7B2FFF] font-black tracking-widest block uppercase">TRIAL IN PLAY: {ascensionQuest.name}</span>
                    <p className="text-xs text-gray-300 font-sans leading-relaxed mt-1">
                      Target: Land <strong className="text-white">12 Perfect deliveries</strong> of <strong className="text-purple-400">{weakestSkillName}</strong> inside the spin training net.
                    </p>
                    <div className="pt-2 flex items-center justify-between text-[10px] uppercase font-bold text-yellow-500">
                      <span>Telemetry Feed:</span>
                      <span className="animate-pulse">Active & Syncing...</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onNavigateToTab && onNavigateToTab("EVOLUTION_CHAMBER")}
                    className="w-full py-3.5 bg-gradient-to-r from-[#7B2FFF]/80 to-indigo-900 hover:from-[#7B2FFF] hover:to-indigo-805 text-white font-black text-xs tracking-widest uppercase rounded-lg border border-purple-500/30 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Zap className="w-4 h-4 animate-bounce" />
                    GO TO EVOLUTION CHAMBER TO COMPLETE TRIAL &rarr;
                  </button>
                </div>
              ) : (
                /* Proving Quest needs to be initialized */
                <div className="space-y-4">
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    To satisfy ascension matrix requirements, you must clear the <strong>{nextStatus} Testing Quest</strong>. The system has diagnosed your lowest mastery index as <strong>{weakestSkillName}</strong>. You must land 12 Perfect balls of {weakestSkillName} inside the chamber nets to prove your skill limits are ready to evolve.
                  </p>

                  <button
                    onClick={handleStartAscensionTrial}
                    className="w-full py-3.5 bg-gradient-to-r from-[#7B2FFF] to-indigo-900 hover:from-[#8d47ff] hover:to-indigo-800 text-white font-black text-xs tracking-widest uppercase rounded-lg border border-white/10 transition-all duration-300 shadow-[0_0_20px_rgba(123,47,255,0.25)] cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
                    ACTIVATE ASCENSION TESTING TRIAL &rarr;
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
