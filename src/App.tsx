import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity,
  Award,
  BookOpen,
  Calendar,
  Compass,
  Cpu,
  Flame,
  History,
  Info,
  Layers,
  LineChart,
  ListTodo,
  Lock,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
  Skull,
  Sparkles,
  Swords,
  Trophy,
  User,
  Zap,
  Menu,
  X,
} from "lucide-react";

import GlintingBackground from "./components/GlintingBackground";
import AnimatedPortal from "./components/AnimatedPortal";
import AttributesPanel from "./components/AttributesPanel";
import EvolutionChamber from "./components/EvolutionChamber";
import SkillInventory from "./components/SkillInventory";
import DungeonReport from "./components/DungeonReport";
import SystemDirectives from "./components/SystemDirectives";
import ChronicleLog from "./components/ChronicleLog";
import ForecastEngine from "./components/ForecastEngine";
import AIEcosystemCore from "./components/AIEcosystemCore";
import { Brain } from "lucide-react";
import { cloudSync, UnifiedProfile } from "./utils/cloudSyncManager";
import { getSupabase } from "./utils/supabaseClient";
import CloudPortalAccess from "./components/CloudPortalAccess";

import {
  PlayerProfile,
  Attribute,
  SkillItem,
  SystemDirective,
  DungeonRecord,
  EvolutionLogEntry,
  AIAnalysisResponse,
  AscensionState,
  SkillRarity,
  PracticeQuest,
} from "./types";
import { getSkillTitle } from "./utils/skillTitles";
import { VolumeX, Volume2, Music } from "lucide-react";
import { evaluateQuestCompletion } from "./components/EvolutionChamber";
import { audioManager } from "./utils/audioManager";

export function getNextStatusOf(currentRank: string): string {
  switch (currentRank) {
    case "E-Rank": return "D-Rank";
    case "D-Rank": return "C-Rank";
    case "C-Rank": return "B-Rank";
    case "B-Rank": return "A-Rank";
    case "A-Rank": return "S-Rank";
    case "S-Rank": return "SS-Rank";
    case "SS-Rank": return "SSS-Rank";
    case "SSS-Rank": return "Shadow Monarch";
    case "Shadow Monarch": return "Frost Shadow Monarch";
    case "Frost Shadow Monarch": return "Iron Shadow Monarch";
    case "Iron Shadow Monarch": return "Feral Shadow Monarch";
    case "Feral Shadow Monarch": return "Plague Shadow Monarch";
    case "Plague Shadow Monarch": return "Flame Shadow Monarch";
    case "Flame Shadow Monarch": return "Abyssal Shadow Monarch";
    case "Abyssal Shadow Monarch": return "Absolute Shadow Monarch";
    default: return "Absolute Shadow Monarch";
  }
}

export function getAscensionRequirementsForNextRank(nextRank: string): { proposedTitle: string; challengeDescription: string; levelNeeded: number; controlNeeded: number } {
  switch (nextRank) {
    case "D-Rank":
      return {
        proposedTitle: "The Calibration Novice",
        challengeDescription: "Establish dynamic spin coordinates. Log 1 complete training session in the nets with at least 4 perfect balls.",
        levelNeeded: 5,
        controlNeeded: 45,
      };
    case "C-Rank":
      return {
        proposedTitle: "The Grid Controller",
        challengeDescription: "Satisfy basic wrist snap and drift setups. Achieve at least 15 dot balls or land 10 deliveries near the batsmen's toes.",
        levelNeeded: 12,
        controlNeeded: 55,
      };
    case "B-Rank":
      return {
        proposedTitle: "The Deception Adept",
        challengeDescription: "Prove intermediate spin trajectory deception. Upgrade Googly to level 5, and restrict batsman target runs to under 25.",
        levelNeeded: 22,
        controlNeeded: 65,
      };
    case "A-Rank":
      return {
        proposedTitle: "The Trajectory Controller",
        challengeDescription: "Execute elite length control variants under pressure. Complete 1 Pressure challenge with under 18 runs conceded.",
        levelNeeded: 35,
        controlNeeded: 70,
      };
    case "S-Rank":
      return {
        proposedTitle: "Elite Sovereign Bowler",
        challengeDescription: "Attain elite visual deflection variables. Capture 3 wickets inside a single match dungeon using Flipper setups.",
        levelNeeded: 50,
        controlNeeded: 75,
      };
    case "SS-Rank":
      return {
        proposedTitle: "The Shadow Sentinel",
        challengeDescription: "Demonstrate supreme endurance. Bowl 20 legal overs inside the Evolution Chamber while maintaining an economy rate below 5.0.",
        levelNeeded: 70,
        controlNeeded: 80,
      };
    case "SSS-Rank":
      return {
        proposedTitle: "Absolute Mortal Apex",
        challengeDescription: "Complete the ultimate mortal trials under loaded stress. Defeat extreme match simulator pressure conceding zero boundaries.",
        levelNeeded: 90,
        controlNeeded: 85,
      };
    case "Shadow Monarch":
      return {
        proposedTitle: "The Shadow Monarch",
        challengeDescription: "Ascend past the mortal bounds of spin technology. Master 'Absolute Arcane Drift' metrics and unlock all 5 core skills.",
        levelNeeded: 100,
        controlNeeded: 90,
      };
    case "Frost Shadow Monarch":
      return {
        proposedTitle: "Frost Shadow Sovereign",
        challengeDescription: "Shatter the batsman's footwork with absolute glacial zero shadow-drift and frozen length variations.",
        levelNeeded: 110,
        controlNeeded: 92,
      };
    case "Iron Shadow Monarch":
      return {
        proposedTitle: "Iron Shadow Sovereign",
        challengeDescription: "Solidify shadow-stamina density limits. Unbreakable line and length control and iron grip spin stability.",
        levelNeeded: 120,
        controlNeeded: 94,
      };
    case "Feral Shadow Monarch":
      return {
        proposedTitle: "Feral Shadow Sovereign",
        challengeDescription: "Infuse raw primal speed and beast-like deception into spin delivery angles. Fierce strike rate dominance.",
        levelNeeded: 130,
        controlNeeded: 96,
      };
    case "Plague Shadow Monarch":
      return {
        proposedTitle: "Plague Shadow Sovereign",
        challengeDescription: "Infect the batsman's strike zone parameters with dark corrosive shadow spin paths that trigger fatal defensive errors.",
        levelNeeded: 145,
        controlNeeded: 97,
      };
    case "Flame Shadow Monarch":
      return {
        proposedTitle: "Flame Shadow Sovereign",
        challengeDescription: "Engage spectral flame-like spin rate spikes. Complete a 5-over sequence under high load without conceding boundaries.",
        levelNeeded: 160,
        controlNeeded: 98,
      };
    case "Abyssal Shadow Monarch":
      return {
        proposedTitle: "Abyssal Shadow Sovereign",
        challengeDescription: "Annihilate defender coordinates. Completely silence batsmen using abyssal void drift and unpredictable spin release.",
        levelNeeded: 180,
        controlNeeded: 99,
      };
    case "Absolute Shadow Monarch":
      return {
        proposedTitle: "Absolute Supreme Shadow Monarch",
        challengeDescription: "Claim absolute sovereign dominion over the entire spin cosmos. Total average attribute score must hit the immaculate 1000 limit.",
        levelNeeded: 200,
        controlNeeded: 100,
      };
    default:
      return {
        proposedTitle: "Absolute Supreme Overlord",
        challengeDescription: "Cosmological terminal limit. Maximize overall rotation variables to manifest absolute power.",
        levelNeeded: 200,
        controlNeeded: 100,
      };
  }
}


// DEFAULT COGNITIVE GRID VALUES
const INITIAL_PLAYER: PlayerProfile = {
  name: "ROHITH RAJ",
  title: "E-Rank Rookie",
  level: 0,
  xp: 0,
  xpToNextLevel: 250,
  currentStatus: "E-Rank",
  nextStatus: "D-Rank",
  predictedDaysToNextStatus: 90,
  probabilityOfNextStatus: 5,
  efficiency: 0,
};

const INITIAL_ATTRIBUTES: Attribute[] = [
  { name: "Control", value: 0.0, growthRate: "+0.0%", trend: "steady", description: "Spin drop-trajectory and length accuracy control indexes." },
  { name: "Deception", value: 0.0, growthRate: "+0.0%", trend: "steady", description: "Hand illusion factors, varying drift vectors, and seam wobble index." },
  { name: "Dominance", value: 0.0, growthRate: "+0.0%", trend: "steady", description: "Striker intrusion rate, dynamic turn, and boundary pressure suppression." },
  { name: "Resilience", value: 0.0, growthRate: "+0.0%", trend: "steady", description: "Recovery stability after getting hit, pressure index, and stamina density." },
  { name: "Arcane Mastery", value: 0.0, growthRate: "+0.0%", trend: "steady", description: "Ancient visual deception metrics, fanning RPM spikes, and divine drift." },
];

const INITIAL_SKILLS: SkillItem[] = [
  {
    id: "s1",
    name: "LEG BREAK",
    level: 0,
    mastery: 0,
    rarity: "COMMON",
    description: "The Foundation of All Destruction. Pure aerodynamic side-spin flight path that breaks wide away from the right-handed batsman threat vector.",
    evolutionRequirements: "Reach Level 15 player and 850 Kinetic Mastery",
    history: ["Holographic neural matrix initial sync successful"],
  },
  {
    id: "s2",
    name: "GOOGLY",
    level: 0,
    mastery: 0,
    rarity: "RARE",
    description: "The Unseen Traitor. Deceptive wrist spin sequence spinning sharply in towards the right-handed striker from the off-side drift line.",
    evolutionRequirements: "Complete Ascension Trial #1 and 650 Deception Mastery",
    history: ["Unlocked during initial spell sync code execution"],
  },
  {
    id: "s3",
    name: "TOP SPINNER",
    level: 0,
    mastery: 0,
    rarity: "COMMON",
    description: "Gravity's Gavel. Rapid over-spin execution producing dynamic velocity drop and sudden high-bouncing impact indicators off the wicket seam.",
    evolutionRequirements: "Perform 5 overs inside the chamber",
    history: ["Registered during first sandbox telemetry sync"],
  },
  {
    id: "s4",
    name: "SLIDER",
    level: 0,
    mastery: 0,
    rarity: "RARE",
    description: "The Stealth Bolt. Smooth, fast under-cut trajectory drifting downwards and fending off batsman reaction windows before they can establish target adjustments.",
    evolutionRequirements: "Conquer a B-Rank match dungeon as leading bowler",
    history: ["Identified as current limiter by system AI Core"],
  },
  {
    id: "s5",
    name: "FLIPPER",
    level: 0,
    mastery: 0,
    rarity: "EPIC",
    description: "The Monarch Bullet. Squeezed thumb release flying low, skidding fast through the batsman knee roll before execution vectors can deploy adjustments.",
    evolutionRequirements: "Synthesize +20 Core Arcane metrics",
    history: [],
  },
];

const INITIAL_DIRECTIVES: SystemDirective[] = [
  {
    id: "d1",
    category: "EVOLUTION",
    title: "Shadow Directive #34: Fix Length Control",
    description: "Land balls sequentially without dragging short to prevent batsman hook counters.",
    objective: "Track 30 balls in the Evolution Chamber with >50% efficiency",
    progress: 0,
    target: 30,
    reward: "+3 Control, +150 XP",
    completed: false,
  },
  {
    id: "d2",
    category: "ASCENSION",
    title: "Prepare For District Ascension Alpha",
    description: "Attain high-tier spin variety to unlock selection probability benchmarks.",
    objective: "Upgrade your Googly to 650 mastery inside the inventory menu",
    progress: 0,
    target: 650,
    reward: "+4 Deception, Rank Up Available",
    completed: false,
  },
  {
    id: "d3",
    category: "EMERGENCY",
    title: "Avoid Stagnant Status Threshold",
    description: "Correct your slider rotation axis. Strike rate has dropped over past match simulations.",
    objective: "Complete 1 complete 5-over Chamber sequence under full load",
    progress: 0,
    target: 1,
    reward: "+180 XP, +3.5% Arcane masteries",
    completed: false,
  },
];

