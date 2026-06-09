import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini API Client
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is not defined");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// 🌑 API ENDPOINT 1: MONARCH AI SYSTEM REPORT & ANALYSIS
app.post("/api/monarch-ai/analyze", async (req, res) => {
  try {
    const { player, attributes, skills, recentDungeons } = req.body;

    const hasApiKey = !!process.env.GEMINI_API_KEY;
    if (!hasApiKey) {
      // Return high-quality, thematic local/offline system results so the app is immediately fully functional!
      return res.json({
        currentLimiter: "Slider Pitch Consistency",
        recommendedTraining: "Holographic Target Session #4",
        expectedGrowth: "+4.1% Accuracy Gain",
        analysisText: "SYSTEM WARNING: Slider trajectory remains shallow. The rotation lacks dynamic bite. Core target analysis indicates over-reliance on standard Googly setup. Initiate lateral drift drills to stabilize release and break the current level plateau.",
        systemAlert: "CRITICAL: CURRENT LIMITER DISCOVERED IN THE EVOLUTION MATRIX",
        forecastPercent: 78,
        forecastReason: [
          "Control stats surged by +5.2% following recent Session data.",
          "Match experience is sufficient, but high-pressure error rate remains high.",
          "Unlock level threshold requires completing the upcoming Ascension trial."
        ]
      });
    }

    const ai = getAI();
    const prompt = `
      You are the ultimate voice of the MONARCH SYSTEM: an advanced, high-tech, futuristic holographic operating system designed for leg spinners (inspired by Jin-Woo's Solo Leveling system interface, but specifically dedicated to cricket spinners).
      The spinner is Rohith Raj (The Shadow Spinner). He is Level ${player?.level || 12}. Title: ${player?.title || "The Awakened"}. Status: ${player?.currentStatus || "E-Rank"}.

      Analyze his modern attributes:
      ${JSON.stringify(attributes || [])}

      Analyze his current Skill Inventory:
      ${JSON.stringify(skills || [])}

      Analyze his recent Dungeon Records (Matches):
      ${JSON.stringify(recentDungeons || [])}

      State his "Current Limiter" (a specific weakness restricting higher performance), recommended training drills, growth forecasts, and a highly thematic "System Alert" or alert of a critical blocker. Deliver feedback in a cold, high-tech, powerful holographic tone (e.g. 'CORE TARGET IDENTIFIED', 'SYSTEM ANOMALY RESOLVED').

      Respond STRICTLY in JSON according to this schema:
      {
        "currentLimiter": "Brief title of major spin/release weakness",
        "recommendedTraining": "Name of system simulation or elite drill suggested",
        "expectedGrowth": "Percent growth estimated, e.g., '+4.5% Deception'",
        "analysisText": "2-3 sentences of core high-tech holographic coach warning and feedback",
        "systemAlert": "An intimidating, high-tech, capitalized warning title",
        "forecastPercent": average probability integer (0 to 100) of ascending to next status (${player?.nextStatus || "D-Rank"}),
        "forecastReason": ["An array of 3 specific data-driven arguments based on attributes and pitch control indicators"]
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            currentLimiter: { type: Type.STRING },
            recommendedTraining: { type: Type.STRING },
            expectedGrowth: { type: Type.STRING },
            analysisText: { type: Type.STRING },
            systemAlert: { type: Type.STRING },
            forecastPercent: { type: Type.INTEGER },
            forecastReason: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["currentLimiter", "recommendedTraining", "expectedGrowth", "analysisText", "systemAlert", "forecastPercent", "forecastReason"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (err: any) {
    console.error("Monarch AI analysis failed:", err);
    res.status(500).json({
      error: "Failed to perform system analysis. Fallback generator active.",
      fallbackData: {
        currentLimiter: "Over Spin Release Angle",
        recommendedTraining: "Shadow Drift Grid Drill",
        expectedGrowth: "+3.5% Arcane Drift",
        analysisText: "The system is running on local fallback energy. Maintain current revs to breach status.",
        systemAlert: "SYSTEM OPERATING IN SAFE MATRIX MODE",
        forecastPercent: 70,
        forecastReason: ["Verify system API key link.", "Review standard drills inside Evolution Chamber."]
      }
    });
  }
});

// 🌑 API ENDPOINT 2: MONARCH DUNGEON (MATCH) EVALUATION REPORT
app.post("/api/monarch-ai/dungeon", async (req, res) => {
  try {
    const { overs, runs, wickets, economy, dotBalls, boundaries, dismissalType, rank, boundariesBreakdown, wicketsBreakdown } = req.body;

    const hasApiKey = !!process.env.GEMINI_API_KEY;
    if (!hasApiKey) {
      let listBoundariesRep = "";
      if (boundariesBreakdown && boundariesBreakdown.length > 0) {
        listBoundariesRep = boundariesBreakdown.map((b: any) => `${b.scoreType === "4" ? "FOUR" : "SIX"} hit on skill "${b.skillName}" to "${b.direction || "deep point"}" due to "${b.rootCause}" (${b.strokeType} stroke)`).join("; ");
      } else {
        listBoundariesRep = `${boundaries} boundaries conceded`;
      }

      let listWicketsRep = "";
      if (wicketsBreakdown && wicketsBreakdown.length > 0) {
        listWicketsRep = wicketsBreakdown.map((w: any) => `${w.dismissalType} taking batsman threat level "${w.batsmanThreat}" using skill "${w.skillName}"`).join("; ");
      } else if (wickets > 0) {
        listWicketsRep = `${wickets} wickets via ${dismissalType}`;
      } else {
        listWicketsRep = "no wickets";
      }

      // Simulated holographic report
      const performanceBonus = (wickets * 20) + (dotBalls * 3) - (runs * 1.5) - (boundaries * 5);
      const score = Math.min(Math.max(Math.round(50 + performanceBonus), 10), 100);

      return res.json({
        threatScore: score,
        aiDebrief: `Dungeon Rank: ${rank || "B"}-Rank. Threat neutralized successfully across ${overs} overs (econ: ${economy}). Targets taken down: ${listWicketsRep}. Boundary release vectors: ${listBoundariesRep || "none"}. Dynamic error lengths diagnostic resolved.`,
        unlockedAuraEffect: score > 80 ? "MONARCH GOLD AURA" : "SHADOW CYAN SPARKS"
      });
    }

    const ai = getAI();
    let boundariesDetailPrompt = "";
    if (boundariesBreakdown && boundariesBreakdown.length > 0) {
      boundariesDetailPrompt = "\nDetailed Conceded Boundaries list:\n" + boundariesBreakdown.map((b: any, index: number) => `  ${index + 1}. Hit: ${b.scoreType === "4" ? "FOUR" : "SIX"} runs | Skill used: ${b.skillName} | Field direction: ${b.direction || "deep mid wicket"} | Root cause of failure: ${b.rootCause} | Stroke played: ${b.strokeType}`).join("\n");
    }
    
    let wicketsDetailPrompt = "";
    if (wicketsBreakdown && wicketsBreakdown.length > 0) {
      wicketsDetailPrompt = "\nDetailed Dismissed Defenders (Wickets) list:\n" + wicketsBreakdown.map((w: any, index: number) => `  ${index + 1}. Dismissal: ${w.dismissalType} | Skill used: ${w.skillName} | Batter Level (threat): ${w.batsmanThreat}`).join("\n");
    }

    const prompt = `
      Evaluate a completed Match Dungeon of Rank "${rank || "B"}-Rank".
      Stats logged:
      - Overs bowled: ${overs}
      - Runs conceded: ${runs}
      - Wickets taken: ${wickets} (Econ: ${economy})
      - Dot balls: ${dotBalls}
      - Boundaries conceded total count: ${boundaries}
      ${wicketsDetailPrompt}
      ${boundariesDetailPrompt}

      Act as the MONARCH SYSTEM intelligence core. Assess the Threat Elimination efficiency, compute a dynamic 'threatScore' (between 10 and 100), and write a cold, powerful 'aiDebrief' summarizing physical spin metrics, tactics used, and a training directive.

      Respond STRICTLY in JSON according to this schema:
      {
        "threatScore": calculated integer (10-100),
        "aiDebrief": "3 sentences of futuristic assessment using terminology like target lock, RPM spikes, drift vectors, fending off batters.",
        "unlockedAuraEffect": "A 2-3 word high-tech visual holographic aura unlocked, e.g., 'Monarch Gold Glow' or 'Void Purple Discharge'"
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            threatScore: { type: Type.INTEGER },
            aiDebrief: { type: Type.STRING },
            unlockedAuraEffect: { type: Type.STRING }
          },
          required: ["threatScore", "aiDebrief", "unlockedAuraEffect"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (err: any) {
    console.error("Dungeon report generation failed:", err);
    res.status(500).json({
      error: "Dungeon analysis grid offline. Local calculation mode activated.",
      threatScore: 60,
      aiDebrief: "Dungeon conquered. Local sensors evaluated 3 wickets with sufficient rotation metrics. Stabilize length to maximize elimination scores.",
      unlockedAuraEffect: "STANDARD BLUE AURA"
    });
  }
});

// 🌑 API ENDPOINT 3: DYNAMIC CREATIVE QUESTS GENERATOR
app.post("/api/monarch-ai/generate-quest", async (req, res) => {
  const { category, difficulty, skillId, skillName, playerRank, playerLevel, customTheme } = req.body;
  const sName = (skillName || "LEG BREAK").toUpperCase();

  try {
    const hasApiKey = !!process.env.GEMINI_API_KEY;
    if (!hasApiKey) {
      // Local procedurally fallback high-quality generator
      const cleanId = `pq-dyn-${Date.now()}`;
      const diffUpper = (difficulty || "CHALLENGING").toUpperCase();
      const catUpper = (category || "CHALLENGE").toUpperCase();
      
      let xp = 150;
      let masteryObj = 350;
      let type: "CHAMBER_NET" | "CHAMBER_MATCH_SIM" | "DUNGEON_MATCH" = "CHAMBER_NET";
      let requirements: any = {};
      let name = "";
      let description = "";

      if (catUpper === "PRACTICE") {
        type = "CHAMBER_NET";
        requirements = {
          perfectBallsNeeded: diffUpper === "EASY" ? 4 : diffUpper === "MEDIUM" ? 6 : 8,
          oversMin: diffUpper === "EASY" ? 1 : diffUpper === "MEDIUM" ? 2 : 3,
        };
        xp = diffUpper === "EASY" ? 100 : diffUpper === "MEDIUM" ? 150 : 200;
        masteryObj = diffUpper === "EASY" ? 300 : diffUpper === "MEDIUM" ? 400 : 500;
        name = `${sName}: ${diffUpper} Alignment Drill`;
        description = `Stabilize your release vectors for ${sName}. Bowl ${requirements.oversMin} overs inside the Evolution Chamber nets with at least ${requirements.perfectBallsNeeded} Perfect Balls to clear the dynamic alignment path.`;
      } else if (catUpper === "CHALLENGE") {
        type = "CHAMBER_MATCH_SIM";
        requirements = {
          oversMin: diffUpper === "EASY" ? 2 : diffUpper === "MEDIUM" ? 3 : diffUpper === "CHALLENGING" ? 4 : 5,
          runsMaxLte: diffUpper === "EASY" ? 15 : diffUpper === "MEDIUM" ? 12 : diffUpper === "CHALLENGING" ? 10 : 8,
          dotBallsNeeded: diffUpper === "EASY" ? 6 : diffUpper === "MEDIUM" ? 9 : diffUpper === "CHALLENGING" ? 12 : 15,
        };
        if (diffUpper === "MONARCH" || diffUpper === "CHALLENGING") {
          requirements.wicketsNeeded = 1;
          requirements.skillsSpecificWickets = { [sName]: 1 };
        }
        xp = diffUpper === "EASY" ? 150 : diffUpper === "MEDIUM" ? 220 : diffUpper === "CHALLENGING" ? 300 : 500;
        masteryObj = diffUpper === "EASY" ? 350 : diffUpper === "MEDIUM" ? 450 : diffUpper === "CHALLENGING" ? 600 : 900;
        name = `${sName}: ${diffUpper} Glacial Fortress`;
        description = `Impose absolute length limits under ${diffUpper} load. Complete a ${requirements.oversMin}-over Match Sim restricting batsman to ${requirements.runsMaxLte} runs while registering ${requirements.dotBallsNeeded} dots.`;
      } else {
        // OTHER / DUNGEON TIER
        type = "DUNGEON_MATCH";
        requirements = {
          wicketsNeeded: diffUpper === "EASY" ? 1 : diffUpper === "MEDIUM" ? 2 : 3,
          dotBallsNeeded: diffUpper === "EASY" ? 4 : diffUpper === "MEDIUM" ? 8 : 12,
          skillsSpecificWickets: { [sName]: diffUpper === "EASY" ? 1 : 2 }
        };
        xp = diffUpper === "EASY" ? 200 : diffUpper === "MEDIUM" ? 300 : diffUpper === "CHALLENGING" ? 400 : 600;
        masteryObj = diffUpper === "EASY" ? 400 : diffUpper === "MEDIUM" ? 500 : diffUpper === "CHALLENGING" ? 700 : 1000;
        name = `${sName}: Shadow ${diffUpper} Purge`;
        description = `Strike down defender coordinates directly inside the Match Dungeon. Capture ${requirements.wicketsNeeded} wickets with ${sName} and choke scoring zones under extreme conditions.`;
      }

      if (customTheme) {
        name = `Synthesized ${customTheme.substring(0, 30).toUpperCase()}`;
        description = `Dynamic system directive themed around "${customTheme}". Bowl accurately with ${sName} under deep tactical parameters. ` + description;
      }

      return res.json({
        id: cleanId,
        skillId: skillId || "s1",
        skillName: sName,
        name,
        description,
        difficulty: diffUpper,
        xpReward: xp,
        masteryReward: masteryObj,
        type,
        requirements,
        completed: false,
        attemptsCount: 0,
        lastAttemptStatus: "NONE",
      });
    }

    const ai = getAI();
    const prompt = `
      You are the MONARCH SYSTEM: an advanced, Solo Leveling-inspired leg spin technology holographic core.
      Generate a customized, highly creative training Quest for the spinner Rohith Raj.
      
      Current Player details:
      - Level: ${playerLevel || 10}
      - Rank Status: ${playerRank || "E-Rank"}
      
      Quest Parameters requested:
      - Skill targeted: ${sName} (e.g. LEG BREAK, GOOGLY, SLIDER, FLIPPER, etc.)
      - Quest Category: ${category || "CHALLENGE"} (choices: "PRACTICE" for Net drills, "CHALLENGE" for Match Sim, "OTHER" for Dungeon matches / Story milestones)
      - Difficulty: ${difficulty || "CHALLENGING"} (choices: "EASY", "MEDIUM", "CHALLENGING", "MONARCH")
      - Custom Player Prompt/Focus: ${customTheme || "None provided"}

      Creative task:
      Write an incredibly thematic Solo Leveling style leg-spin quest name, description, and configure the requirements so they are mathematically demanding and mathematically evaluable.
      Depending on the Rank status (under E-Rank up to the supreme "Shadow Monarch" or "Absolute Sovereign Monarch"), increase the intensity of the flavor text and physical targets. 

      Requirements schema limits to keep in mind (only output the fields that make sense for this quest type):
      - type: must be "CHAMBER_NET" (if Category is PRACTICE), "CHAMBER_MATCH_SIM" (if Category is CHALLENGE), or "DUNGEON_MATCH" (if Category is OTHER)
      - requirements:
        - oversMin: integer of min overs required (recommended 1-3 for PRACTICE/EASY, 3-5 for CHALLENGE, 2-4 for OTHER)
        - perfectBallsNeeded: integer of perfect releases (great for CHAMBER_NET / PRACTICE)
        - closeOrBetterNeeded: integer (great for Net drills)
        - wicketsNeeded: integer of total wickets
        - runsMaxLte: integer of maximum runs allowed to concede (crucial for Match Simulation or Dungeon containment)
        - dotBallsNeeded: integer of dot balls required
        - skillsSpecificWickets: JSON object like {"\${sName}": integer} if specific wickets are required with the selected skill. Output actual skill in JSON string!
        - noWidesOrNoBalls: boolean, if true no extra runs are allowed.

      Respond STRICTLY in JSON according to this schema:
      {
        "name": "High-tech thematic quest title (e.g., 'Glacial Drift Squeeze Phase V', 'Googly Castled Gatekeeper')",
        "description": "3 sentences of lore-heavy, high-tech holographic leg spin instructions. Talk about wrist angle turn, dynamic drift vectors, fending off batters.",
        "difficulty": "EASY" | "MEDIUM" | "CHALLENGING" | "MONARCH" (match what was requested),
        "type": "CHAMBER_NET" | "CHAMBER_MATCH_SIM" | "DUNGEON_MATCH" (match category guidelines),
        "xpReward": calculated integer (80 to 800 based on difficulty),
        "masteryReward": calculated integer (200 to 1200 based on difficulty),
        "requirements": {
           // only include fields appropriate, with strict values fitting leg spin.
        }
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            difficulty: { type: Type.STRING },
            type: { type: Type.STRING },
            xpReward: { type: Type.INTEGER },
            masteryReward: { type: Type.INTEGER },
            requirements: {
              type: Type.OBJECT,
              properties: {
                oversMin: { type: Type.INTEGER },
                perfectBallsNeeded: { type: Type.INTEGER },
                closeOrBetterNeeded: { type: Type.INTEGER },
                wicketsNeeded: { type: Type.INTEGER },
                runsMaxLte: { type: Type.INTEGER },
                dotBallsNeeded: { type: Type.INTEGER },
                skillsSpecificWickets: {
                  type: Type.OBJECT,
                  additionalProperties: { type: Type.INTEGER }
                },
                noWidesOrNoBalls: { type: Type.BOOLEAN }
              }
            }
          },
          required: ["name", "description", "difficulty", "type", "xpReward", "masteryReward", "requirements"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    // Ensure actual upper-cased skillsSpecificWickets
    if (parsedData.requirements && parsedData.requirements.skillsSpecificWickets) {
      const keys = Object.keys(parsedData.requirements.skillsSpecificWickets);
      const cleanedSpecs: Record<string, number> = {};
      keys.forEach((k) => {
        cleanedSpecs[k.toUpperCase()] = parsedData.requirements.skillsSpecificWickets[k];
      });
      parsedData.requirements.skillsSpecificWickets = cleanedSpecs;
    }

    const fullQuest = {
      id: `pq-dyn-\${Date.now()}`,
      skillId: skillId || "s1",
      skillName: sName,
      ...parsedData,
      completed: false,
      attemptsCount: 0,
      lastAttemptStatus: "NONE",
    };

    res.json(fullQuest);
  } catch (err: any) {
    console.error("Dynamic AI quests synthesis failed:", err);
    res.status(200).json({
      id: `pq-dyn-\${Date.now()}`,
      skillId: skillId || "s1",
      skillName: sName,
      name: `Sync Matrix: \${sName}`,
      description: "Holographic calibration failed, safe mode active. Bowl accurately to secure standard calibration masteries.",
      difficulty: difficulty || "CHALLENGING",
      xpReward: 200,
      masteryReward: 500,
      type: "CHAMBER_NET",
      requirements: { perfectBallsNeeded: 5 },
      completed: false,
      attemptsCount: 0,
      lastAttemptStatus: "NONE",
    });
  }
});

// START EXPRESS/VITE HOTWIRE
async function startServer() {
  // Vite dev or production server configuration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Monarch Server] Online and ready on http://0.0.0.0:${PORT}`);
  });
}

startServer();
