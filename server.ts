import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY" || key === "") {
      console.warn("GEMINI_API_KEY environment variable is not configured yet or has a placeholder.");
      return null;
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

// 1. Frictionless Capture Endpoint
app.post("/api/ai/parse-task", async (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: "Text prompt is required" });
  }

  const client = getGeminiClient();
  const today = "2026-06-07"; // Hardcoded mockup perspective matching timestamp

  if (!client) {
    // Elegant fallback mock representing the frictionless capture logic
    console.log("[Demo Mode] Simulating Parse Task response");
    const lower = text.toLowerCase();
    const tasks = [];
    
    if (lower.includes("gym") || lower.includes("workout")) {
      tasks.push({
        title: "Morning Habit: Energetic Gym Session",
        date: today,
        time: "07:30",
        durationMinutes: 45,
        energyRequired: "High",
        category: "Health",
        notes: "Cardio & strength focus. Capturing automatic routine preset."
      });
    }
    if (lower.includes("bill") || lower.includes("internet") || lower.includes("pay")) {
      tasks.push({
        title: "Settle Internet Bill",
        date: today,
        time: "17:00",
        durationMinutes: 15,
        energyRequired: "Low",
        category: "Finances",
        notes: "Quick check-out on payment mobile banking portal."
      });
    }
    if (tasks.length === 0) {
      tasks.push({
        title: text.length > 40 ? text.substring(0, 40) + "..." : text,
        date: today,
        time: "12:00",
        durationMinutes: 30,
        energyRequired: "Medium",
        category: "Life",
        notes: "Auto-captured on-the-go item"
      });
    }

    return res.json({
      tasks,
      interpretation: "⚡ Capturing task list in [Demo Mode] (No API key found). You'll see real custom natural-language parsing in live mode!",
      isDemo: true
    });
  }

  try {
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Parse the following unstructured on-the-go text note into clean schedule tasks: "${text}". Today's date is Sunday ${today}. Relative dates like "tomorrow" is 2026-06-08, "this Friday" is 2026-06-12.`,
      config: {
        systemInstruction: "You are the parsing brain of an AI Life Manager app. Take messy human thoughts and extract structured schedule events.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tasks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Clear summary of the task" },
                  date: { type: Type.STRING, description: "Target date in YYYY-MM-DD" },
                  time: { type: Type.STRING, description: "Time of day in HH:MM (24-hour style), omit or leave empty if unclear." },
                  durationMinutes: { type: Type.INTEGER, description: "Estimated duration in minutes. Typically 15, 30, 45, 60 if not stated." },
                  energyRequired: { type: Type.STRING, enum: ["High", "Medium", "Low"], description: "Energy block size rating based on intensity" },
                  category: { type: Type.STRING, enum: ["Work", "Study", "Health", "Life", "Finances"], description: "Primary visual task grouping" },
                  notes: { type: Type.STRING, description: "Short descriptive notes from context" }
                },
                required: ["title", "date", "energyRequired", "category"]
              }
            },
            interpretation: { type: Type.STRING, description: "A friendly, ultra-engaging summary of what was parsed and auto-scheduled." }
          },
          required: ["tasks", "interpretation"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    return res.json({ ...parsedData, isDemo: false });
  } catch (error: any) {
    console.error("Gemini Parse Task Error:", error);
    return res.status(500).json({ error: "Failed to parse query via AI. " + error.message });
  }
});