export const INITIAL_PRACTICE_QUESTS: PracticeQuest[] = [
  {
    id: "pq1",
    skillId: "s1",
    skillName: "LEG BREAK",
    name: "Perfect Spin Spotting",
    description: "Bowl at least 5 Perfect Balls of LEG BREAK inside the Evolution Chamber to sync trajectory vectors.",
    difficulty: "EASY",
    xpReward: 150,
    masteryReward: 350,
    type: "CHAMBER_NET",
    requirements: {
      perfectBallsNeeded: 5,
    },
    completed: false,
    attemptsCount: 0,
    lastAttemptStatus: "NONE",
  },
  {
    id: "pq2",
    skillId: "s2",
    skillName: "GOOGLY",
    name: "The Deceptive Trapper",
    description: "Deliver at least 12 balls of GOOGLY in the Evolution Chamber with 8 or more Close or Perfect classifications.",
    difficulty: "MEDIUM",
    xpReward: 200,
    masteryReward: 405,
    type: "CHAMBER_NET",
    requirements: {
      closeOrBetterNeeded: 8,
    },
    completed: false,
    attemptsCount: 0,
    lastAttemptStatus: "NONE",
  },
  {
    id: "pq3",
    skillId: "s4",
    skillName: "SLIDER",
    name: "Stealth Containment",
    description: "Bowl 2 overs in Match Simulation yielding less than 10 runs and recording at least 5 dot balls using SLIDER.",
    difficulty: "CHALLENGING",
    xpReward: 250,
    masteryReward: 500,
    type: "CHAMBER_MATCH_SIM",
    requirements: {
      oversMin: 2,
      runsMaxLte: 10,
      dotBallsNeeded: 5,
    },
    completed: false,
    attemptsCount: 0,
    lastAttemptStatus: "NONE",
  },
  {
    id: "pq4",
    skillId: "s1",
    skillName: "LEG BREAK",
    name: "Dungeon Master Hunter",
    description: "Take at least 1 wicket and achieve dot balls in an actual Dungeon Match using LEG BREAK.",
    difficulty: "CHALLENGING",
    xpReward: 300,
    masteryReward: 600,
    type: "DUNGEON_MATCH",
    requirements: {
      wicketsNeeded: 1,
      skillsSpecificWickets: { "LEG BREAK": 1 },
    },
    completed: false,
    attemptsCount: 0,
    lastAttemptStatus: "NONE",
  },
  {
    id: "pq5",
    skillId: "s5",
    skillName: "FLIPPER",
    name: "Trinity Spin Eclipse",
    description: "Match Sim Master Plan: Bowl 5 overs. Secure 1 wicket with Googly, 1 wicket with Leg Break, and 1 wicket with Slider while bowling 10 dot balls inside the session!",
    difficulty: "MONARCH",
    xpReward: 500,
    masteryReward: 800,
    type: "CHAMBER_MATCH_SIM",
    requirements: {
      oversMin: 5,
      dotBallsNeeded: 10,
      skillsSpecificWickets: { "GOOGLY": 1, "LEG BREAK": 1, "SLIDER": 1 }
    },
    completed: false,
    attemptsCount: 0,
    lastAttemptStatus: "NONE",
  },
];

export function generateDynamicQuest(skillId: string, skillName: string, difficulty: "EASY" | "MEDIUM" | "CHALLENGING" | "MONARCH"): PracticeQuest {
  const cleanId = `pq-dyn-${Date.now()}`;
  
  if (difficulty === "EASY") {
    return {
      id: cleanId,
      skillId,
      skillName,
      name: `${skillName} Accuracy Isolation`,
      description: `Deliver 12 balls inside the Evolution Chamber with at least 4 'Perfect Ball' outcomes using ${skillName}.`,
      difficulty: "EASY",
      xpReward: 100,
      masteryReward: 300,
      type: "CHAMBER_NET",
      requirements: {
        perfectBallsNeeded: 4,
        oversMin: 2
      },
      completed: false,
      attemptsCount: 0,
      lastAttemptStatus: "NONE"
    };
  } else if (difficulty === "MEDIUM") {
    return {
      id: cleanId,
      skillId,
      skillName,
      name: `${skillName} Length Check`,
      description: `Deliver 18 balls inside the Evolution Chamber making sure no more than 1 of them lands as a 'Short Ball' or 'Full Toss' using ${skillName}.`,
      difficulty: "MEDIUM",
      xpReward: 150,
      masteryReward: 400,
      type: "CHAMBER_NET",
      requirements: {
        closeOrBetterNeeded: 12,
        oversMin: 3
      },
      completed: false,
      attemptsCount: 0,
      lastAttemptStatus: "NONE"
    };
  } else if (difficulty === "CHALLENGING") {
    const rand = Math.random() > 0.5;
    if (rand) {
      return {
        id: cleanId,
        skillId,
        skillName,
        name: `${skillName} Siege Sim`,
        description: `Bowl a 3-over Match Simulation. Concede under 14 runs and take at least 1 wicket with ${skillName}.`,
        difficulty: "CHALLENGING",
        xpReward: 250,
        masteryReward: 550,
        type: "CHAMBER_MATCH_SIM",
        requirements: {
          oversMin: 3,
          runsMaxLte: 14,
          wicketsNeeded: 1,
          skillsSpecificWickets: { [skillName]: 1 }
        },
        completed: false,
        attemptsCount: 0,
        lastAttemptStatus: "NONE"
      };
    } else {
      return {
        id: cleanId,
        skillId,
        skillName,
        name: `${skillName} Dungeon Hitman`,
        description: `Conquer an actual Battle Dungeon Match. Secure at least 2 wickets using your lethal ${skillName} and achieve more than 8 dot balls.`,
        difficulty: "CHALLENGING",
        xpReward: 300,
        masteryReward: 600,
        type: "DUNGEON_MATCH",
        requirements: {
          wicketsNeeded: 2,
          dotBallsNeeded: 8,
          skillsSpecificWickets: { [skillName]: 2 }
        },
        completed: false,
        attemptsCount: 0,
        lastAttemptStatus: "NONE"
      };
    }
  } else {
    return {
      id: cleanId,
      skillId,
      skillName,
      name: `${skillName} Apex Monarch Overlord`,
      description: `Slay the Crucible: Complete a 5-over session in Match Simulation. Take 1 wicket using ${skillName}, concession strictly under 12 runs, and register at least 12 dot balls!`,
      difficulty: "MONARCH",
      xpReward: 500,
      masteryReward: 900,
      type: "CHAMBER_MATCH_SIM",
      requirements: {
        oversMin: 5,
        runsMaxLte: 12,
        dotBallsNeeded: 12,
        skillsSpecificWickets: { [skillName]: 1 }
      },
      completed: false,
      attemptsCount: 0,
      lastAttemptStatus: "NONE"
    };
  }
}


const INITIAL_DUNGEONS: DungeonRecord[] = [];

const INITIAL_LOGS: EvolutionLogEntry[] = [
  { id: "l1", timestamp: "10:15", date: "2026-06-02", title: "Monarch Core Initialized", description: "Holographic operating system synthesized for Rohith Raj.", severity: "epic", category: "system" },
  { id: "l2", timestamp: "11:32", date: "2026-06-02", title: "Level 12 Threshold Synchronized", description: "Successfully registered as active club-division shadow spinner.", severity: "success", category: "quest" },
  { id: "l3", timestamp: "14:22", date: "2026-06-02", title: "Slider Trajectory Alert", description: "AI detected inconsistent wrist alignment at release. Under-spin detected.", severity: "warning", category: "warning" },
];

export default function App() {
  // WIPE PREVIOUS STORAGE ONCE TO SECURE ABSOLUTE RESET TO LEVEL 0
  if (!localStorage.getItem("monarch_system_reset_v10")) {
    localStorage.clear();
    localStorage.setItem("monarch_system_reset_v10", "true");
  }

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem("monarch_logged_v10") === "true";
  });

  const [isGuest, setIsGuest] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<string>("DASHBOARD");
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const [audioState, setAudioState] = useState(() => audioManager.getSettings());

  const handleSetMasterVolume = (val: number) => {
    audioManager.setMasterVolume(val);
    setAudioState(audioManager.getSettings());
  };

  const handleSetMusicVolume = (val: number) => {
    audioManager.setMusicVolume(val);
    setAudioState(audioManager.getSettings());
  };

  const handleSetEffectsVolume = (val: number) => {
    audioManager.setEffectsVolume(val);
    setAudioState(audioManager.getSettings());
  };

  const handleToggleMute = () => {
    audioManager.toggleMute();
    setAudioState(audioManager.getSettings());
  };

  // STATE VARIABLES
  const [player, setPlayer] = useState<PlayerProfile>(() => {
    const saved = localStorage.getItem("monarch_player_v10");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Cleanse old regional titles if detected
        if (!parsed.currentStatus || parsed.currentStatus.includes("Spinner") || parsed.currentStatus.includes("Rookie")) {
          let currentStatus = "E-Rank";
          let nextStatus = "D-Rank";
          if (parsed.level >= 90) {
            currentStatus = "SSS-Rank";
            nextStatus = "Shadow Monarch";
          } else if (parsed.level >= 70) {
            currentStatus = "SS-Rank";
            nextStatus = "SSS-Rank";
          } else if (parsed.level >= 50) {
            currentStatus = "S-Rank";
            nextStatus = "SS-Rank";
          } else if (parsed.level >= 35) {
            currentStatus = "A-Rank";
            nextStatus = "S-Rank";
          } else if (parsed.level >= 22) {
            currentStatus = "B-Rank";
            nextStatus = "A-Rank";
          } else if (parsed.level >= 12) {
            currentStatus = "C-Rank";
            nextStatus = "B-Rank";
          } else if (parsed.level >= 5) {
            currentStatus = "D-Rank";
            nextStatus = "C-Rank";
          }
          parsed.currentStatus = currentStatus;
          parsed.nextStatus = nextStatus;
        }
        return parsed;
      } catch (e) {
        return INITIAL_PLAYER;
      }
    }
    return INITIAL_PLAYER;
  });

  const [attributes, setAttributes] = useState<Attribute[]>(() => {
    const saved = localStorage.getItem("monarch_attributes_v10");
    return saved ? JSON.parse(saved) : INITIAL_ATTRIBUTES;
  });

  const [skills, setSkills] = useState<SkillItem[]>(() => {
    const saved = localStorage.getItem("monarch_skills_v10");
    return saved ? JSON.parse(saved) : INITIAL_SKILLS;
  });

  const [directives, setDirectives] = useState<SystemDirective[]>(() => {
    const saved = localStorage.getItem("monarch_directives_v10");
    return saved ? JSON.parse(saved) : INITIAL_DIRECTIVES;
  });

  const [dungeons, setDungeons] = useState<DungeonRecord[]>(() => {
    const saved = localStorage.getItem("monarch_dungeons_v10");
    return saved ? JSON.parse(saved) : INITIAL_DUNGEONS;
  });

  const [logs, setLogs] = useState<EvolutionLogEntry[]>(() => {
    const saved = localStorage.getItem("monarch_logs_v10");
    return saved ? JSON.parse(saved) : INITIAL_LOGS;
  });

  // AI-driven analysis models
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysisResponse | null>(() => {
    const saved = localStorage.getItem("monarch_ai_analysis_v10");
    return saved ? JSON.parse(saved) : null;
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isEvaluatingDungeon, setIsEvaluatingDungeon] = useState(false);
  const [activeAuraEffect, setActiveAuraEffect] = useState("Vibrant Cyan Shockwaves");

  // Active Quest Focus ID link
  const [activeQuestId, setActiveQuestId] = useState<string | null>(() => {
    return localStorage.getItem("monarch_active_quest_v10") || "d1";
  });

  // Practice Quests states
  const [practiceQuests, setPracticeQuests] = useState<PracticeQuest[]>(() => {
    const saved = localStorage.getItem("monarch_practice_quests_v10");
    return saved ? JSON.parse(saved) : INITIAL_PRACTICE_QUESTS;
  });

  const [activePracticeQuestId, setActivePracticeQuestId] = useState<string | null>(() => {
    return localStorage.getItem("monarch_active_practice_quest_id_v10") || null;
  });

  // Secret Quest states
  const [secretQuestActive, setSecretQuestActive] = useState(false);

  // Ascension states
  const [ascensionState, setAscensionState] = useState<AscensionState>(() => {
    const ControlVal = INITIAL_ATTRIBUTES.find(a => a.name === "Control")?.value || 0;
    return {
      available: INITIAL_PLAYER.level >= 15 || ControlVal >= 750,
      currentTitleRequirement: "The Rookie Spinner",
      nextTitleProposed: "The District Phantom",
      attemptsLeft: 3,
      challengeDescription: "Surpass the physical envelope of traditional rotation. Log a battle with 0 boundaries conceded or upgrade leg break to Level 15 to gain state-level status registration.",
      completed: false,
      failed: false,
    };
  });

  // SETUP CLOUD PERSISTENCE REGULAR INTERFACE BOUNDS
  useEffect(() => {
    cloudSync.registerStateUpdater((profile: UnifiedProfile) => {
      if (profile.player) setPlayer(profile.player);
      if (profile.attributes) setAttributes(profile.attributes);
      if (profile.skills) setSkills(profile.skills);
      if (profile.directives) setDirectives(profile.directives);
      if (profile.dungeons) setDungeons(profile.dungeons);
      if (profile.logs) setLogs(profile.logs);
      if (profile.aiAnalysis) setAiAnalysis(profile.aiAnalysis);
      if (profile.activeQuestId !== undefined) setActiveQuestId(profile.activeQuestId);
      if (profile.practiceQuests) setPracticeQuests(profile.practiceQuests);
      if (profile.activePracticeQuestId !== undefined) setActivePracticeQuestId(profile.activePracticeQuestId);
    });

    // Start Silent checks on load or reconnect
    cloudSync.triggerInitialSync();
  }, []);

  // PERSIST STATE RECURRING
  useEffect(() => {
    if (isGuest) return; // Completely bypass local files or cloud uploads in Guest mode

    localStorage.setItem("monarch_active_quest_v10", activeQuestId || "");
    localStorage.setItem("monarch_practice_quests_v10", JSON.stringify(practiceQuests));
    if (activePracticeQuestId) {
      localStorage.setItem("monarch_active_practice_quest_id_v10", activePracticeQuestId);
    } else {
      localStorage.removeItem("monarch_active_practice_quest_id_v10");
    }

    localStorage.setItem("monarch_logged_v10", isLoggedIn.toString());
    localStorage.setItem("monarch_player_v10", JSON.stringify(player));
    localStorage.setItem("monarch_attributes_v10", JSON.stringify(attributes));
    localStorage.setItem("monarch_skills_v10", JSON.stringify(skills));
    localStorage.setItem("monarch_directives_v10", JSON.stringify(directives));
    localStorage.setItem("monarch_dungeons_v10", JSON.stringify(dungeons));
    localStorage.setItem("monarch_logs_v10", JSON.stringify(logs));
    if (aiAnalysis) {
      localStorage.setItem("monarch_ai_analysis_v10", JSON.stringify(aiAnalysis));
    }

    // Continuously queue state changes up to Supabase Cloud on every user interaction / state modification!
    if (isLoggedIn) {
      cloudSync.queueCloudSync({
        player,
        attributes,
        skills,
        directives,
        dungeons,
        logs,
        aiAnalysis,
        activeQuestId,
        practiceQuests,
        activePracticeQuestId
      });
    }
  }, [isLoggedIn, isGuest, player, attributes, skills, directives, dungeons, logs, aiAnalysis, practiceQuests, activePracticeQuestId]);

  // Sync the Ambient drone with player rank + level variations
  useEffect(() => {
    if (isLoggedIn) {
      audioManager.init();
      audioManager.updateAmbientMetrics(player.currentStatus, player.level);
    } else {
      audioManager.stopAmbientEngine();
    }
  }, [isLoggedIn, player.currentStatus, player.level]);

  // Play refined futuristic transition tones when switching tabs
  useEffect(() => {
    if (isLoggedIn) {
      if (activeTab === "EVOLUTION_CHAMBER") {
        audioManager.playEvolutionOpen();
      } else if (activeTab === "DASHBOARD") {
        audioManager.playGoDashboard();
      } else {
        audioManager.playTabOpen(activeTab);
      }
    }
  }, [isLoggedIn, activeTab]);

  // LOGIN FLOW INITIATION
  const handleEnterSystem = () => {
    audioManager.init();
    audioManager.playQuestLegendaryUnlocked();
    setIsLoggedIn(true);
    // Add audio or system logging context
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setLogs((prev) => [
      {
        id: `lg-${Date.now()}`,
        timestamp,
        title: "SYSTEM LOG-IN GRANTED",
        description: "Rohith Raj profile loaded into predictive holographic framework. Telemetry diagnostic online.",
        severity: "success",
      },
      ...prev,
    ]);
  };

  const handleEnterGuestMode = () => {
    audioManager.init();
    audioManager.playQuestLegendaryUnlocked();
    setIsGuest(true);
    
    // reset all state variables to guest values
    setPlayer({
      name: "GUEST SPINNER",
      title: "Holographic Guest",
      level: 1,
      xp: 0,
      xpToNextLevel: 250,
      currentStatus: "E-Rank",
      nextStatus: "D-Rank",
      predictedDaysToNextStatus: 90,
      probabilityOfNextStatus: 10,
      efficiency: 45
    });
    setAttributes([
      { name: "Control", value: 10, growthRate: "0%", trend: "steady", description: "Spin drop-trajectory and length accuracy control indexes." },
      { name: "Deception", value: 10, growthRate: "0%", trend: "steady", description: "Hand illusion factors, varying drift vectors, and seam wobble index." },
      { name: "Dominance", value: 10, growthRate: "0%", trend: "steady", description: "Striker intrusion rate, dynamic turn, and boundary pressure suppression." },
      { name: "Resilience", value: 10, growthRate: "0%", trend: "steady", description: "Recovery stability after getting hit, pressure index, and stamina density." },
      { name: "Arcane Mastery", value: 10, growthRate: "0%", trend: "steady", description: "Ancient visual deception metrics, fanning RPM spikes, and divine drift." }
    ]);
    setSkills([
      { id: "sk1", name: "LEG BREAK", level: 1, mastery: 0, rarity: "COMMON", description: "Standard leg spin delivery.", evolutionRequirements: "Reach Level 15 player and 850 Kinetic Mastery", history: ["Holographic neural matrix initial sync successful"] },
      { id: "sk2", name: "GOOGLY", level: 1, mastery: 0, rarity: "COMMON", description: "Off-spin delivery bowled with leg-break action.", evolutionRequirements: "Complete Ascension Trial #1 and 650 Deception Mastery", history: ["Holographic guest session initiated."] },
      { id: "sk3", name: "FLIPPER", level: 1, mastery: 0, rarity: "RARE", description: "Under-squeeze delivery that keeps low.", evolutionRequirements: "Synthesize +20 Core Arcane metrics", history: ["Holographic guest session initiated."] }
    ]);
    setDirectives(INITIAL_DIRECTIVES);
    setDungeons(INITIAL_DUNGEONS);
    setLogs([
      {
        id: `lg-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: new Date().toISOString().split('T')[0],
        title: "EPHEMERAL MONITOR ACTIVE",
        description: "Operating in in-memory simulation mode. Progress will be completely deleted upon interface closing.",
        severity: "warning",
        category: "system"
      }
    ]);
    setAiAnalysis(null);
    setActiveQuestId("d1");
    setPracticeQuests([]);
    setActivePracticeQuestId(null);

    setIsLoggedIn(true);
  };

  const handleCompletePracticeQuest = (questId: string, resultStatus: "SUCCESS" | "FAILED", bounty?: { xpEarned: number; masteryReward: number }) => {
    setPracticeQuests((prev) =>
      prev.map((quest) => {
        if (quest.id === questId) {
          const attempts = quest.attemptsCount + 1;
          const completed = resultStatus === "SUCCESS";
          return {
            ...quest,
            completed,
            attemptsCount: attempts,
            lastAttemptStatus: resultStatus
          };
        }
        return quest;
      })
    );

    const targetQuest = practiceQuests.find((q) => q.id === questId);
    if (!targetQuest) return;

    if (resultStatus === "SUCCESS") {
      audioManager.playQuestCompleted();
      // Award bounty!
      handleAddXp(bounty?.xpEarned || targetQuest.xpReward);
      
      // Update target skill mastery dynamic level up
      setSkills((prevSkills) =>
        prevSkills.map((sk) => {
          if (sk.id === targetQuest.skillId) {
            let newMastery = sk.mastery + (bounty?.masteryReward || targetQuest.masteryReward);
            let newLevel = sk.level;
            const updatedHistory = [...sk.history];

            while (newMastery >= 2000) {
              newLevel += 1;
              newMastery -= 2000;
              updatedHistory.unshift(`LEVELED UP to Level ${newLevel}! Dynamic Title achieved: "${getSkillTitle(newLevel)}"`);
            }

            return {
              ...sk,
              mastery: newMastery,
              level: newLevel,
              history: [`Practice Quest [${targetQuest.name}] Cleared Perfectly on ${new Date().toLocaleDateString()}`, ...updatedHistory],
            };
          }
          return sk;
        })
      );

      // Create beautiful log
      const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setLogs((prev) => [
        {
          id: `lg-${Date.now()}`,
          timestamp,
          title: `QUEST TRIUMPH: ${targetQuest.name}`,
          description: `Successfully synchronized ${targetQuest.skillName} trajectory. Earned +${bounty?.masteryReward || targetQuest.masteryReward} Mastery XP.`,
          severity: "epic",
        },
        ...prev,
      ]);

      // Clear active quest so they can select a new one
      setActivePracticeQuestId(null);

      // Ascension automatic trigger and redirection
      if (questId === "ascension-testing-quest") {
        setTimeout(() => {
          handleAscensionSuccess();
          setActiveTab("ASCENSION");
        }, 400);
      }
    } else {
      audioManager.playButtonDanger();
      // Fail log
      const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setLogs((prev) => [
        {
          id: `lg-${Date.now()}`,
          timestamp,
          title: `TRIAL DEFEATED: ${targetQuest.name}`,
          description: `Limiter collision. Set wrist snap turn indices higher and retry.`,
          severity: "warning",
        },
        ...prev,
      ]);
    }
  };

  const handleGeneratePracticeQuest = (skillId: string, skillName: string, difficulty: "EASY" | "MEDIUM" | "CHALLENGING" | "MONARCH") => {
    audioManager.playQuestGenerated();
    const newQuest = generateDynamicQuest(skillId, skillName, difficulty);
    setPracticeQuests((prev) => [newQuest, ...prev]);
    setActivePracticeQuestId(newQuest.id);
    
    // Dynamic Log notification
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setLogs((prev) => [
      {
        id: `lg-${Date.now()}`,
        timestamp,
        title: `QUEST DEPLOYED`,
        description: `Synthesized custom ${difficulty} spin challenge matching ${skillName}.`,
        severity: "info",
      },
      ...prev,
    ]);
  };

  const handleRunForecast = async () => {
    setIsAnalyzing(true);
    try {
      const response = await fetch("/api/monarch-ai/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          player,
          attributes,
          skills,
          recentDungeons: dungeons.slice(0, 3),
        }),
      });

      if (!response.ok) {
        throw new Error("Server responded with error context");
      }

      const returnedData = await response.json();
      audioManager.playAiRecommendation();
      setAiAnalysis(returnedData);

      // Log report output in chronicle
      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setLogs((prev) => [
        {
          id: `lg-${Date.now()}`,
          timestamp,
          title: "NEURAL GRAPH RESOLVED",
          description: `Telemetry calculated limiter as: ${returnedData.currentLimiter}. Probability threshold for ascension recalculated to ${returnedData.forecastPercent}%.`,
          severity: "epic",
        },
        ...prev,
      ]);
    } catch (err) {
      audioManager.playWarningMinor();
      console.error("AI analyzing request failed:", err);
      // Fallback
      setAiAnalysis({
        currentLimiter: "Over Spin Release Angle",
        recommendedTraining: "Shadow Drift Grid Drill",
        expectedGrowth: "+3.5% Arcane masteries",
        analysisText: "Local fallback sensor calculated stable release. Maintain consistent revs to breach the next dynamic status threshold.",
        systemAlert: "SYSTEM OPERATING IN LOCAL CHASSIS MODE",
        forecastPercent: 74,
        forecastReason: ["Verify internet or local system variables.", "Maintain target sequences inside the Evolution Chamber."],
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  // LEVEL STATS & LEVEL UP MECHANISMS
  const handleAddXp = (amount: number) => {
    setPlayer((prev) => {
      let currentXp = prev.xp + amount;
      let currentLvl = prev.level;
      let xpThreshold = prev.xpToNextLevel;
      let didLvlUp = false;

      // Loop allowing multiple progressive level-ups. XP threshold scales steeply.
      while (currentXp >= xpThreshold) {
        currentXp -= xpThreshold;
        currentLvl += 1;
        xpThreshold = Math.round(250 * Math.pow(currentLvl + 1, 1.8));
        didLvlUp = true;
      }

      if (didLvlUp) {
        audioManager.playRankAdvancement();
        // Trigger automated level up events
        const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        setTimeout(() => {
          setLogs((prevLogs) => [
            {
              id: `lg-${Date.now()}`,
              timestamp,
              title: `SYSTEM UPGRADE: LEVEL ${currentLvl}`,
              description: `Aura force increased. Rohith Raj has achieved Level ${currentLvl}. Skill spellbook capacity enhanced.`,
              severity: "epic",
            },
            ...prevLogs,
          ]);

          // Boost attributes random allotment
          setAttributes((prevAttrs) =>
            prevAttrs.map((attr) => ({
              ...attr,
              value: Math.min(attr.value + Math.floor(Math.random() * 3) + 1, 1000),
            }))
          );
        }, 150);
      }

      return {
        ...prev,
        level: currentLvl,
        xp: currentXp,
        xpToNextLevel: xpThreshold,
        efficiency: Math.min(prev.efficiency + 2, 100),
      };
    });
  };

  // EVOLUTION CHAMBER TRAINING SESSIONS LOGGER
  const handleCompleteTraining = (report: {
    oversCount: number;
    ballsLoggedCount: number;
    perfectBallsCount: number;
    xpEarned: number;
    combatEfficiency: number;
    selectedDrill: string;
    details: string;
    completedQuestId?: string;
    isMatchSim?: boolean;
    runsConceded?: number;
    wicketsTaken?: number;
    widesCount?: number;
    noBallsCount?: number;
    dotsCount?: number;
    skillUsage?: Record<string, number>;
    balls?: any[];
  }) => {
    if (report.combatEfficiency >= 85 || report.perfectBallsCount >= 5) {
      audioManager.playPerformanceExceptional();
    } else {
      audioManager.playTrainingRecorded();
    }
    handleAddXp(report.xpEarned);

    // Dynamic combat efficiency recalculation based on Evolution Chamber drills and Dungeon matching criteria
    const trainingEfficiency = report.combatEfficiency || 50;
    setPlayer((prev) => {
      const avgDungeonScore = dungeons.length > 0 
        ? dungeons.reduce((sum, d) => sum + d.threatEliminationScore, 0) / dungeons.length 
        : 0;
      
      let computedEfficiency = 0;
      if (dungeons.length > 0) {
        computedEfficiency = Math.round((trainingEfficiency * 0.4) + (avgDungeonScore * 0.6));
      } else {
        computedEfficiency = Math.round(trainingEfficiency);
      }
      computedEfficiency = Math.max(10, Math.min(100, computedEfficiency));

      return {
        ...prev,
        efficiency: computedEfficiency
      };
    });

    // Record session history logs
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setLogs((prev) => [
      {
        id: `lg-${Date.now()}`,
        timestamp,
        title: "CHAMBER DRILL COMPLETE",
        description: `Logged ${report.ballsLoggedCount} spin deliveries. Combat Efficiency scored at ${report.combatEfficiency}%. ${report.isMatchSim ? `Match Sim mode: conceded ${report.runsConceded} runs & took ${report.wicketsTaken} wickets.` : ""}`,
        severity: "success",
      },
      ...prev,
    ]);

    // Update corresponding attributes with exact mathematical rules out of 1000 max.
    // Gains are balanced to be small (e.g. 0.05 to 0.40) to make it difficult/challenging to gain even 1 full number,
    // reflecting how incredibly powerful high-level spinners are.
    setAttributes((prev) =>
      prev.map((attr) => {
        const lowerName = attr.name.toLowerCase();
        let addVal = 0.03; // Humble baseline for any completed activity

        // Extract metrics for calculation
        const balls = report.balls || [];
        const perfectCount = report.perfectBallsCount || 0;
        const closeCount = balls.filter((b: any) => b.length === "Close Ball").length;
        const shortOrFullTossCount = balls.filter((b: any) => b.length === "Short Ball" || b.length === "Full Toss").length;
        const totalWides = report.widesCount || 0;
        const totalNoBalls = report.noBallsCount || 0;
        const dots = report.dotsCount || 0;
        const efficiency = report.combatEfficiency || 0;

        // 1) CONTROL
        if (lowerName === "control") {
          // - Evolution Chamber: Perfect, Close, Consecutive Good Lengths, few short/full-tosses
          if (!report.isMatchSim) {
            addVal += perfectCount * 0.03;
            addVal += closeCount * 0.015;

            // Consecutive Good/Close/Perfect Balls >= 3
            let maxConsec = 0;
            let currentConsec = 0;
            balls.forEach((b: any) => {
              if (["Perfect Ball", "Close Ball", "Good Length"].includes(b.length)) {
                currentConsec++;
                if (currentConsec > maxConsec) maxConsec = currentConsec;
              } else {
                currentConsec = 0;
              }
            });
            if (maxConsec >= 3) addVal += 0.08;

            // few Short Balls / Full Tosses
            if (shortOrFullTossCount <= 1) addVal += 0.05;
          } else {
            // - Match Simulation: Dots from good length, Low runs conceded, Legal deliveries
            const goodLengthDots = balls.filter((b: any) => b.runsConceded === 0 && ["Perfect Ball", "Close Ball", "Good Length"].includes(b.length)).length;
            addVal += goodLengthDots * 0.03;

            if ((report.runsConceded || 0) < 6 * (report.oversCount || 2)) {
              addVal += 0.06;
            }

            if (totalWides + totalNoBalls <= 1) {
              addVal += 0.05;
            }
          }
        }
        // 2) DECEPTION
        else if (lowerName === "deception") {
          // - Evolution Chamber: Googly/Slider practice, using multiple variations
          const googlyCount = balls.filter((b: any) => b.skillName === "GOOGLY").length;
          const sliderCount = balls.filter((b: any) => b.skillName === "SLIDER").length;
          const uniqueSkills = new Set(balls.map((b: any) => b.skillName)).size;

          if (!report.isMatchSim) {
            if (googlyCount > 0) addVal += 0.04;
            if (sliderCount > 0) addVal += 0.04;
            if (uniqueSkills > 2) addVal += 0.05;
          } else {
            // - Match Simulation: Variation dots, Setup sequences (Leggy -> Leggy -> Googly)
            const variationDots = balls.filter((b: any) => b.runsConceded === 0 && ["GOOGLY", "SLIDER", "FLIPPER"].includes(b.skillName)).length;
            addVal += variationDots * 0.03;

            // Setup sequence match
            let hasSetup = false;
            for (let i = 0; i < balls.length - 2; i++) {
              if (
                balls[i].skillName === "LEG BREAK" &&
                balls[i+1].skillName === "LEG BREAK" &&
                balls[i+2].skillName === "GOOGLY"
              ) {
                hasSetup = true;
                break;
              }
            }
            if (hasSetup) addVal += 0.08;
          }
        }
        // 3) DOMINANCE
        else if (lowerName === "dominance") {
          // - Evolution Chamber: High-quality overs (Perfect/Close), Streaks
          if (!report.isMatchSim) {
            const highQualityCount = balls.filter((b: any) => ["Perfect Ball", "Close Ball"].includes(b.length)).length;
            if (highQualityCount >= 6) addVal += 0.06;
            if (efficiency > 80) addVal += 0.04;
          } else {
            // - Match Simulation: Dot balls, maiden overs, pressure overs, defending runs
            addVal += dots * 0.02;
            if ((report.runsConceded || 0) === 0) addVal += 0.15; // Maiden over sequence

            // Pressure over: Conceded <= 3 runs
            if ((report.runsConceded || 0) <= 3 * (report.oversCount || 2)) addVal += 0.08;

            if ((report.wicketsTaken || 0) >= 2) addVal += 0.06;
          }
        }
        // 4) RESILIENCE
        else if (lowerName === "resilience") {
          // - Evolution Chamber: Completing training despite poor starts, Long sessions
          if (!report.isMatchSim) {
            const firstThree = balls.slice(0, 3);
            const badStart = firstThree.some((b: any) => b.runsConceded >= 4 || ["Short Ball", "Full Toss"].includes(b.length));
            if (badStart && efficiency >= 75) {
              addVal += 0.08; // recovered beautifully
            }
            if (report.oversCount >= 3) addVal += 0.05;
          } else {
            // - Match Simulation: Recovering after a 4 or 6, finishing overs strongly
            const hitForBoundary = balls.some((b: any) => b.runsConceded >= 4);
            const lastBall = balls[balls.length - 1];
            const lastBallSuccess = lastBall && (lastBall.runsConceded === 0 || lastBall.isWicket);

            if (hitForBoundary && efficiency >= 70) addVal += 0.06;
            if (lastBallSuccess) addVal += 0.04;
          }
        }
        // 5) ARCANE MASTERY
        else if (lowerName === "arcane mastery") {
          // - Evolution Chamber: Training all variations, mastery levels
          const uniqueSkills = new Set(balls.map((b: any) => b.skillName)).size;
          if (!report.isMatchSim) {
            if (uniqueSkills >= 4) addVal += 0.08;
            addVal += (skills.reduce((sum, s) => sum + s.level, 0) * 0.002);
          } else {
            // - Match Simulation: Multiple variations success, combinations
            if (uniqueSkills >= 3 && efficiency >= 75) addVal += 0.08;
            if ((report.wicketsTaken || 0) >= 1) addVal += 0.05;
          }
        }

        const newValue = Math.min(1000, attr.value + parseFloat(addVal.toFixed(2)));
        return { ...attr, value: newValue };
      })
    );

    // Increment active skills' isolated Mastery points
    if (report.skillUsage) {
      setSkills((prevSkills) =>
        prevSkills.map((sk) => {
          const timesUsed = report.skillUsage ? (report.skillUsage[sk.name] || report.skillUsage[sk.name.toUpperCase()] || 0) : 0;
          if (timesUsed > 0) {
            const masteryGain = Math.min(timesUsed * 35, 300);
            return {
              ...sk,
              mastery: Math.min(sk.mastery + masteryGain, 1000),
              history: [`Completed chamber drill over. Earned +${masteryGain} Mastery.`, ...sk.history],
            };
          }
          return sk;
        })
      );
    }

    // Update active Directives progress
    setDirectives((prev) =>
      prev.map((dir) => {
        if (dir.id === "d1") {
          return { ...dir, progress: Math.min(dir.progress + report.ballsLoggedCount, dir.target) };
        }
        if (dir.id === "d3" && report.oversCount >= 5) {
          return { ...dir, progress: Math.min(dir.progress + 1, dir.target) };
        }
        return dir;
      })
    );

    // Handle nested direct Quest completion!
    if (report.completedQuestId) {
      handleCompleteDirective(report.completedQuestId);
    }
  };


  // UPGRADE SKILL MASTERY MANUAL SEQUENCER
  const handleUpgradeSkillMastery = (id: string, amount?: number) => {
    audioManager.playSkillUpgraded();
    setSkills((prev) =>
      prev.map((sk) => {
        if (sk.id === id) {
          const boostAmount = amount !== undefined ? amount : 8;
          const newMastery = Math.min(sk.mastery + boostAmount, 2000);
          const newLvl = newMastery >= 2000 ? sk.level + 1 : sk.level;
          const updatedMastery = newMastery >= 2000 ? 50 : newMastery;

          // Check for directive #d2 (Prepare ascension)
          if (id === "s2") {
            setDirectives((prevDir) =>
              prevDir.map((dir) => {
                if (dir.id === "d2") {
                  return { ...dir, progress: Math.min(newMastery, dir.target) };
                }
                return dir;
              })
            );
          }

          return {
            ...sk,
            mastery: updatedMastery,
            level: newLvl,
            history: [`Upgraded mastery index on ${new Date().toLocaleDateString()}`, ...sk.history],
          };
        }
        return sk;
      })
    );

    // Log upgrade
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const targetSkillName = skills.find((x) => x.id === id)?.name || "SKILL";
    setLogs((prev) => [
      {
        id: `lg-${Date.now()}`,
        timestamp,
        title: `${targetSkillName} MASTERED`,
        description: `Integrated advanced finger-snap rotations into tactical cognitive metrics.`,
        severity: "success",
      },
      ...prev,
    ]);

    handleAddXp(120);
  };

  // REGISTER CUSTOM SKILL/VARIATION
  const handleRegisterCustomSkill = (newSkill: { name: string; description: string; rarity: SkillRarity }) => {
    audioManager.playSkillUnlocked();
    const id = `s-${Date.now()}`;
    const item: SkillItem = {
      id,
      name: newSkill.name.toUpperCase(),
      level: 1,
      mastery: 10,
      rarity: newSkill.rarity,
      description: newSkill.description,
      evolutionRequirements: "Perform S-Rank dungeon with severe wrist load",
      history: ["Ability detected and registered inside the Monarch Core Spellbook"],
    };

    setSkills((prev) => [...prev, item]);

    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setLogs((prev) => [
      {
        id: `lg-${Date.now()}`,
        timestamp,
        title: "NEW ABILITY DETECTED",
        description: `New spin spell synthesized: [${item.name}]. Registered into active spellbook matrix.`,
        severity: "epic",
      },
      ...prev,
    ]);

    handleAddXp(200);
  };

  const boostAttributesFromDungeon = (record: DungeonRecord) => {
    setAttributes((prev) =>
      prev.map((attr) => {
        const lowerName = attr.name.toLowerCase();
        let addVal = 0.05; // Base dungeon completion increase

        const economy = record.economy;
        const threatScore = record.threatEliminationScore;
        const runs = record.runs;
        const wickets = record.wickets;
        const boundaries = record.boundaries;

        const googlyWkts = (record.wicketsBreakdown || []).filter((w: any) => w.bowlerSkillApplied === "GOOGLY").length;
        const sliderWkts = (record.wicketsBreakdown || []).filter((w: any) => w.bowlerSkillApplied === "SLIDER").length;
        const variantWicketsCount = new Set((record.wicketsBreakdown || []).map((w: any) => w.bowlerSkillApplied).filter(Boolean)).size;

        // 1) CONTROL: Good economy, consistent line/length, pressure
        if (lowerName === "control") {
          if (economy < 5.0) addVal += 0.10;
          if (threatScore > 80) addVal += 0.08;
          if (runs < 15) addVal += 0.08;
        }
        // 2) DECEPTION: Googly wickets, Slider wickets, batter misreading
        else if (lowerName === "deception") {
          if (googlyWkts >= 1) addVal += 0.12;
          if (sliderWkts >= 1) addVal += 0.12;
          if (threatScore > 85) addVal += 0.08;
        }
        // 3) DOMINANCE: Low econ, controlling batters, crucial overs, restrict boundaries
        else if (lowerName === "dominance") {
          if (economy < 6.0) addVal += 0.08;
          if (wickets >= 3) addVal += 0.15;
          if (threatScore > 85) addVal += 0.10;
          if (boundaries <= 1) addVal += 0.12;
        }
        // 4) RESILIENCE: Bouncing back, good final figures, performing under pressure
        else if (lowerName === "resilience") {
          if (economy >= 7.0 && wickets >= 2) addVal += 0.12; // bounced back after being hit
          if (threatScore >= 75) addVal += 0.08;
          addVal += 0.05; // general pressure resistance booster
        }
        // 5) ARCANE MASTERY: Different variations, full arsenal, high-impact spells
        else if (lowerName === "arcane mastery") {
          if (variantWicketsCount >= 2) addVal += 0.15;
          if ((record.wicketsBreakdown || []).length >= 3) addVal += 0.12;
          if (threatScore > 90) addVal += 0.18;
        }

        const newValue = Math.min(1000, attr.value + parseFloat(addVal.toFixed(2)));
        return { ...attr, value: newValue };
      })
    );
  };

  const evaluateActiveDungeonQuest = (record: any) => {
    if (!activePracticeQuestId) return;
    const activeQuest = practiceQuests.find(q => q.id === activePracticeQuestId);
    if (activeQuest && activeQuest.type === "DUNGEON_MATCH") {
      const skillWktsMap: Record<string, number> = {};
      if (record.wicketsBreakdown) {
        record.wicketsBreakdown.forEach((wb: any) => {
          if (wb.skillName) {
            const nameUp = wb.skillName.toUpperCase();
            skillWktsMap[nameUp] = (skillWktsMap[nameUp] || 0) + 1;
          }
        });
      }

      const sessionStats = {
        overs: record.overs,
        runs: record.runs,
        wickets: record.wickets,
        dots: record.dotBalls,
        perfect: 0,
        closeOrBetter: 0,
        hasExtras: false,
        skillWickets: skillWktsMap
      };

      const evalResult = evaluateQuestCompletion(activeQuest, sessionStats);
      if (evalResult.met) {
        handleCompletePracticeQuest(activeQuest.id, "SUCCESS", {
          xpEarned: activeQuest.xpReward,
          masteryReward: activeQuest.masteryReward
        });
      } else {
        handleCompletePracticeQuest(activeQuest.id, "FAILED");
      }
    }
  };

  // DUNGEON LOG MATCH RESULTS TRIGGER WITH SERVER AI DEBRIEF
  const handleAddDungeonRecord = async (newRecord: Omit<DungeonRecord, "id" | "timestamp" | "threatEliminationScore" | "aiDebrief">) => {
    setIsEvaluatingDungeon(true);
    try {
      const response = await fetch("/api/monarch-ai/dungeon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newRecord,
        }),
      });

      if (!response.ok) {
        throw new Error("Dungeon analysis backend failed");
      }

      const result = await response.json();
      const timestamp = new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

      if (result.threatScore >= 80) {
        audioManager.playMatchWinningPerformance();
      } else {
        audioManager.playMatchExceptionalSpell();
      }

      const finalRecord: DungeonRecord = {
        id: `dg-${Date.now()}`,
        timestamp,
        threatEliminationScore: result.threatScore,
        aiDebrief: result.aiDebrief,
        ...newRecord,
      };

      setDungeons((prev) => [finalRecord, ...prev]);
      setActiveAuraEffect(result.unlockedAuraEffect || "Monarch Gold Glow");

      // Set logs
      setLogs((prev) => [
        {
          id: `lg-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          title: `DUNGEON CONQUERED: ${newRecord.matchName}`,
          description: `EVALUATED THREAT ELIMINATION AT: ${result.threatScore}%. Unlocked aura status: [${result.unlockedAuraEffect}].`,
          severity: result.threatScore > 80 ? "epic" : "success",
        },
        ...prev,
      ]);

      // Grant XP bounty for dungeon clear!
      handleAddXp(result.脅威 || result.threatScore * 3);
      
      // Boost attributes based on challenge metrics completed
      boostAttributesFromDungeon(finalRecord);

      // Recalculate dynamic combat efficiency when a dungeon is registered
      setPlayer((prev) => {
        const matchScores = [finalRecord.threatEliminationScore, ...dungeons.map(d => d.threatEliminationScore)];
        const avgDungeonScore = matchScores.reduce((a, b) => a + b, 0) / matchScores.length;
        const trainingFactor = prev.efficiency > 0 ? prev.efficiency : 50; 
        const computedEfficiency = Math.max(10, Math.min(100, Math.round((trainingFactor * 0.4) + (avgDungeonScore * 0.6))));
        return {
          ...prev,
          efficiency: computedEfficiency
        };
      });

      // TRIGGER RE-EVALUATION FOR ACTIVE DUNGEON QUESTS
      evaluateActiveDungeonQuest(finalRecord);
    } catch (err) {
      audioManager.playMatchExceptionalSpell();
      console.error("Dungeon logging failed:", err);
      // Fallback
      const score = Math.min(Math.max((newRecord.wickets * 18) + (newRecord.dotBalls * 2) - (newRecord.runs * 0.9), 10), 100);
      const timestamp = new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

      const finalRecord: DungeonRecord = {
        id: `dg-${Date.now()}`,
        timestamp,
        threatEliminationScore: Math.round(score),
        aiDebrief: `Dungeon conquered under fallback energy. Trapped ${newRecord.wickets} targets successfully. Stabilize wrist alignment to improve control scores.`,
        ...newRecord,
      };

      setDungeons((prev) => [finalRecord, ...prev]);
      handleAddXp(250);
      
      // Boost attributes based on challenge metrics completed
      boostAttributesFromDungeon(finalRecord);

      // Recalculate dynamic combat efficiency when a dungeon is registered
      setPlayer((prev) => {
        const matchScores = [finalRecord.threatEliminationScore, ...dungeons.map(d => d.threatEliminationScore)];
        const avgDungeonScore = matchScores.reduce((a, b) => a + b, 0) / matchScores.length;
        const trainingFactor = prev.efficiency > 0 ? prev.efficiency : 50; 
        const computedEfficiency = Math.max(10, Math.min(100, Math.round((trainingFactor * 0.4) + (avgDungeonScore * 0.6))));
        return {
          ...prev,
          efficiency: computedEfficiency
        };
      });

      // TRIGGER RE-EVALUATION FOR ACTIVE DUNGEON QUESTS
      evaluateActiveDungeonQuest(finalRecord);
    } finally {
      setIsEvaluatingDungeon(false);
    }
  };

  const handleDeleteDungeonRecord = (id: string) => {
    setDungeons((prev) => prev.filter((d) => d.id !== id));
  };

  // SYSTEM DIRECTIVE COMPLETE ACTIONS FOR THREAT REMOVAL
  const handleCompleteDirective = (id: string) => {
    audioManager.playQuestCompleted();
    setDirectives((prev) =>
      prev.map((dir) => {
        if (dir.id === id) {
          handleAddXp(dir.id === "d2" ? 500 : 250);

          // Spark attribute upgrades base on quest category
          if (dir.id === "d1") {
            setAttributes((attrs) =>
              attrs.map((at) => (at.name === "Control" ? { ...at, value: Math.min(at.value + 5, 1000) } : at))
            );
          }

          // Trigger narrative logs
          const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
          setTimeout(() => {
            setLogs((lg) => [
              {
                id: `lg-${Date.now()}`,
                timestamp,
                title: "SYSTEM NOTICE: DIRECTIVE MET",
                description: `Successfully accomplished limiter task: [${dir.title}]. Core spin synchronization leveled.`,
                severity: "success",
              },
              ...lg,
            ]);
          }, 100);

          return { ...dir, completed: true, progress: dir.target };
        }
        return dir;
      })
    );
  };

  const handleTriggerSecretQuest = () => {
    audioManager.playQuestLegendaryUnlocked();
    setSecretQuestActive(true);
  };

  const handleDismissSecretQuest = () => {
    audioManager.playQuestChainUnlocked();
    setSecretQuestActive(false);

    // Inject direct secret Quest into Board!
    const secretQuest: SystemDirective = {
      id: `d-secret-${Date.now()}`,
      category: "SECRET",
      title: "Shadow Directive #35: The Drifting Vector",
      description: "Harness atmospheric side-drift. Execute 5 consecutive perfect deliveries inside the Chamber and unlock ancient registry variations.",
      objective: "Achieve 5 perfect deliveries inside the active chronicle training log",
      progress: 0,
      target: 5,
      reward: "Unlock Hidden Monarch Gold Release Metric",
      completed: false,
    };

    setDirectives((prev) => [secretQuest, ...prev]);

    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setLogs((prev) => [
      {
        id: `lg-${Date.now()}`,
        timestamp,
        title: "SECRET OBJECTIVE REGISTERED",
        description: "Atmospheric side-drift metric added to active HUD goals. Do not let batsman identify release vectors.",
        severity: "epic",
      },
      ...prev,
    ]);
  };

  // ASCENSION SEQUENCE TRIAL DIRECT CALLBACKS
  const handleAscensionSuccess = () => {
    audioManager.playRankBreakthrough();
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setAscensionState((prev) => ({
      ...prev,
      completed: true,
    }));

    const nextRank = player.nextStatus;
    const nextNextRank = getNextStatusOf(nextRank);
    const portalReqs = getAscensionRequirementsForNextRank(nextRank);

    // Reward player with prestigious new Title!
    setPlayer((prev) => ({
      ...prev,
      title: portalReqs.proposedTitle,
      level: prev.level + 2,
      currentStatus: nextRank,
      nextStatus: nextNextRank,
      probabilityOfNextStatus: 85,
    }));

    setLogs((prevLogs) => [
      {
        id: `lg-${Date.now()}`,
        timestamp,
        title: "RANK ASCENSION SUCCESSFUL!",
        description: `Rohith Raj has evolved to status [${nextRank}]! Title unlocked: [${portalReqs.proposedTitle}].`,
        severity: "epic",
      },
      ...prevLogs,
    ]);

    // Boost all attributes
    setAttributes((prev) =>
      prev.map((at) => ({
        ...at,
        value: Math.min(at.value + 15, 1000),
        growthRate: "+9.2%",
      }))
    );
  };

  const handleAscensionFailure = () => {
    audioManager.playWarningCritical();
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const nextAttempts = ascensionState.attemptsLeft - 1;
    setAscensionState((prev) => ({
      ...prev,
      attemptsLeft: nextAttempts,
      failed: nextAttempts <= 0,
    }));

    setLogs((prevLogs) => [
      {
        id: `lg-${Date.now()}`,
        timestamp,
        title: `ASCENSION TRIAL FAILED (${nextAttempts}/3 attempts left)`,
        description: "Dimensional pressure overcame rotational control vectors. Re-stabilize wrist alignment and retry.",
        severity: "warning",
      },
      ...prevLogs,
    ]);
  };

  const handleConfirmSkillEvolution = (
    id: string, 
    newName: string, 
    newRarity: SkillRarity, 
    newLevel: number,
    attributeBoost?: { name: string; value: number }
  ) => {
    audioManager.playSkillEvolution();
    setSkills((prev) =>
      prev.map((sk) => {
        if (sk.id === id) {
          return {
            ...sk,
            name: newName,
            rarity: newRarity,
            level: newLevel,
            mastery: 10,
            history: [`Transformed into legendary style during shadow trial alignment.`, ...sk.history],
          };
        }
        return sk;
      })
    );

    if (attributeBoost) {
      setAttributes((prev) =>
        prev.map((at) => 
          at.name.toUpperCase() === attributeBoost.name.toUpperCase()
            ? { ...at, value: Math.min(at.value + attributeBoost.value, 1000), growthRate: `+${attributeBoost.value} Boost` }
            : at
        )
      );
    }

    // Register evolution chronicle logs
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setLogs((prev) => [
      {
        id: `lg-${Date.now()}`,
        timestamp,
        title: "SKILL TRANSFORMATION MET",
        description: `Evolved spellbook index. Successfully unlocked [${newName}] with royal rank [${newRarity}].`,
        severity: "epic",
      },
      ...prev,
    ]);

    handleAddXp(200);
  };


  // UPGRADE ATTRIBUTES FROM GENERAL UPGRADE MENU
  const handleUpgradeAttribute = (name: string) => {
    audioManager.playSkillUpgraded();
    setAttributes((prev) =>
      prev.map((at) => (at.name === name ? { ...at, value: Math.min(at.value + 1.0, 1000), growthRate: "+0.1%" } : at))
    );

    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setLogs((prev) => [
      {
        id: `lg-${Date.now()}`,
        timestamp,
        title: `STAT ALLOTMENT: ${name.toUpperCase()}`,
        description: `Upgraded base physical stat metric. Rotation drift rate boosted.`,
        severity: "info",
      },
      ...prev,
    ]);

    handleAddXp(50);
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#f3f4f6] selection:bg-[#7B2FFF]/30 overflow-x-hidden font-sans pb-12">
      
      {/* Absolute high-tech glowing backgrounds */}
      <GlintingBackground />

      <AnimatePresence mode="wait">
        {!isLoggedIn ? (
          /* 🌑 SCREEN 1: THE JIN-WOO SYSTEM INTERFACE AWAKEN ACCESS (LOGIN GATE) */
          <motion.div
            key="login-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen flex flex-col items-center justify-center p-6 z-10 space-y-6"
          >
            {/* Absolute radial purple glowing spot */}
            <div className="absolute w-[450px] h-[450px] rounded-full bg-purple-900/10 filter blur-[90px] animate-pulse pointer-events-none" />

            <div className="text-center space-y-6 max-w-xl p-8 bg-[#0a0a0a]/90 border border-[#7B2FFF]/45 shadow-[0_0_50px_rgba(123,47,255,0.25)] rounded-2xl relative overflow-hidden backdrop-blur-md w-full">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00D9FF] to-transparent" />
              
              <div className="space-y-3">
                <div className="flex items-center justify-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                  <span className="text-xs font-mono tracking-[0.4em] text-cyan-400 font-bold uppercase">MONARCH CLOUD NETWORK ONLINE</span>
                </div>
                
                <h1 className="text-2xl sm:text-3xl font-extrabold font-display tracking-widest text-white uppercase drop-shadow-[0_2px_15px_rgba(123,47,255,0.4)]">
                  MONARCH SPINNER SYSTEM
                </h1>
                
                <p className="text-xs sm:text-sm font-mono tracking-wider text-gray-400">
                  AWAKEN YOUR PHYSICAL EVOLUTION INDEX
                </p>
              </div>

              {/* High precision credentials box */}
              <div className="relative p-4 sm:p-5 bg-black/60 border border-[#00D9FF]/20 rounded-xl text-left space-y-2 text-xs leading-relaxed text-gray-300">
                <span className="text-[10px] font-mono text-[#7B2FFF] font-bold block uppercase tracking-wider">CHOSEN SPINNER CREDENTIALS DETECTED</span>
                <p className="font-mono text-gray-400">
                  NAME: <span className="text-white hover:text-cyan-400 transition-colors">ROHITH RAJ</span><br />
                  CLASS: <span className="text-white">SHADOW SPINNER OF PITCH</span><br />
                  LIMITERS: <span className="text-white">WIDTH DISPERSION & DRAG ANGLE</span>
                </p>
              </div>

              {/* Cloud Access Gate */}
              <div className="pt-2">
                <CloudPortalAccess 
                  onEnterLocalSystem={handleEnterSystem}
                  onEnterGuestSystem={handleEnterGuestMode}
                  isLoggedInInReact={isLoggedIn}
                  isGuestMode={isGuest}
                  onReactLogin={(email) => {
                    audioManager.init();
                    audioManager.playQuestLegendaryUnlocked();
                    setIsLoggedIn(true);
                    setIsGuest(false);
                    if (email) {
                      setPlayer(prev => ({ ...prev, name: email.split('@')[0].toUpperCase() }));
                    }
                    
                    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                    setLogs((prev) => [
                      {
                        id: `lg-${Date.now()}`,
                        timestamp,
                        title: "CLOUD PROFILE DETECTED & LOADED",
                        description: `Securely synchronizing your levels, quests, and AI profiles. Running as ${email || 'chosen user'}`,
                        severity: "epic",
                        category: "system"
                      },
                      ...prev
                    ]);
                  }}
                  onReactLogout={() => {
                    setIsLoggedIn(false);
                    setIsGuest(false);
                  }}
                />
              </div>
            </div>
          </motion.div>
        ) : (
          /* 👑 SCREEN 2: SYSTEM OPERATING MULTI-TAB PORTAL (DASHBOARD) */
          <motion.div
            key="dashboard-system"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="container mx-auto px-4 py-6 z-10 relative space-y-6 max-w-7xl pl-4 md:pl-24 animate-fade-in"
          >
            {/* FLOATING SYSTEM SIDEBAR TRIGGER (HAMBURGER) */}
            <button
              onClick={() => { setIsMenuOpen(true); audioManager.playMenuOpen(); }}
              className="fixed top-6 left-6 z-50 p-3 bg-gradient-to-tr from-[#0d0d12] to-[#12121c] border border-cyan-500/30 rounded-xl text-cyan-400 shadow-[0_0_20px_rgba(0,217,255,0.25)] hover:shadow-[0_0_35px_rgba(0,217,255,0.55)] hover:border-cyan-405 transition-all duration-300 active:scale-95 cursor-pointer flex items-center justify-center pointer-events-auto"
              title="Open System Nexus Menu"
            >
              <Menu className="w-5 h-5 text-cyan-400" />
            </button>

            {/* HIGH-TECH SIDEBAR OVERLAY DRAWER CONTROL */}
            <AnimatePresence>
              {isMenuOpen && (
                <>
                  {/* Backdrop overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => { setIsMenuOpen(false); audioManager.playMenuClose(); }}
                    className="fixed inset-0 bg-black/85 backdrop-blur-md z-45 cursor-pointer"
                  />
                  {/* Sliding drawer panel */}
                  <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "-100%" }}
                    transition={{ type: "spring", damping: 26, stiffness: 190 }}
                    className="fixed top-0 left-0 h-full w-80 bg-[#06060c]/98 border-r border-[#7B2FFF]/30 p-6 z-50 shadow-[0_0_60px_rgba(123,47,255,0.35)] flex flex-col justify-between overflow-y-auto"
                  >
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-gray-900 pb-4">
                        <div>
                          <span className="text-[9px] text-[#7B2FFF] uppercase font-black tracking-widest block font-mono">CONTROL CONSOLE OVERVIEW</span>
                          <span className="text-[12.5px] text-white font-extrabold uppercase mt-1 block font-mono">MONARCH DECISION NEXUS</span>
                        </div>
                        <button
                          onClick={() => { setIsMenuOpen(false); audioManager.playMenuClose(); }}
                          className="p-2 hover:bg-gray-800/40 border border-transparent hover:border-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors cursor-pointer"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex flex-col gap-2">
                        {[
                          { id: "DASHBOARD", icon: <Layers className="w-4 h-4" />, label: "DASHBOARD" },
                          { id: "EVOLUTION_CHAMBER", icon: <Swords className="w-4 h-4" />, label: "EVOLUTION CHAMBER" },
                          { id: "SPELLBOOK", icon: <BookOpen className="w-4 h-4" />, label: "SKILL INSTANCES" },
                          { id: "DUNGEONS", icon: <Skull className="w-4 h-4" />, label: "MATCH DUNGEONS" },
                          { id: "DIRECTIVES", icon: <ListTodo className="w-4 h-4" />, label: "QUESTS" },
                          { id: "CHRONICLES", icon: <History className="w-4 h-4" />, label: "EVOLUTION LOG" },
                          { id: "FORECAST", icon: <LineChart className="w-4 h-4" />, label: "PROBABILITY ENGINE" },
                          { id: "AI_CORE", icon: <Brain className="w-4 h-4 text-cyan-400 animate-pulse" />, label: "SYSTEM OS (AI)" },
                          { id: "ASCENSION", icon: <CrownIcon className="w-4 h-4 animate-bounce" />, label: "ASCENSION CHAMBER" },
                        ].map((tab) => (
                          <button
                            key={tab.id}
                            onClick={() => {
                              setActiveTab(tab.id);
                              setIsMenuOpen(false);
                            }}
                            className={`w-full px-4 py-3.5 rounded-xl border text-xs font-mono font-bold tracking-widest flex items-center gap-3.5 transition-all duration-300 cursor-pointer uppercase ${
                              activeTab === tab.id
                                ? "bg-gradient-to-r from-[#7B2FFF] to-[#00D9FF] border-purple-400 text-white shadow-[0_4px_22px_rgba(123,47,255,0.45)]"
                                : "bg-black/60 border-transparent text-gray-400 hover:bg-[#121215]/80 hover:border-gray-850 hover:text-white"
                            }`}
                          >
                            {tab.icon}
                            <span>{tab.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-gray-900 pt-5 mt-6 space-y-4">
                      {/* Audio System Control Deck */}
                      <div className="bg-[#090910] border border-cyan-500/10 rounded-xl p-3.5 space-y-3.5">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-[8px] font-mono text-cyan-400 block uppercase font-bold tracking-widest">FREQUENCY NEXUS</span>
                            <span className="text-[10px] font-mono text-gray-400 block uppercase font-bold">Monarch Audio Core</span>
                          </div>
                          <button
                            onClick={handleToggleMute}
                            className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                              audioState.isMuted
                                ? "bg-rose-950/30 border-rose-500/30 text-rose-400 hover:bg-rose-950/50"
                                : "bg-cyan-950/30 border-cyan-500/30 text-cyan-400 hover:bg-cyan-950/50"
                            }`}
                            title={audioState.isMuted ? "Unmute Audio Core" : "Mute Audio Core"}
                          >
                            {audioState.isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                          </button>
                        </div>

                        {/* Slider controls */}
                        <div className="space-y-2.5 text-[9px] font-mono">
                          {/* Master Slider */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-gray-400">
                              <span className="flex items-center gap-1.5 font-bold"><Layers className="w-3 h-3 text-[#7B2FFF]" /> MASTER VOL</span>
                              <span className="text-[#f3f4f6] font-bold">{Math.round(audioState.masterVolume * 100)}%</span>
                            </div>
                            <input
                              type="range"
                              min="0"
                              max="1"
                              step="0.01"
                              value={audioState.masterVolume}
                              onChange={(e) => handleSetMasterVolume(parseFloat(e.target.value))}
                              className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none"
                            />
                          </div>

                          {/* SFX Slider */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-gray-400">
                              <span className="flex items-center gap-1.5 font-bold"><Zap className="w-3 h-3 text-[#00D9FF]" /> EFFECTS VOL</span>
                              <span className="text-[#f3f4f6] font-bold">{Math.round(audioState.effectsVolume * 100)}%</span>
                            </div>
                            <input
                              type="range"
                              min="0"
                              max="1"
                              step="0.01"
                              value={audioState.effectsVolume}
                              onChange={(e) => handleSetEffectsVolume(parseFloat(e.target.value))}
                              className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none"
                            />
                          </div>

                          {/* Ambient Slider */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-gray-400">
                              <span className="flex items-center gap-1.5 font-bold"><Music className="w-3 h-3 text-[#7B2FFF]" /> AMBIENT DRONE</span>
                              <span className="text-[#f3f4f6] font-bold">{Math.round(audioState.musicVolume * 100)}%</span>
                            </div>
                            <input
                              type="range"
                              min="0"
                              max="1"
                              step="0.01"
                              value={audioState.musicVolume}
                              onChange={(e) => handleSetMusicVolume(parseFloat(e.target.value))}
                              className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Cloud Sync Manager Dashboard Control Deck */}
                      <div className="mt-4">
                        <CloudPortalAccess 
                          onEnterLocalSystem={() => {}}
                          onEnterGuestSystem={handleEnterGuestMode}
                          isLoggedInInReact={isLoggedIn}
                          isGuestMode={isGuest}
                          onReactLogin={(email) => {
                            setIsGuest(false);
                            if (email) {
                              setPlayer(prev => ({ ...prev, name: email.split('@')[0].toUpperCase() }));
                            }
                          }}
                          onReactLogout={() => {
                            setIsLoggedIn(false);
                            setIsGuest(false);
                          }}
                        />
                      </div>

                      <div className="flex items-center justify-between bg-black/40 border border-gray-900 rounded-xl p-3">
                        <div>
                          <span className="text-[8px] font-mono text-gray-500 block uppercase font-bold">MONARCH SYSTEM ACTIVE</span>
                          <p className="text-[10px] text-[#00D9FF] font-mono mt-1 font-bold uppercase">LVL {player.level} • {player.currentStatus}</p>
                        </div>
                        <span className="text-[9px] font-mono text-[#7B2FFF] font-black uppercase tracking-wider animate-pulse">S-RANK ENGINE</span>
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* TOP FLOATING SYSTEM DIAGNOSTI HARDWARE PANEL */}
            <header className="p-4 sm:p-6 bg-gradient-to-r from-[#0d0d12] via-[#12121c] to-[#0d0d12] border border-cyan-500/25 rounded-2xl flex flex-col xl:flex-row items-center justify-between gap-6 shadow-[0_0_30px_rgba(0,217,255,0.1)] relative backdrop-blur-md overflow-hidden pt-16 xl:pt-6">
              {/* Dynamic high-tech decorative lights */}
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-pulse" />
              <div className="absolute right-0 top-0 w-32 h-32 bg-cyan-500/5 rounded-full filter blur-[50px]" />

              {/* Profile Details left (Skins/Rank Enlarged visually) */}
              <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-4 w-full xl:w-auto">
                <div className="w-16 h-16 bg-gradient-to-tr from-[#7B2FFF] via-indigo-900 to-cyan-500 rounded-2xl flex items-center justify-center border-2 border-cyan-400/30 shadow-[0_4px_20px_rgba(123,47,255,0.45)] relative grow-0 shrink-0">
                  <User className="w-8 h-8 text-white" />
                  <span className="absolute -bottom-1.5 -right-1.5 bg-[#7B2FFF] text-white text-[7.5px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest leading-none border border-cyan-405 shadow animate-bounce">
                    SPIN
                  </span>
                </div>
                <div className="space-y-1.5 w-full">
                  <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 justify-center sm:justify-start">
                    <h1 className="text-xl sm:text-2xl font-black font-mono text-white tracking-widest uppercase truncate max-w-[240px] mx-auto sm:mx-0">
                      {player.name}
                    </h1>
                    <span className="text-[8.5px] font-mono px-2 py-0.5 bg-cyan-950/40 border border-cyan-500/25 text-cyan-400 rounded-sm font-bold animate-pulse">
                      SHADOW MONARCH SYSTEM ACTS
                    </span>
                  </div>
                  
                  {/* HUGE BOLD POWER RANK DISPLAY */}
                  <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2.5 justify-center sm:justify-start">
                    <div className="flex items-center gap-1.5 justify-center">
                      <span className="text-[9.5px] text-gray-400 font-mono font-black uppercase">STATUS:</span>
                      <strong className="text-xl sm:text-2xl font-black font-mono tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#7B2FFF] via-[#00D9FF] to-white uppercase filter drop-shadow-[0_0_10px_rgba(0,217,255,0.25)] animate-pulse">
                        {player.currentStatus}
                      </strong>
                    </div>
                    <span className="hidden sm:inline text-gray-700 font-bold font-mono">|</span>
                    <span className="text-[10px] text-[#00D9FF] font-mono font-bold tracking-widest">{player.title.toUpperCase()}</span>
                  </div>
                </div>
              </div>

              {/* Glowing Level Tracker Circle Center */}
              <div className="flex flex-col items-center justify-center text-center px-6 border-y xl:border-y-0 xl:border-x border-gray-900/65 py-3 xl:py-0 w-full xl:w-auto">
                <span className="text-[9px] font-mono text-gray-500 block uppercase font-bold tracking-wider">SYSTEM REGISTRY LEVEL</span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-[#7B2FFF] font-mono font-black tracking-widest">LVL</span>
                  <span className="text-4xl md:text-5xl font-black font-mono text-white tracking-widest drop-shadow-[0_0_20px_rgba(123,47,255,0.61)]">
                    {player.level}
                  </span>
                </div>
              </div>

              {/* Glowing cyan status progress bar on the right */}
              <div className="w-full xl:w-72 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-gray-400">
                  <span className="font-extrabold tracking-wider">SYSTEM ENERGY SYNC (XP)</span>
                  <span className="text-[#00D9FF] font-black">
                    {player.xp}/{player.xpToNextLevel} XP
                  </span>
                </div>
                <div className="relative w-full bg-black h-3.5 rounded-full overflow-hidden border border-gray-900 shadow-inner">
                  {/* Glowing blue progress filler */}
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-500 to-[#00D9FF] shadow-[0_0_12px_#00D9FF]"
                    initial={{ width: 0 }}
                    animate={{ width: `${(player.xp / player.xpToNextLevel) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {/* Status beacon alert top corner */}
              <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-black/50 border border-gray-900 px-2 py-0.5 rounded-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
                <span className="text-[8px] font-mono text-gray-500 font-extrabold tracking-widest">MONARCH SYS ONLINE</span>
              </div>
            </header>

            {/* MAIN PORTAL ROW LAYOUT: Expanded Full-width layout for all tabs */}
            <div className="w-full animate-fade-in">
              
              {/* PRIMARY DISPLAY FOR ALL COMPONENT PANELS */}
              <main className="w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.15 }}
                  >
                    {/* TAB 1: THE PRIMARY STATUS DASHBOARD */}
                    {activeTab === "DASHBOARD" && (
                      <div className="w-full space-y-6">
                        
                        {/* 1. Core Profile Stats Block */}
                        <div className="p-6 bg-[#121215]/95 rounded-2xl border border-purple-500/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)] relative overflow-hidden">
                          {/* Inner glowing core decoration */}
                          <div className="absolute right-0 top-0 w-32 h-32 bg-[#7B2FFF]/5 rounded-full filter blur-[40px]" />
                          
                          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="space-y-4 text-center md:text-left w-full">
                              <div>
                                <h2 className="text-2xl font-black text-white uppercase font-mono tracking-widest">
                                  {player.name}
                                </h2>
                                <p className="text-xs font-mono text-purple-400 mt-1 uppercase">CLASS: SHADOW SYSTEM SELECTEE • REGISTRY STATE DETECTED</p>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-[11px] bg-black/60 p-4 border border-gray-850 rounded-xl w-full">
                                <div>
                                  <span className="text-gray-500 block uppercase font-bold text-[9px] tracking-wider">LEVEL STATE</span>
                                  <strong className="text-gray-200 block truncate">LVL {player.level} ({player.title})</strong>
                                </div>
                                <div>
                                  <span className="text-gray-500 block uppercase font-bold text-[9px] tracking-wider">CHRONICLE STATUS</span>
                                  <strong className="text-[#00D9FF] block truncate">{player.currentStatus}</strong>
                                </div>
                                <div>
                                  <span className="text-gray-500 block uppercase font-bold text-[9px] tracking-wider">NEXT PROBABILITY</span>
                                  <strong className="text-yellow-400 block truncate">{aiAnalysis ? aiAnalysis.forecastPercent : player.probabilityOfNextStatus}%</strong>
                                </div>
                                <div>
                                  <span className="text-gray-500 block uppercase font-bold text-[9px] tracking-wider">PROJECTED DAYS</span>
                                  <strong className="text-green-400 block truncate">{player.predictedDaysToNextStatus} Days</strong>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* 2. Combat Efficiency Bar (Below Stats, Above Attributes) */}
                        <div className="p-6 bg-gradient-to-r from-teal-950/20 via-[#101015] to-cyan-950/20 border border-cyan-500/25 rounded-2xl relative overflow-hidden backdrop-blur-md shadow-[0_0_20px_rgba(0,217,255,0.05)]">
                          <div className="absolute right-0 top-0 w-24 h-24 bg-cyan-500/5 rounded-full filter blur-[35px]" />
                          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="space-y-2 text-center md:text-left">
                              <span className="text-[10px] font-mono font-black text-cyan-400 tracking-widest block uppercase">MATRIX SYSTEM METRIC</span>
                              <h4 className="text-lg font-mono font-bold text-gray-200 uppercase tracking-widest flex items-center justify-center md:justify-start gap-2">
                                <Cpu className="w-5 h-5 text-[#00D9FF] animate-spin" />
                                KINETIC COMBAT EFFICIENCY MATRIX
                              </h4>
                              <p className="text-[11px] text-gray-400 max-w-2xl font-sans leading-relaxed">
                                Denotes preparation for real-life match performance based on training metrics in the Evolution Chamber and Dungeon Matches. Evolve core skills to synchronize rotation vectors and raise this coefficient.
                              </p>
                            </div>

                            <div className="flex items-center gap-5 bg-black/65 px-6 py-4 border border-cyan-500/15 rounded-xl shrink-0 w-full md:w-auto justify-center">
                              <span className="text-4xl font-black font-mono text-[#00D9FF] drop-shadow-[0_0_10px_rgba(0,217,255,0.4)]">
                                {player.efficiency}%
                              </span>
                              <div className="w-full md:w-36 space-y-1 font-mono text-[9px] uppercase font-bold text-gray-500">
                                <div className="flex justify-between">
                                  <span className="text-cyan-400">STATE:</span>
                                  <span className="text-white">
                                    {player.efficiency >= 80 ? "PERFECT" : player.efficiency >= 50 ? "STABLE" : "SYNC GAP"}
                                  </span>
                                </div>
                                <div className="relative h-1.5 w-full bg-black rounded-full overflow-hidden border border-gray-900">
                                  <div 
                                    className="h-full bg-gradient-to-r from-cyan-500 to-[#00D9FF]" 
                                    style={{ width: `${player.efficiency}%` }} 
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* 3. Attributes Module */}
                        <div className="w-full">
                          <AttributesPanel attributes={attributes} onBoostAttribute={handleUpgradeAttribute} />
                        </div>

                        {/* 4. Extended Pending Quest Directives Section */}
                        <div className="p-6 bg-[#0a0a0d] border border-gray-900 rounded-2xl relative shadow-2xl overflow-hidden space-y-4">
                          {/* Holographic grid lines ornament */}
                          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full filter blur-[30px]" />
                          
                          <div className="flex items-center justify-between border-b border-gray-950 pb-3">
                            <div className="space-y-1">
                              <span className="text-[11px] font-mono text-purple-400 uppercase tracking-widest font-black flex items-center gap-1.5">
                                <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                                PENDING QUEST DIRECTIVES
                              </span>
                              <p className="text-[10px] text-gray-500 font-sans">
                                Select a quest below to set it as active and automatically open the simulation tab to begin completion.
                              </p>
                            </div>
                            <span className={`text-[9.5px] font-mono px-2 py-1 rounded font-black tracking-wider shadow-sm uppercase ${
                              practiceQuests.filter((q) => !q.completed).length > 0 
                                ? "bg-amber-950/40 border border-amber-500/30 text-amber-400 animate-pulse" 
                                : "bg-emerald-950/40 border border-emerald-500/30 text-emerald-400"
                            }`}>
                              {practiceQuests.filter((q) => !q.completed).length} UNLOCKED
                            </span>
                          </div>

                          {practiceQuests.filter((q) => !q.completed).length === 0 ? (
                            <div className="py-6 text-center font-mono space-y-2">
                              <span className="text-[10px] text-emerald-400 font-bold block uppercase">✓ ALL LIMITERS DISMANTLED</span>
                              <p className="text-[11px] text-gray-500 font-sans max-w-md mx-auto">
                                You have completed all designated practice quests. Formulate additional drills inside the System OS core.
                              </p>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              {/* Scrollable Container of Quests with Selecting Option */}
                              <div className="max-h-[350px] overflow-y-auto pr-1 space-y-2.5 scrollbar-thin scrollbar-thumb-purple-900 scrollbar-track-black">
                                {practiceQuests.filter((q) => !q.completed).map((quest) => {
                                  const isCurrentlyActive = activePracticeQuestId === quest.id;
                                  return (
                                    <div 
                                      key={quest.id} 
                                      onClick={() => {
                                        setActivePracticeQuestId(quest.id);
                                        setActiveTab("EVOLUTION_CHAMBER");
                                        setLogs((prev) => [
                                          {
                                            id: `lg-${Date.now()}`,
                                            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                                            title: `TARGET ENGAGED: ${quest.name.toUpperCase()}`,
                                            description: `System locked active training metric on [${quest.name}]. Synergies routed.`,
                                            severity: "info",
                                          },
                                          ...prev,
                                        ]);
                                      }}
                                      className={`p-4 bg-black/50 hover:bg-[#121217]/80 rounded-xl relative transition-all duration-300 border cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                                        isCurrentlyActive 
                                          ? "border-purple-500 shadow-[0_0_15px_rgba(123,47,255,0.25)] bg-purple-950/5" 
                                          : "border-gray-950 hover:border-gray-800"
                                      }`}
                                    >
                                      <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                          <span className="text-[9px] font-mono text-purple-400 uppercase tracking-widest">{quest.skillName}</span>
                                          <span className="text-[8px] tracking-wider font-extrabold bg-gray-950 text-gray-400 px-1.5 py-0.5 rounded uppercase">{quest.difficulty}</span>
                                          {isCurrentlyActive && (
                                            <span className="text-[8.5px] font-mono text-cyan-400 font-black tracking-widest animate-pulse border border-cyan-500/20 bg-cyan-950/20 px-1 rounded uppercase">ACTIVE TRACK</span>
                                          )}
                                        </div>
                                        <h5 className="text-[12.5px] font-extrabold text-gray-100 uppercase font-mono tracking-wide group-hover:text-purple-300 transition-colors">{quest.name}</h5>
                                        <p className="text-[11px] text-gray-400 font-sans leading-relaxed">{quest.description}</p>
                                      </div>
                                      <div className="flex flex-row md:flex-col gap-2 shrink-0 md:items-end justify-between items-center border-t border-gray-900 md:border-t-0 pt-3 md:pt-0">
                                        <div className="text-[9.5px] font-mono text-gray-400 uppercase bg-[#070707] px-2.5 py-1.5 rounded border border-gray-900/60 leading-tight space-y-0.5">
                                          <div>XP: <strong className="text-white">+{quest.xpReward}</strong></div>
                                          <div>MASTERY: <strong className="text-[#00D9FF]">+{quest.masteryReward}</strong></div>
                                        </div>
                                        <span className="text-[10px] font-mono font-black border border-purple-500/35 group-hover:border-purple-400 px-3 py-1.5 rounded-lg text-purple-400 group-hover:bg-[#7B2FFF]/10 transition-all uppercase tracking-wider">
                                          ACTIVATE &rarr;
                                        </span>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>

                              <button
                                onClick={() => setActiveTab("DIRECTIVES")}
                                className="w-full mt-2 py-3 bg-gradient-to-r from-purple-950/20 to-indigo-950/20 hover:from-purple-950 hover:to-indigo-950 border border-purple-500/20 hover:border-purple-500/40 text-purple-400 hover:text-purple-200 rounded-xl text-xs font-mono font-black tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer shadow-lg"
                              >
                                <ListTodo className="w-4 h-4 animate-bounce" />
                                SECURE SYSTEM CONNECTION TO FULL QUEST DEPLOYER &rarr;
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                  {/* TAB 2: EVOLUTION CHAMBER (BALL METHOD LOGGER) */}
                  {activeTab === "EVOLUTION_CHAMBER" && (
                    <EvolutionChamber 
                      skills={skills} 
                      practiceQuests={practiceQuests}
                      activePracticeQuestId={activePracticeQuestId}
                      onCompletePracticeQuest={handleCompletePracticeQuest}
                      onCompleteSession={handleCompleteTraining} 
                      isAnalyzing={isAnalyzing} 
                    />
                  )}

                  {/* TAB 3: SKILLS INVENTORY & SPELLBOOK */}
                  {activeTab === "SPELLBOOK" && (
                    <SkillInventory
                      skills={skills}
                      practiceQuests={practiceQuests}
                      activeQuestId={activePracticeQuestId}
                      onActivatePracticeQuest={setActivePracticeQuestId}
                      onGeneratePracticeQuest={handleGeneratePracticeQuest}
                      onRegisterCustomSkill={handleRegisterCustomSkill}
                      onConfirmSkillEvolution={handleConfirmSkillEvolution}
                      onNavigateToTab={(tab) => { setActiveTab(tab); }}
                    />
                  )}

                  {/* TAB 4: DUNGEONS (MATCHES CONSOLE) */}
                  {activeTab === "DUNGEONS" && (
                    <DungeonReport
                      pastDungeons={dungeons}
                      skills={skills}
                      onAddDungeonRecord={handleAddDungeonRecord}
                      onDeleteDungeonRecord={handleDeleteDungeonRecord}
                      isEvaluating={isEvaluatingDungeon}
                      activeAuraUnlocked={activeAuraEffect}
                    />
                  )}

                  {/* TAB 5: SYSTEM DIRECTIVES (QUESTS) */}
                  {activeTab === "DIRECTIVES" && (
                    <SystemDirectives
                      directives={directives}
                      activeQuestId={activeQuestId}
                      onSelectQuest={setActiveQuestId}
                      onDeployToChamber={(id) => {
                        setActiveQuestId(id);
                        setActiveTab("EVOLUTION_CHAMBER");
                      }}
                      onForceTriggerSecretQuest={handleTriggerSecretQuest}
                      skills={skills}
                      practiceQuests={practiceQuests}
                      activePracticeQuestId={activePracticeQuestId}
                      onActivatePracticeQuest={setActivePracticeQuestId}
                      onAddCustomQuest={(newQuest) => {
                        setPracticeQuests((prev) => [newQuest, ...prev]);
                        setActivePracticeQuestId(newQuest.id);
                      }}
                      onNavigateToTab={setActiveTab}
                      playerRank={player.currentStatus}
                      playerLevel={player.level}
                    />
                  )}

                  {/* TAB 6: CHRONICLES LOG TIMELINE */}
                  {activeTab === "CHRONICLES" && (
                    <ChronicleLog logs={logs} />
                  )}

                  {/* TAB 7: IMMERSIVE STAT PROJECTORS */}
                  {activeTab === "FORECAST" && (
                    <ForecastEngine
                      player={player}
                      aiAnalysis={aiAnalysis}
                      skills={skills}
                      dungeons={dungeons}
                      onRefreshForecast={handleRunForecast}
                      isEvaluating={isAnalyzing}
                    />
                  )}

                  {/* TAB 8: DEDICATED INBUILT AI ECOSYSTEM CORE */}
                  {activeTab === "AI_CORE" && (
                    <AIEcosystemCore
                      player={player}
                      attributes={attributes}
                      skills={skills}
                      dungeons={dungeons}
                      practiceQuests={practiceQuests}
                      onAddPracticeQuest={(quest) => {
                        setPracticeQuests((prev) => [quest, ...prev]);
                        setActivePracticeQuestId(quest.id);
                      }}
                      onAddLog={(title, description, severity) => {
                        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                        setLogs((prev) => [
                          {
                            id: `lg-${Date.now()}`,
                            timestamp,
                            title,
                            description,
                            severity,
                          },
                          ...prev,
                        ]);
                      }}
                    />
                  )}

                  {/* TAB 8: THE ASCENSION CORE CHAMBER */}
                  {activeTab === "ASCENSION" && (() => {
                    const portalReqs = getAscensionRequirementsForNextRank(player.nextStatus);
                    const controlVal = attributes.find((a) => a.name.toLowerCase() === "control")?.value || 30;
                    return (
                      <div className="space-y-6">
                        <AnimatedPortal
                          onSuccess={(rank, title) => {
                            const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
                            setAscensionState((prev) => ({
                              ...prev,
                              completed: true,
                            }));

                            // Reset the testingquest so they can take the next one for future ranks
                            setPracticeQuests((pQuests) => pQuests.filter((q) => q.id !== "ascension-testing-quest"));
                            setActivePracticeQuestId(null);

                            const nextStat = getNextStatusOf(rank);
                            setPlayer((prev) => ({
                              ...prev,
                              title: title || portalReqs.proposedTitle,
                              level: prev.level + 2,
                              currentStatus: rank,
                              nextStatus: nextStat,
                              probabilityOfNextStatus: 85,
                            }));

                            setLogs((prevLogs) => [
                              {
                                id: `lg-${Date.now()}`,
                                timestamp,
                                title: "RANK ASCENSION SUCCESSFUL!",
                                description: `Rohith Raj has evolved to status [${rank}]! Title unlocked: [${title || portalReqs.proposedTitle}].`,
                                severity: "epic",
                              },
                              ...prevLogs,
                            ]);

                            setAttributes((prev) =>
                              prev.map((at) => ({
                                ...at,
                                value: Math.min(at.value + 15, 1000),
                                growthRate: "+9.2%",
                              }))
                            );
                          }}
                          onAcknowledge={() => {
                            setAscensionState((prev) => ({
                              ...prev,
                              completed: false,
                              failed: false,
                            }));
                          }}
                          onFailure={handleAscensionFailure}
                          attemptsLeft={ascensionState.attemptsLeft}
                          completed={ascensionState.completed}
                          failed={ascensionState.failed}
                          nextTitleProposed={portalReqs.proposedTitle}
                          challengeText={portalReqs.challengeDescription}
                          currentLevel={player.level}
                          currentControl={controlVal}
                          isQuestCompleted={player.level >= portalReqs.levelNeeded}
                          nextStatus={player.nextStatus}
                          practiceQuests={practiceQuests}
                          activePracticeQuestId={activePracticeQuestId}
                          onActivatePracticeQuest={setActivePracticeQuestId}
                          onAddPracticeQuest={(newQ) => setPracticeQuests((prev) => [newQ, ...prev])}
                          onNavigateToTab={setActiveTab}
                          weakestSkillName={([...skills].sort((a,b) => a.mastery - b.mastery)[0] || {name: "LEG BREAK"}).name}
                          weakestSkillId={([...skills].sort((a,b) => a.mastery - b.mastery)[0] || {id: "s1"}).id}
                        />
                      </div>
                    );
                  })()}
                </motion.div>
              </AnimatePresence>
            </main>
          </div>

            {/* HIGH-TECH HUD SCREEN PLATFORM SIGNATURE FOOTER */}
            <footer className="text-center py-6 border-t border-gray-900 mt-12 flex flex-col items-center justify-center gap-2">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                MONARCH SPINNER SYSTEM VERSION 3.0 • SECURE AI PIPELINE
              </span>
              <p className="text-[9.5px] text-gray-650 max-w-md font-mono">
                A dark Solo Leveling-inspired AI operating model acting as personal coach, mentor, quest system, and chronological evolution engine for Rohith Raj. 
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Custom Lucide helper representing Crown for the Monarch feeling
function CrownIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z" />
      <path d="M3 20h18" />
    </svg>
  );
}