// 2. Schedule Energy Optimization Endpoint
app.post("/api/ai/energy-scheduler", async (req, res) => {
  const { tasks, currentEnergyLevel } = req.body;
  if (!tasks) {
    return res.status(400).json({ error: "Tasks array is required" });
  }

  const client = getGeminiClient();

  if (!client) {
    // Demonstration simulated dynamic scheduler behavior: order based on High/Medium/Low state
    console.log("[Demo Mode] Simulating Energy Scheduler optimization");
    const timeline = [
      { timeSlot: "08:00 AM", taskId: null, suggestedActivity: "Fresh startup & morning check", energyMatch: "Rest", reason: "Good time to organize the mind" },
      { timeSlot: "10:00 AM", taskId: null, suggestedActivity: "Deep Focus Session", energyMatch: currentEnergyLevel === "High" ? "Optimal" : "Sub-optimal", reason: currentEnergyLevel === "High" ? "Peak focus time matches your High self-rating!" : "Might feel dragging since your energy is rated " + currentEnergyLevel },
      { timeSlot: "02:00 PM", taskId: null, suggestedActivity: "Light Admin & Maintenance Work", energyMatch: "Optimal", reason: "Suits post-lunch metabolic dip" },
      { timeSlot: "04:00 PM", taskId: null, suggestedActivity: "Secondary focus window", energyMatch: currentEnergyLevel === "Medium" ? "Optimal" : "Rest", reason: "Steady recovery zone" },
      { timeSlot: "06:00 PM", taskId: null, suggestedActivity: "Wind-down & casual chores", energyMatch: "Optimal", reason: "Keep it light after active hours" }
    ];

    // Allocate tasks from the list to timeline slots dynamically
    const taskQueue = [...tasks];
    for (const slot of timeline) {
      if (taskQueue.length > 0) {
        // High energy tasks preferred in the morning (10:00 AM)
        if (slot.timeSlot === "10:00 AM") {
          const highIdx = taskQueue.findIndex(t => t.energyRequired === "High");
          if (highIdx !== -1) {
            slot.taskId = taskQueue[highIdx].id;
            slot.suggestedActivity = `🚀 Active Focus: ${taskQueue[highIdx].title}`;
            taskQueue.splice(highIdx, 1);
            continue;
          }
        }
        // Low energy tasks mapped to 02:00 PM or standard slots
        const nextTask = taskQueue.shift();
        if (nextTask) {
          slot.taskId = nextTask.id;
          slot.suggestedActivity = `⚡ Scheduled: ${nextTask.title}`;
        }
      }
    }

    return res.json({
      timeline,
      summary: `📅 Simulated Energy Allocation: Since your current state is **${currentEnergyLevel}**, we've shifted strenuous tasks into sweet windows and reserved off-peak slots for light management. (Requires Gemini Key to personalize!).`,
      isDemo: true
    });
  }

  try {
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Given these user tasks: ${JSON.stringify(tasks)} and the user's current self-reported subjective energy state is "${currentEnergyLevel}". Create an hourly block schedule distribution across standard slots: 08:00 AM, 10:00 AM, 12:00 PM, 02:00 PM, 04:00 PM, 06:00 PM. Optimize so High energy tasks match their high peak times, and lighter chores align with low periods. Return exact task match references.`,
      config: {
        systemInstruction: "You are the Energy Scheduler brain for an AI task manager. Distribute and match tasks to slots and explain why it fits their metabolic rhythm.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            timeline: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  timeSlot: { type: Type.STRING, description: "e.g., '08:00 AM', '10:00 AM', '12:00 PM'" },
                  taskId: { type: Type.STRING, description: "The ID from the task array list to schedule, or leave null for rest/empty" },
                  suggestedActivity: { type: Type.STRING, description: "Label for the slot" },
                  energyMatch: { type: Type.STRING, enum: ["Optimal", "Sub-optimal", "Rest"] },
                  reason: { type: Type.STRING, description: "Engaging feedback on why this task goes in this metabolic window" }
                },
                required: ["timeSlot", "energyMatch"]
              }
            },
            summary: { type: Type.STRING, description: "Inspiring summary explanation matching their bio-rhythm to their day's layout." }
          },
          required: ["timeline", "summary"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    return res.json({ ...parsedData, isDemo: false });
  } catch (error: any) {
    console.error("Gemini Energy Scheduler Error:", error);
    return res.status(500).json({ error: "Failed to optimize schedule via AI. " + error.message });
  }
});

// 3. Procrastination De-stress Breakout Nudge Endpoint
app.post("/api/ai/anti-procrastinate", async (req, res) => {
  const { taskTitle, taskCategory } = req.body;
  if (!taskTitle) {
    return res.status(400).json({ error: "Task title is required" });
  }

  const client = getGeminiClient();

  if (!client) {
    // Elegant demonstration mock for the Anti-Procrastination feature
    console.log("[Demo Mode] Simulating Anti-Procrastination breakout tasks");
    return res.json({
      subTasks: [
        { title: `🔑 Step 1: Open workspace and look at ${taskTitle || "work"} for just 2 mins`, durationMinutes: 5 },
        { title: `📝 Step 2: Jot down one single sentence or write draft title outline`, durationMinutes: 5 },
        { title: `☕ Step 3: Stand up, stretch, and reward yourself for getting started!`, durationMinutes: 5 }
      ],
      motivationQuote: "✨ 'The secret of getting ahead is getting started. The secret of getting started is breaking your complex overwhelming tasks into small manageable tasks, and starting on the first one.' — Mark Twain (Simulated Demo)",
      isDemo: true
    });
  }

  try {
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `The user has been procrastinating on this task for 3 days: "${taskTitle}" (${taskCategory}). Break this intimidating task down into exactly THREE atomic, ludicrously simple outline steps that take exactly 5 minutes each to overcome entry friction. Add a supportive, warm, but humorous quote at the end.`,
      config: {
        systemInstruction: "You are the 'destressing coach' companion in an AI task manager. Your goal is to defeat overwhelm. Generate tiny micro-goals.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subTasks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "A super low-friction small objective (e.g., 'Put on walking shoes' instead of 'Run 10 kilometers')" },
                  durationMinutes: { type: Type.INTEGER, description: "Exactly 5" }
                },
                required: ["title", "durationMinutes"]
              }
            },
            motivationQuote: { type: Type.STRING, description: "A tailored, funny or super helpful quote to defeat standard executive dysfunction." }
          },
          required: ["subTasks", "motivationQuote"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    return res.json({ ...parsedData, isDemo: false });
  } catch (error: any) {
    console.error("Gemini Anti-Procrastination Error:", error);
    return res.status(500).json({ error: "Failed to generate anti-procrastination tasks via AI. " + error.message });
  }
});

// Serve static assets in production, setup Vite middleware in development
async function bootstrap() {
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

  // Start Server binding to host 0.0.0.0 and Port 3000
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Life Manager server running on http://0.0.0.0:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Failed to boot applet server:", err);
});
