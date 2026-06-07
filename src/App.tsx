import { useState, useEffect, useRef } from "react";
import { 
  motion, 
  AnimatePresence 
} from "motion/react";
import {
  Smartphone,
  Sparkles,
  Brain,
  Timer,
  ChevronRight,
  Code,
  CreditCard,
  CheckCircle2,
  Calendar,
  Flame,
  Activity,
  Terminal,
  ArrowRight,
  Lock,
  Unlock,
  RefreshCw,
  Plus,
  AlertCircle,
  Trash2,
  Layers,
  Volume2,
  Trash,
  HelpCircle,
  FileText,
  DollarSign
} from "lucide-react";
import { LifeTask, EnergyLevelType, ApiLog, ScheduledSlot } from "./types";
import { CODE_TEMPLATES } from "./builderGuideTemplates";

const PRESET_CONVERSATIONS = [
  "Remind me to pay the internet bill this Friday at 5 PM and block out gym time every morning.",
  "Schedule dynamic deep coding block for 3 hours tomorrow at 1:30 PM, urgent focus required.",
  "Pick up fresh groceries Monday after work at 6 PM, keep it light and quick.",
  "Study complex math textbook chapters tonight around 8 PM, high concentration mode."
];

const INITIAL_TASKS: LifeTask[] = [
  {
    id: "task-1",
    title: "Read advanced compiler textbook",
    date: "2026-06-07",
    time: "10:00",
    durationMinutes: 90,
    energyRequired: "High",
    category: "Study",
    isCompleted: false,
    pushedBackCount: 3,
    notes: "Intimidating concept. Has been pushed back 3 days in a row due to friction."
  },
  {
    id: "task-2",
    title: "Weekly organic grocery run",
    date: "2026-06-07",
    time: "14:30",
    durationMinutes: 45,
    energyRequired: "Medium",
    category: "Life",
    isCompleted: false,
    pushedBackCount: 0
  },
  {
    id: "task-3",
    title: "Review SaaS monthly cloud billing",
    date: "2026-06-07",
    time: "17:30",
    durationMinutes: 15,
    energyRequired: "Low",
    category: "Finances",
    isCompleted: true,
    pushedBackCount: 0
  }
];

export default function App() {
  // Mobile app simulated database state
  const [tasks, setTasks] = useState<LifeTask[]>(INITIAL_TASKS);
  const [currentEnergyLevel, setCurrentEnergyLevel] = useState<EnergyLevelType>("Medium");
  const [scheduledTimeline, setScheduledTimeline] = useState<ScheduledSlot[]>([]);
  const [timelineSummary, setTimelineSummary] = useState<string>("Set your current energy state, then tap 'Schedule' to distribute physical loading peak blocks evenly!");
  
  // App views: 'calendar' | 'capture' | 'nudges' 
  const [mobileActiveTab, setMobileActiveTab] = useState<'calendar' | 'capture' | 'nudges'>('calendar');
  
  // Capture UI form states
  const [captureInput, setCaptureInput] = useState<string>("");
  const [isCapturing, setIsCapturing] = useState<boolean>(false);
  
  // Procrastination Coach states
  const [coachActiveTaskId, setCoachActiveTaskId] = useState<string | null>("task-1");
  const [substepsBreakout, setSubstepsBreakout] = useState<{ title: string; durationMinutes: number }[]>([]);
  const [coachQuote, setCoachQuote] = useState<string>("");
  const [isCoaching, setIsCoaching] = useState<boolean>(false);

  // Billing and meter state
  const [isPremium, setIsPremium] = useState<boolean>(false);
  const [dailyCredits, setDailyCredits] = useState<number>(3);
  const [showPaywall, setShowPaywall] = useState<boolean>(false);
  const [isUpgrading, setIsUpgrading] = useState<boolean>(false);

  // Developer panel state
  const [devActiveTab, setDevActiveTab] = useState<'roadmap' | 'telemetry' | 'monetization' | 'haptics'>('roadmap');
  const [roadmapWeek, setRoadmapWeek] = useState<number>(1);
  const [apiLogs, setApiLogs] = useState<ApiLog[]>([]);
  const [systemAlertMessage, setSystemAlertMessage] = useState<string | null>(null);

  // Clock state
  const [currentTime, setCurrentTime] = useState<string>("");

  // Haptic feedback simulation state
  const [hapticIntensity, setHapticIntensity] = useState<'light' | 'medium' | 'success' | null>(null);
  const [hapticSoundEnabled, setHapticSoundEnabled] = useState<boolean>(true);
  const [hapticIndicatorMsg, setHapticIndicatorMsg] = useState<string | null>(null);
  const [hapticLog, setHapticLog] = useState<{ time: string; type: string; description: string }[]>([]);

  // Quiet acoustic simulation of physical Taptic Engine clicks
  const playHapticSound = (type: 'light' | 'medium' | 'success') => {
    if (!hapticSoundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      if (type === 'light') {
        osc.frequency.setValueAtTime(140, ctx.currentTime);
        gain.gain.setValueAtTime(0.012, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.03);
        osc.start();
        osc.stop(ctx.currentTime + 0.04);
      } else if (type === 'medium') {
        osc.frequency.setValueAtTime(105, ctx.currentTime);
        gain.gain.setValueAtTime(0.025, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);
        osc.start();
        osc.stop(ctx.currentTime + 0.06);
      } else if (type === 'success') {
        osc.frequency.setValueAtTime(125, ctx.currentTime);
        gain.gain.setValueAtTime(0.018, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);
        
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.frequency.setValueAtTime(160, ctx.currentTime + 0.07);
        gain2.gain.setValueAtTime(0, ctx.currentTime);
        gain2.gain.setValueAtTime(0.018, ctx.currentTime + 0.07);
        gain2.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.13);
        
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
        osc2.start(ctx.currentTime + 0.07);
        osc2.stop(ctx.currentTime + 0.14);
      }
    } catch (e) {
      console.warn("Acoustic haptic blocked by browser gesture restriction:", e);
    }
  };

  const triggerHaptic = (type: 'light' | 'medium' | 'success', description: string) => {
    // 1) Trigger native device vibration if backed by physical hardware
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try {
        if (type === 'light') navigator.vibrate(15);
        else if (type === 'medium') navigator.vibrate(35);
        else if (type === 'success') navigator.vibrate([30, 40, 30]);
      } catch (_) {}
    }

    // 2) Trigger standard Web Audio synthetic physical actuator sound
    playHapticSound(type);

    // 3) Create visual shake feedback for the phone container
    setHapticIntensity(type);
    
    // 4) Display discrete visual feedback notification banner inside the smartphone container mimicking Android Toast / iOS Dynamic Island alert
    setHapticIndicatorMsg(`📳 HAPTIC: ${type.toUpperCase()} (${description})`);
    
    // 5) Log to the haptic simulation history for debugging and telemetry
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setHapticLog(prev => [{ time: nowStr, type, description }, ...prev].slice(0, 15));

    setTimeout(() => {
      setHapticIntensity(null);
    }, 120);

    setTimeout(() => {
      setHapticIndicatorMsg(prev => prev === `📳 HAPTIC: ${type.toUpperCase()} (${description})` ? null : prev);
    }, 1800);
  };

  useEffect(() => {
    // Sync current live UTC/local clock string
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Log API helper to feed telemetry box
  const appendLog = (endpoint: string, direction: 'request' | 'response', payload: any) => {
    const newLog: ApiLog = {
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      endpoint,
      direction,
      payload
    };
    setApiLogs(prev => [newLog, ...prev].slice(0, 30)); // limit to fast recent 30 logs
  };

  // Consume 1 quota credit for free tier, check balance
  const checkAndConsumeCredit = (): boolean => {
    if (isPremium) return true;
    if (dailyCredits <= 0) {
      setShowPaywall(true);
      return false;
    }
    setDailyCredits(prev => prev - 1);
    return true;
  };

  // Service 1: Parse Task Conversational AI Capture
  const handleParseCapture = async (textToParse?: string) => {
    const query = textToParse || captureInput;
    if (!query.trim()) return;

    if (!checkAndConsumeCredit()) return;

    setIsCapturing(true);
    appendLog("/api/ai/parse-task", "request", { text: query });

    try {
      const response = await fetch("/api/ai/parse-task", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: query })
      });

      if (!response.ok) throw new Error("Server responded with error code " + response.status);
      const data = await response.json();
      appendLog("/api/ai/parse-task", "response", data);

      // Map parsed tasks to database
      if (data.tasks && Array.isArray(data.tasks)) {
        const generatedTasks: LifeTask[] = data.tasks.map((t: any, index: number) => ({
          id: `ai-parsed-${Date.now()}-${index}`,
          title: t.title || "Custom AI Task",
          date: t.date || "2026-06-07",
          time: t.time || undefined,
          durationMinutes: t.durationMinutes || 30,
          energyRequired: t.energyRequired || 'Medium',
          category: t.category || 'Life',
          isCompleted: false,
          pushedBackCount: 0,
          notes: t.notes || "Analyzed by Frictionless Capture API."
        }));

        setTasks(prev => [...generatedTasks, ...prev]);
        setCaptureInput("");
        setSystemAlertMessage(`🎉 Capture successful! AI successfully parsed and scheduled ${data.tasks.length} item(s) on your list!`);
        
        // Auto-switch to calendar tab to view parsed outcomes
        setMobileActiveTab('calendar');
      }
    } catch (err: any) {
      console.error(err);
      appendLog("/api/ai/parse-task", "response", { error: err.message, status: "failed" });
      setSystemAlertMessage(`⚠️ Fetching failed. Are you sure the backend package process or server is active? Mock fallback applied in telemetries.`);
    } finally {
      setIsCapturing(false);
    }
  };

  // Service 2: Optimize Energy Block Schedule
  const handleOptimizeEnergy = async () => {
    if (!checkAndConsumeCredit()) return;

    appendLog("/api/ai/energy-scheduler", "request", { tasks, currentEnergyLevel });
    setTimelineSummary("Rearranging workflow peak hours via metabolic AI models...");

    try {
      const response = await fetch("/api/ai/energy-scheduler", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tasks, currentEnergyLevel })
      });

      if (!response.ok) throw new Error("Server error " + response.status);
      const data = await response.json();
      appendLog("/api/ai/energy-scheduler", "response", data);

      if (data.timeline) {
        setScheduledTimeline(data.timeline);
        setTimelineSummary(data.summary || "Success!");
        setSystemAlertMessage(`⚡ Your day is now optimized matching biological ${currentEnergyLevel} energy cycles!`);
      }
    } catch (err: any) {
      console.error(err);
      appendLog("/api/ai/energy-scheduler", "response", { error: err.message });
      setSystemAlertMessage(`⚠️ Backend optimized scheduler pipeline timed out.`);
    }
  };

  // Service 3: Anti-procrastination coach Nudge
  const handleCoachingNudge = async (targetId: string) => {
    const targetTask = tasks.find(t => t.id === targetId);
    if (!targetTask) return;

    if (!checkAndConsumeCredit()) return;

    setIsCoaching(true);
    appendLog("/api/ai/anti-procrastinate", "request", { taskTitle: targetTask.title, taskCategory: targetTask.category });

    try {
      const response = await fetch("/api/ai/anti-procrastinate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ taskTitle: targetTask.title, taskCategory: targetTask.category })
      });

      if (!response.ok) throw new Error("Server error " + response.status);
      const data = await response.json();
      appendLog("/api/ai/anti-procrastinate", "response", data);

      if (data.subTasks) {
        setSubstepsBreakout(data.subTasks);
        setCoachQuote(data.motivationQuote || "");
        
        // Update task database to append subtasks
        setTasks(prev => prev.map(t => {
          if (t.id === targetId) {
            return {
              ...t,
              subTasks: data.subTasks.map((st: any) => ({
                title: st.title,
                durationMinutes: st.durationMinutes,
                isCompleted: false
              }))
            };
          }
          return t;
        }));

        triggerHaptic('success', "Big Task Broken Down!");
        setSystemAlertMessage(`💡 Task minimized! Big obstacle broken into 15 minutes of incremental visual loops.`);
      }
    } catch (err: any) {
      console.error(err);
      appendLog("/api/ai/anti-procrastinate", "response", { error: err.message });
    } finally {
      setIsCoaching(false);
    }
  };

  // Simulating checkout purchases / Stripe Webhook simulation
  const simulatePurchase = async (type: 'monthly' | 'addon') => {
    setIsUpgrading(true);
    appendLog(`/api/billing/simulated-${type}-checkout`, "request", { 
      email: "holychristiangadiana2020@gmail.com", 
      time: "2026-06-07 21:55Z", 
      packageId: type === 'monthly' ? "ent_premium_monthly" : "addon_100_credits" 
    });

    setTimeout(() => {
      if (type === 'monthly') {
        setIsPremium(true);
        setDailyCredits(9999);
        appendLog("/api/stripe/webhook", "response", {
          status: "completed",
          customer: "holychristiangadiana2020@gmail.com",
          package: "ent_premium_monthly",
          revenueCatSynced: true
        });
      } else {
        setDailyCredits(prev => prev + 100);
        appendLog("/api/stripe/webhook", "response", {
          status: "completed",
          customer: "holychristiangadiana2020@gmail.com",
          package: "addon_100_credits",
          increment: 100
        });
      }
      setIsUpgrading(false);
      setShowPaywall(false);
      setSystemAlertMessage(`💎 Sim Purchase Success! Account synchronized instantly with simulated RevenueCat Stripe payload!`);
    }, 1500);
  };

  const clearDatabase = () => {
    setTasks([
      {
        id: "task-1",
        title: "Clean complete study room desk",
        date: "2026-06-07",
        time: "10:00",
        durationMinutes: 45,
        energyRequired: "High",
        category: "Life",
        isCompleted: false,
        pushedBackCount: 3,
        notes: "Desk is completely messy with paper piles."
      }
    ]);
    setScheduledTimeline([]);
    setSubstepsBreakout([]);
    setCoachQuote("");
    setSystemAlertMessage("🗑️ Mock database reset to default.");
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Study": return "bg-natural-accent/10 text-natural-accent-dark border-natural-accent/25";
      case "Health": return "bg-emerald-600/10 text-emerald-700 border-emerald-600/20";
      case "Finances": return "bg-natural-warning-bg text-natural-warning border-natural-warning/20";
      case "Work": return "bg-natural-accent-dark/10 text-natural-accent-dark border-natural-accent-dark/20";
      default: return "bg-natural-muted/15 text-natural-text border-natural-muted/25";
    }
  };

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text font-sans grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-x-hidden antialiased selection:bg-natural-accent/30 selection:text-natural-text-dark">
      
      {/* LEFT COLUMN: THE DEVELOPER CONSOLE & MOBILE ROADMAP GUIDE (60% width) */}
      <div className="lg:col-span-7 bg-natural-bg border-r border-natural-border flex flex-col min-h-screen">
        
        {/* Top Header Banner */}
        <div className="bg-natural-panel p-6 border-b border-natural-border">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-natural-accent/15 text-natural-accent-dark border border-natural-accent/25 rounded text-[10px] tracking-wider uppercase font-mono font-semibold">
                  Interactive Sandbox
                </span>
                <span className="px-2 py-0.5 bg-emerald-600/10 text-emerald-700 border border-emerald-600/20 rounded text-[10px] tracking-wider uppercase font-mono font-semibold">
                  Live Server Connected
                </span>
              </div>
              <h1 className="text-3xl font-bold font-serif mt-2 text-natural-text-dark tracking-tight">
                AI Life Manager Builder
              </h1>
              <p className="text-natural-gray text-sm mt-1.5 max-w-xl leading-relaxed">
                A pristine, functional full-stack prototype paired with a step-by-step developer guide. Feel how a custom Gemini AI agent schedules, parses chaotic speech, and nudges procrastinator behavior.
              </p>
            </div>
            
            <div className="hidden sm:block text-right">
              <span className="text-[10px] text-natural-muted uppercase tracking-widest font-mono font-bold block mb-1">System Clock</span>
              <div className="text-xl font-mono text-natural-accent-dark font-bold tabular-nums">
                {currentTime || "21:55:00Z"}
              </div>
            </div>
          </div>
        </div>
                  {/* System alerts Banner notifications */}
        {systemAlertMessage && (
          <div className="bg-natural-warning-bg/90 border-b border-natural-warning/20 px-6 py-3.5 flex items-center justify-between transition-all shadow-sm">
            <div className="flex items-center gap-2 text-sm text-natural-text-dark font-medium">
              <Sparkles className="w-4 h-4 text-natural-warning shrink-0 animate-pulse" />
              <span>{systemAlertMessage}</span>
            </div>
            <button 
              onClick={() => setSystemAlertMessage(null)} 
              className="text-xs text-natural-warning hover:text-natural-accent-dark uppercase font-mono font-bold hover:underline pl-4"
            >
              dismiss
            </button>
          </div>
        )}

        {/* Tab Selection Row for Dev Panel */}
        <div className="flex border-b border-natural-border bg-natural-panel/80 divide-x divide-natural-border">
          <button
            onClick={() => setDevActiveTab('roadmap')}
            className={`flex-1 py-3 px-4 text-sm font-semibold transition-all duration-150 flex items-center justify-center gap-2 ${
              devActiveTab === 'roadmap' 
                ? "bg-natural-panel text-natural-accent-dark border-b-2 border-natural-accent-dark" 
                : "text-natural-gray hover:text-natural-text hover:bg-natural-panel/45"
            }`}
          >
            <Layers className={`w-4 h-4 ${devActiveTab === 'roadmap' ? 'text-natural-accent-dark' : 'text-natural-muted'}`} />
            <span>Mobile App Roadmap</span>
          </button>
          
          <button
            onClick={() => setDevActiveTab('telemetry')}
            className={`flex-1 py-3 px-4 text-sm font-semibold transition-all duration-150 flex items-center justify-center gap-2 ${
              devActiveTab === 'telemetry' 
                ? "bg-natural-panel text-natural-accent-dark border-b-2 border-natural-accent-dark" 
                : "text-natural-gray hover:text-natural-text hover:bg-natural-panel/45"
            }`}
          >
            <div className="relative">
              <Terminal className={`w-4 h-4 ${devActiveTab === 'telemetry' ? 'text-natural-accent' : 'text-natural-muted'}`} />
              {apiLogs.length > 0 && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-natural-warning rounded-full animate-ping" />
              )}
            </div>
            <span className="font-mono">Live API Telemetry ({apiLogs.length})</span>
          </button>

          <button
            onClick={() => setDevActiveTab('monetization')}
            className={`flex-1 py-3 px-4 text-sm font-semibold transition-all duration-150 flex items-center justify-center gap-2 ${
              devActiveTab === 'monetization' 
                ? "bg-natural-panel text-natural-accent-dark border-b-2 border-natural-accent-dark" 
                : "text-natural-gray hover:text-natural-text hover:bg-natural-panel/45"
            }`}
          >
            <CreditCard className={`w-4 h-4 ${devActiveTab === 'monetization' ? 'text-natural-warning' : 'text-natural-muted'}`} />
            <span>RevenueCat Paywall Hub</span>
          </button>

          <button
            onClick={() => setDevActiveTab('haptics')}
            className={`flex-1 py-3 px-4 text-sm font-semibold transition-all duration-150 flex items-center justify-center gap-2 ${
              devActiveTab === 'haptics' 
                ? "bg-natural-panel text-natural-accent-dark border-b-2 border-natural-accent-dark" 
                : "text-natural-gray hover:text-natural-text hover:bg-natural-panel/45"
            }`}
          >
            <Smartphone className={`w-4 h-4 ${devActiveTab === 'haptics' ? 'text-natural-accent-dark' : 'text-natural-muted'}`} />
            <span>Tactile Haptics</span>
          </button>
        </div>

        {/* MAIN DEV PANEL BODY SCROLL */}
        <div className="p-6 overflow-y-auto flex-1 max-h-[calc(100vh-160px)]">
          
          {/* TAB 1: INTERACTIVE WEEKLY ROADMAP */}
          {devActiveTab === 'roadmap' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold font-serif flex items-center gap-2 text-natural-text-dark">
                  <Activity className="w-5 h-5 text-natural-accent" />
                  <span>Beginner's Mobile Launch Roadmap</span>
                </h2>
                <span className="text-xs text-natural-muted font-mono">Weeks 1 - 8</span>
              </div>

              <p className="text-natural-gray text-sm mb-6 leading-relaxed">
                This guided curriculum breaks down exactly how to develop and launch an application like this using standard cross-platform technology. Use the interactive micro-weeks below to explore code blocks and systems.
              </p>

              {/* Weeks Progress Bar Tracker */}
              <div className="grid grid-cols-4 gap-2 mb-6">
                {[
                  { range: "W1", label: "Wireframe & Design", num: 1 },
                  { range: "W2-4", label: "Shell Dev (Flutter)", num: 2 },
                  { range: "W5-6", label: "AI Integration", num: 5 },
                  { range: "W7-8", label: "Paywall Hub", num: 7 }
                ].map((item) => (
                  <button
                    key={item.num}
                    onClick={() => {
                      setRoadmapWeek(item.num);
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      (roadmapWeek === item.num)
                        ? "bg-natural-accent/15 text-natural-accent-dark border-natural-accent shadow-sm"
                        : "bg-natural-panel text-natural-gray border-natural-border hover:bg-natural-bg"
                    }`}
                  >
                    <div className="text-xs font-mono font-bold tracking-widest text-natural-accent-dark">
                      {item.range}
                    </div>
                    <div className="text-xs font-bold truncate mt-1">
                      {item.label}
                    </div>
                  </button>
                ))}
              </div>

              {/* Multi-step Active Guide Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={roadmapWeek}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.15 }}
                  className="bg-natural-panel border border-natural-border rounded-[32px] p-6 relative overflow-hidden shadow-sm"
                >
                  {/* Decorative glowing gradient blur */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />

                  {roadmapWeek === 1 && (
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2 py-0.5 bg-natural-bg border border-natural-border-dark text-natural-text-dark rounded-full text-[10px] font-mono font-bold">Week 1 Target</span>
                        <h3 className="font-bold text-natural-text-dark font-serif text-base">Interactive Wireframe & Mockup Phase</h3>
                      </div>
                      <p className="text-natural-gray text-xs mb-4 leading-relaxed">
                        To construct a beautiful application, prototype your screens on paper or Figma. Restrain your aesthetic: keep it to a single view container containing a day's chronological timeline, basic task metrics, and an immersive text/voice input bar for the AI core.
                      </p>
                      
                      <div className="bg-natural-bg rounded-2xl p-4 border border-natural-border mb-4">
                        <div className="flex items-center justify-between text-[10px] text-natural-gray font-mono mb-2">
                          <span className="font-semibold uppercase tracking-wider">Visual ASCII App Bezel Sketch</span>
                          <span className="text-natural-accent-dark font-bold font-mono">Design Mockup</span>
                        </div>
                        <pre className="text-xs text-natural-accent-dark font-mono overflow-x-auto select-none max-h-48 whitespace-pre leading-relaxed">
                          {CODE_TEMPLATES.wireframe}
                        </pre>
                      </div>

                      <div className="space-y-2 mt-4 text-xs font-mono text-natural-text">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-natural-accent shrink-0 animate-pulse" />
                          <span>Define single-view boundaries for clean focused layout.</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-natural-accent shrink-0 animate-pulse" />
                          <span>Assign visual badges identifying High/Low focus items clearly.</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {roadmapWeek === 2 && (
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2 py-0.5 bg-natural-accent/15 border border-natural-accent/25 text-natural-accent-dark rounded-full text-[10px] font-mono font-bold">Weeks 2 - 4 Target</span>
                        <h3 className="font-bold text-natural-text-dark font-serif text-base">Build the Mobile App Front-end Shell</h3>
                      </div>
                      <p className="text-natural-gray text-xs mb-4 leading-relaxed">
                        Generate your core structural views using React Native, Expo, or Flutter. Ensure standard layout components like ScrollViews and state switches work flawlessly on actual simulators before implementing full API client wrappers.
                      </p>

                      <div className="bg-natural-panel rounded-2xl border border-natural-border mb-4 overflow-hidden shadow-sm">
                        <div className="bg-natural-bg px-4 py-2 border-b border-natural-border flex justify-between items-center text-xs text-natural-gray">
                          <span className="font-mono text-natural-accent-dark font-bold">AppTimelineMock.tsx</span>
                          <span className="bg-natural-panel px-1.5 py-0.5 rounded text-natural-muted font-bold uppercase text-[9px] border border-natural-border">React Native / Expo</span>
                        </div>
                        <pre className="text-[11px] text-natural-text font-mono p-4 max-h-56 overflow-y-auto leading-relaxed overflow-x-auto tab-size-2">
                          {CODE_TEMPLATES.frontendShell}
                        </pre>
                      </div>

                      <div className="p-3.5 bg-natural-accent/10 border border-natural-accent/15 text-xs text-natural-accent-dark rounded-2xl my-2 leading-relaxed">
                        <strong className="font-bold">Pro Tip:</strong> Stick to standard local components (like AsyncStorage) for the user's initial onboarding to build confidence without demanding immediate Firebase connection!
                      </div>
                    </div>
                  )}

                  {roadmapWeek === 5 && (
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2 py-0.5 bg-natural-warning-bg border border-natural-warning/20 text-natural-warning rounded-full text-[10px] font-mono font-bold">Weeks 5 - 6 Target</span>
                        <h3 className="font-bold text-natural-text-dark font-serif text-base">Connect the Server-Side AI Brain</h3>
                      </div>
                      <p className="text-natural-gray text-xs mb-4 leading-relaxed">
                        Deploy a safe full-stack server-side Node.js orchestration endpoint (like express). Implement the robust <span className="text-natural-warning font-mono font-bold">@google/genai</span> SDK on your backend, using high-fidelity JSON output schemas, preserving secret API tokens from the phone client.
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="bg-natural-bg p-4 rounded-[24px] border border-natural-border">
                          <h4 className="text-xs font-bold text-natural-accent-dark uppercase tracking-wider mb-2 flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>System Prompt Outline</span>
                          </h4>
                          <p className="text-[11px] text-natural-gray leading-relaxed font-mono">
                            "You are a structured parser. Extract task information from unorganized thoughts into a valid JSON mapping target date, duration, metabolic focus rating, and specific title."
                          </p>
                        </div>
                        
                        <div className="bg-natural-bg p-4 rounded-[24px] border border-natural-border">
                          <h4 className="text-xs font-bold text-natural-warning uppercase tracking-wider mb-2 flex items-center gap-1">
                            <Code className="w-3.5 h-3.5" />
                            <span>Express API Route Schema</span>
                          </h4>
                          <p className="text-[11px] text-[#A5A599] leading-relaxed font-mono text-natural-gray">
                            We instruct the model using <strong className="text-natural-text-dark">responseSchema</strong> parameter to force the return structure containing exactly the keys our state machinery requires!
                          </p>
                        </div>
                      </div>

                      <div className="bg-natural-panel rounded-[24px] border border-natural-border overflow-hidden shadow-sm">
                        <div className="bg-natural-bg px-4 py-2 border-b border-natural-border flex justify-between items-center text-xs text-natural-gray">
                          <span className="font-mono text-natural-warning font-bold">GeminiBackendPrompt.js</span>
                          <span className="text-[9px] text-natural-muted font-bold uppercase">Prompt Logic</span>
                        </div>
                        <pre className="text-[11px] text-natural-text font-mono p-4 max-h-44 overflow-y-auto overflow-x-auto">
                          {CODE_TEMPLATES.aiBrainPrompt}
                        </pre>
                      </div>
                    </div>
                  )}

                  {roadmapWeek === 7 && (
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2 py-0.5 bg-emerald-600/10 border border-emerald-600/20 text-emerald-700 rounded-full text-[10px] font-mono font-bold">Weeks 7 - 8 Target</span>
                        <h3 className="font-bold text-natural-text-dark font-serif text-base">RevenueCat Monetization Integration</h3>
                      </div>
                      <p className="text-natural-gray text-xs mb-4 leading-relaxed">
                        Do not code in-app purchases manually. Setup a single configuration inside <strong>RevenueCat</strong> connected to Google Play & Apple App Store. Wrap your paywall components in RevenueCat SDK checkout functions.
                      </p>

                      <div className="bg-natural-panel rounded-[24px] border border-natural-border mb-4 overflow-hidden shadow-sm">
                        <div className="bg-natural-bg px-4 py-2 border-b border-natural-border flex justify-between items-center text-xs text-natural-gray">
                          <span className="font-mono text-emerald-700 font-bold">UpgradeScreen.tsx</span>
                          <span className="bg-natural-panel px-1.5 py-0.5 rounded text-natural-muted font-bold uppercase text-[9px] border border-natural-border">RevenueCat SDK wrapper</span>
                        </div>
                        <pre className="text-[11px] text-natural-text font-mono p-4 max-h-52 overflow-y-auto overflow-x-auto font-mono">
                          {CODE_TEMPLATES.billingRevenueCat}
                        </pre>
                      </div>

                      <div className="p-3.5 bg-natural-accent/15 border border-natural-accent/20 text-xs text-natural-accent-dark rounded-2xl leading-relaxed">
                        To experiment with premium state checking right now: Use our active **Paywall Hub** tab to toggle the Free vs Premium level of the smartphone simulator, and inspect how lockouts dynamic display!
                      </div>
                    </div>
                  )}

                </motion.div>
              </AnimatePresence>

              {/* Tips Section for Beginners */}
              <div className="mt-6 border-t border-natural-border pt-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-natural-muted mb-3 font-serif">
                  💡 Vital Architectural Lesson
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-natural-panel p-4 rounded-[24px] border border-natural-border text-xs text-natural-text shadow-sm">
                    <strong className="text-natural-accent-dark block mb-1 font-bold">1. Avoid Client Keys</strong>
                    Always run Gemini prompts behind server-side proxies. Leaving keys in compiled mobile packages invites bad actors to intercept, download, and exhaust your budgets.
                  </div>
                  <div className="bg-natural-panel p-4 rounded-[24px] border border-natural-border text-xs text-natural-text shadow-sm">
                    <strong className="text-natural-accent-dark block mb-1 font-bold">2. Build Interface, Not Models</strong>
                    Leverage foundational giants like Gemini-3.5-flash via API. Focus structural engineering purely on resolving human friction points and providing great app loops.
                  </div>
                </div>
              </div>
            </div>
          )}
                {/* TAB 2: LIVE API TELEMETRY LOGS */}
          {devActiveTab === 'telemetry' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold font-serif flex items-center gap-2 text-natural-text-dark">
                  <Terminal className="w-5 h-5 text-natural-accent" />
                  <span>Server-Side Telemetry Output Simulator</span>
                </h2>
                <button
                  onClick={() => setApiLogs([])}
                  className="text-xs text-natural-gray hover:text-natural-accent-dark font-mono font-bold flex items-center gap-1 underline"
                >
                  Clear Logs
                </button>
              </div>

              <p className="text-natural-gray text-sm mb-4 leading-relaxed">
                Watch the exact inbound and outbound package payloads transmitted over secure HTTP channels when interacting with the smartphone simulator. Clicking buttons on the right triggers direct Gemini model queries!
              </p>

              <div className="space-y-4">
                {apiLogs.length === 0 ? (
                  <div className="border border-natural-border border-dashed rounded-[24px] p-8 text-center text-natural-muted text-sm bg-natural-panel/40">
                    <Terminal className="w-8 h-8 mx-auto text-natural-muted/60 mb-2" />
                    <span>No queries generated. Speak/Text some tasks or click "Optimize My Day" on the phone!</span>
                  </div>
                ) : (
                  apiLogs.map((log, i) => (
                    <div 
                      key={i} 
                      className="bg-natural-panel rounded-2xl border border-natural-border overflow-hidden text-xs text-natural-text font-mono shadow-sm"
                    >
                      <div className="bg-natural-bg px-4 py-2 border-b border-natural-border flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`${
                            log.direction === 'request' ? 'text-natural-accent-dark' : 'text-[#8E9D7E]'
                          } font-bold`}>
                            {log.direction === 'request' ? '▶ OUTBOUND OBJECT3' : '◀ INBOUND SCHEMA'}
                          </span>
                          <span className="text-natural-gray font-semibold">
                            {log.endpoint}
                          </span>
                        </div>
                        <span className="text-natural-muted font-medium">{log.timestamp}</span>
                      </div>

                      <div className="p-4 max-h-56 overflow-y-auto overflow-x-auto bg-natural-panel">
                        {log.payload?.isDemo && (
                          <div className="text-[10px] text-natural-warning bg-natural-warning-bg border border-natural-warning/25 px-2.5 py-1.5 rounded-xl mb-3 font-semibold">
                            ⚠️ [Demo Simulated Response] Set your real GEMINI_API_KEY inside the sidebar secrets block to trigger live structured models!
                          </div>
                        )}
                        <pre className="text-[11px] text-natural-text leading-relaxed font-mono whitespace-pre-wrap select-all">
                          {JSON.stringify(log.payload, null, 2)}
                        </pre>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 3: ACCOUNT & MONETIZATION SIMULATION */}
          {devActiveTab === 'monetization' && (
            <div>
              <h2 className="text-xl font-bold font-serif flex items-center gap-2 text-natural-text-dark mb-4">
                <CreditCard className="w-5 h-5 text-natural-warning" />
                <span>Simulated RevenueCat & Stripe Sandbox</span>
              </h2>

              <p className="text-natural-gray text-sm mb-6 leading-relaxed">
                AI tokens are expensive. Traditional banner ads do not cover generative model compute bills. This dashboard demonstrates the integration layout of a Freemium subscription state machine.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                
                {/* Active Tier Configurator */}
                <div className="bg-natural-panel border border-natural-border p-5 rounded-[24px] shadow-sm">
                  <h3 className="text-xs font-bold text-natural-muted uppercase tracking-wider mb-3">
                    App User Account Status
                  </h3>
                  
                  <div className="flex items-center justify-between py-3 border-b border-natural-border">
                    <span className="text-xs text-natural-gray font-semibold">Subscription Tier</span>
                    <strong className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase font-mono ${
                      isPremium 
                        ? 'bg-natural-accent/20 text-natural-accent-dark border border-natural-accent' 
                        : 'bg-natural-bg border border-natural-border text-natural-gray'
                    }`}>
                      {isPremium ? '👑 PREMIUM PASS' : '🆓 FREE TIER'}
                    </strong>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-natural-border">
                    <span className="text-xs text-natural-gray font-semibold">Daily AI Budget Remaining</span>
                    <span className="font-mono text-sm text-natural-accent-dark font-bold">
                      {isPremium ? 'Unlimited ✨' : `${dailyCredits} / 3 Requests`}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2">
                    <button
                      onClick={() => {
                        setIsPremium(!isPremium);
                        setDailyCredits(3);
                        setSystemAlertMessage(`Tier toggled! Premium access is now ${!isPremium ? "Disabled" : "Active"}.`);
                      }}
                      className="w-full text-xs bg-natural-bg hover:bg-natural-panel border border-natural-border py-2.5 rounded-xl font-bold text-natural-text-dark transition-all cursor-pointer"
                    >
                      Toggle Premium Status Directly
                    </button>
                    {!isPremium && (
                      <button
                        onClick={() => {
                          setDailyCredits(3);
                          setSystemAlertMessage("Replenished 3 free daily limit tokens.");
                        }}
                        className="w-full text-xs text-natural-accent-dark hover:text-natural-accent text-center font-mono font-bold py-1.5 block hover:underline"
                      >
                        Reset Daily Free Balance
                      </button>
                    )}
                  </div>
                </div>

                {/* Simulated RevenueCat Store widget */}
                <div className="bg-natural-panel border border-natural-border p-5 rounded-[24px] shadow-sm">
                  <h3 className="text-xs font-bold text-natural-muted uppercase tracking-wider mb-3">
                    Stripe / Store Purchasing Mockup
                  </h3>

                  <div className="space-y-3">
                    <div className="p-3.5 bg-natural-accent/10 border border-natural-accent/15 rounded-2xl flex items-center justify-between shadow-sm">
                      <div>
                        <div className="text-xs font-bold text-natural-accent-dark font-serif">Monthly Full Premium</div>
                        <div className="text-[10px] text-natural-gray">Includes limitless metabolic schedules</div>
                      </div>
                      <button
                        disabled={isUpgrading}
                        onClick={() => simulatePurchase('monthly')}
                        className="text-xs bg-natural-accent hover:bg-natural-accent-dark text-natural-text-dark hover:text-natural-panel font-bold px-3.5 py-2 rounded-xl transition-transform active:scale-95 disabled:neutral-700 cursor-pointer"
                      >
                        {isUpgrading ? "Upgrading..." : "$4.99/mo"}
                      </button>
                    </div>

                    <div className="p-3.5 bg-natural-bg border border-natural-border rounded-2xl flex items-center justify-between shadow-sm">
                      <div>
                        <div className="text-xs font-bold text-natural-text-dark font-serif">100 Credit Token Refill</div>
                        <div className="text-[10px] text-natural-gray">Pay-as-you-go top up pack</div>
                      </div>
                      <button
                        disabled={isUpgrading}
                        onClick={() => simulatePurchase('addon')}
                        className="text-xs bg-natural-panel hover:bg-natural-bg border border-natural-border text-natural-text font-bold px-3.5 py-2 rounded-xl transition-transform active:scale-95 disabled:neutral-700 cursor-pointer"
                      >
                        {isUpgrading ? "Loading..." : "$1.99"}
                      </button>
                    </div>
                  </div>
                </div>

              </div>

              {/* In App Flow Explanation */}
              <div className="bg-natural-panel border border-natural-border p-5 rounded-[24px] shadow-sm">
                <h4 className="text-xs font-bold uppercase text-natural-muted tracking-wider mb-3 font-serif">
                  Why Freemium + Metered Subscription Wins for AI Apps:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-natural-text leading-relaxed">
                  <div className="p-3 bg-natural-bg rounded-xl border border-natural-border">
                    <strong className="text-natural-accent-dark block mb-1 font-bold font-serif">Provides Tryouts</strong>
                    Gratifying three free daily attempts convinces skeptical users of your scheduler’s value instantly.
                  </div>
                  <div className="p-3 bg-natural-bg rounded-xl border border-natural-border">
                    <strong className="text-natural-accent-dark block mb-1 font-bold font-serif">Protects Margins</strong>
                    Free limit caps protect you from massive API token cost runs driven by heavy power-users.
                  </div>
                  <div className="p-3 bg-natural-bg rounded-xl border border-natural-border">
                    <strong className="text-natural-accent-dark block mb-1 font-bold font-serif">Conversion Optionality</strong>
                    Casual users buy lightweight packs; heavy planners grab monthly subscriptions for recurring cashflow.
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: TACTILE HAPTICS SIMULATION SANDBOX */}
          {devActiveTab === 'haptics' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold font-serif flex items-center gap-2 text-natural-text-dark">
                  <Smartphone className="w-5 h-5 text-natural-accent" />
                  <span>Interactive Tactile Haptic Engine</span>
                </h2>
                <span className="text-[10px] bg-natural-accent/15 text-natural-accent-dark border border-natural-accent/25 px-2.5 py-1 rounded-full font-bold uppercase font-mono">
                  ACTUATOR ONLINE
                </span>
              </div>

              <p className="text-natural-gray text-sm leading-relaxed">
                Haptic feedback creates immediate physiological validation for cognitive actions (like crossing out overwhelming tasks). Since standard desktop computers lack built-in vibration motors, we simulate physical mobile force feedback through dual-method actuators.
              </p>

              {/* Quick Actuator Test Suite */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Manual Actuator Controls */}
                <div className="bg-natural-panel border border-natural-border p-5 rounded-[24px] shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-natural-muted uppercase tracking-wider mb-3">
                      Haptic Simulator Test Suite
                    </h3>
                    <p className="text-natural-gray text-xs mb-4 leading-relaxed">
                      Tap any gesture level below to test real mobile vibration and quiet taptic speaker hums:
                    </p>

                    <div className="space-y-2.5">
                      <button
                        onClick={() => triggerHaptic('light', 'Manual Light Tap Test')}
                        className="w-full text-left p-3 rounded-xl border border-[#D5D5CF] bg-natural-bg hover:bg-[#F5F5F0] transition-all flex items-center justify-between group cursor-pointer"
                      >
                        <div>
                          <div className="text-xs font-bold text-natural-text-dark font-serif group-hover:text-natural-accent-dark">Light Click (15ms)</div>
                          <div className="text-[10px] text-natural-gray">Simulates subtask checkbox ticks</div>
                        </div>
                        <span className="text-[9px] bg-natural-accent/10 border border-natural-accent/15 text-natural-accent-dark px-2 py-0.5 rounded-full font-mono font-bold uppercase animate-pulse">
                          LIGHT
                        </span>
                      </button>

                      <button
                        onClick={() => triggerHaptic('medium', 'Manual Medium Thud Test')}
                        className="w-full text-left p-3 rounded-xl border border-[#D5D5CF] bg-natural-bg hover:bg-[#F5F5F0] transition-all flex items-center justify-between group cursor-pointer"
                      >
                        <div>
                          <div className="text-xs font-bold text-natural-text-dark font-serif group-hover:text-natural-accent-dark">Medium Thud (35ms)</div>
                          <div className="text-[10px] text-natural-gray">Simulates task restoration/active toggle</div>
                        </div>
                        <span className="text-[9px] bg-natural-warning-bg border border-natural-warning/20 text-natural-warning-dark px-2 py-0.5 rounded-full font-mono font-bold uppercase">
                          MEDIUM
                        </span>
                      </button>

                      <button
                        onClick={() => triggerHaptic('success', 'Manual Success Pulse Test')}
                        className="w-full text-left p-3 rounded-xl border border-[#D5D5CF] bg-natural-bg hover:bg-[#F5F5F0] transition-all flex items-center justify-between group cursor-pointer"
                      >
                        <div>
                          <div className="text-xs font-bold text-natural-text-dark font-serif group-hover:text-natural-accent-dark">Success Ping (Double 30ms)</div>
                          <div className="text-[10px] text-natural-gray">Simulates AI Coach breaking down task</div>
                        </div>
                        <span className="text-[9px] bg-emerald-600/10 border border-emerald-600/20 text-emerald-700 px-2 py-0.5 rounded-full font-mono font-bold uppercase">
                          SUCCESS
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Audio Feedback Config */}
                  <div className="mt-5 pt-4 border-t border-natural-border flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-natural-text-dark font-serif">Acoustic Audio Emulation</div>
                      <div className="text-[10px] text-natural-gray font-serif">Generates actuator hums on desktop</div>
                    </div>
                    <button
                      onClick={() => {
                        setHapticSoundEnabled(!hapticSoundEnabled);
                        setSystemAlertMessage(hapticSoundEnabled ? "🎧 Speaker clicks muted." : "🎧 Acoustic physical feedback enabled.");
                      }}
                      className={`text-[10px] px-3 py-1.5 rounded-xl font-bold uppercase border cursor-pointer transition-all ${
                        hapticSoundEnabled 
                          ? 'bg-natural-accent text-natural-text-dark border-natural-accent-dark' 
                          : 'bg-natural-bg text-natural-gray border-natural-border'
                      }`}
                    >
                      {hapticSoundEnabled ? "🔊 ON" : "🔇 MUTED"}
                    </button>
                  </div>
                </div>

                {/* Haptic Event Logs */}
                <div className="bg-natural-panel border border-natural-border p-5 rounded-[24px] shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-natural-muted uppercase tracking-wider mb-2">
                      Live Actuator Telemetry Log
                    </h3>
                    <p className="text-natural-gray text-[11px] leading-relaxed mb-4">
                      Every gesture on the mobile device fires an event down to the physical haptic actuator. Read the logs in real-time below:
                    </p>

                    <div className="space-y-1.5 max-h-[170px] overflow-y-auto pr-1">
                      {hapticLog.length === 0 ? (
                        <div className="text-center py-10 border border-dashed border-natural-border rounded-xl text-natural-gray text-xs">
                          No vibration logs found yet. Try ticking checkboxes in the smartphone simulator!
                        </div>
                      ) : (
                        hapticLog.map((log, idx) => (
                          <div key={idx} className="flex items-center justify-between text-[10px] p-2 bg-natural-bg border border-natural-border/40 rounded-lg font-mono">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span className="text-natural-muted font-bold shrink-0">{log.time}</span>
                              <span className="text-natural-text-dark font-medium truncate">{log.description}</span>
                            </div>
                            <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded uppercase shrink-0 ${
                              log.type === 'light' ? 'bg-natural-accent/15 text-natural-accent-dark border border-natural-accent/20' :
                              log.type === 'medium' ? 'bg-natural-warning-bg text-natural-warning border border-natural-warning/15' :
                              'bg-emerald-600/10 text-emerald-700 border border-emerald-600/15'
                            }`}>
                              {log.type}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="mt-4 text-[9px] text-natural-muted font-mono leading-relaxed bg-natural-bg p-2 rounded-xl border border-natural-border/60">
                    💡 <strong>Pro Tip:</strong> Open this application on a physical smartphone (Chrome/Safari) to feel the true electro-magnetic actuator vibration!
                  </div>
                </div>

              </div>

              {/* Developer Actuator Educational Breakdown */}
              <div className="bg-natural-panel border border-natural-border p-5 rounded-[24px] shadow-sm">
                <h4 className="text-xs font-bold uppercase text-natural-muted tracking-wider mb-3 font-serif">
                  Actuator Engineering: Dual-Method Vibration Emulation
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-natural-text leading-relaxed">
                  <div className="p-3.5 bg-natural-bg rounded-xl border border-natural-border">
                    <strong className="text-natural-accent-dark block mb-1 font-bold font-serif">1. Electrostatic Actuator Hums (Audio)</strong>
                    Standard computer mouse cursors cannot vibrate. To overcome this, the code compiles microsecond sine-wave oscillations at 110Hz inside the Web Audio API context. This physical acoustic wave produces quick transient speaker pressure that feels haptic through standard headsets.
                  </div>
                  <div className="p-3.5 bg-natural-[#F5F5F0] rounded-xl border border-natural-border">
                    <strong className="text-natural-accent-dark block mb-1 font-bold font-serif">2. Hardware Actuation (Vibration)</strong>
                    On modern Android/Chrome platforms, we trigger the true device vibration system via <code>navigator.vibrate([ms])</code>. The subtask utilizes a light 15ms pulse, while full task compliance invokes a premium dual-pulse success beat (30ms click, 40ms silence, 30ms click).
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Console Footing Controllers */}
        <div className="p-4 bg-natural-panel border-t border-natural-border text-xs text-natural-gray flex items-center justify-between mt-auto">
          <span className="font-semibold">AI Life Manager Sandbox Guide for Beginners</span>
          <button 
            onClick={clearDatabase}
            className="text-natural-gray hover:text-red-600 hover:underline font-mono font-bold cursor-pointer"
          >
            Reset App Task Database
          </button>
        </div>

      </div>

      {/* RIGHT COLUMN: SMARTPHONE HIGH FIDELITY SIMULATOR (50% width) */}
      <div className="lg:col-span-5 bg-natural-bg p-6 flex items-center justify-center min-h-screen border-l border-natural-border">
        
        {/* PHYSICAL SMARTPHONE COMPONENT */}
        <div className={`w-full max-w-[390px] aspect-[9/19.5] bg-[#1C1C13] rounded-[52px] p-3.5 shadow-[0_25px_60px_-15px_rgba(28,28,19,0.35)] relative border-4 border-[#2E2E20] ring-12 ring-[#1C1C13] ring-offset-2 flex flex-col justify-between overflow-hidden transition-all duration-75 ${
          hapticIntensity === 'light' ? 'translate-y-[1px] rotate-[0.2deg] scale-[0.998]' :
          hapticIntensity === 'medium' ? 'translate-y-[2.5px] -rotate-[0.4deg] scale-[0.995]' :
          hapticIntensity === 'success' ? '-translate-y-[1.5px] rotate-[0.6deg] scale-[1.002]' : ''
        }`}>
          
          {/* Smartphone Camera Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-7 w-32 bg-black rounded-b-2xl z-30 flex items-center justify-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800" />
            <span className="w-12 h-1 bg-slate-900 rounded-full" />
            <span className="w-2 h-2 rounded-full bg-slate-900 border border-slate-800" />
          </div>

          {/* MAIN PHONE INTERACTIVE CONTENT CONTAINER */}
          <div className="flex-1 bg-natural-panel rounded-[38px] overflow-hidden flex flex-col justify-between relative mt-1 select-none text-natural-text-dark">
            
            {/* Visual Haptic Simulation Overlay Popup */}
            <AnimatePresence>
              {hapticIndicatorMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute top-14 left-1/2 -translate-x-1/2 z-50 bg-[#1D2012]/95 backdrop-blur-md border border-natural-accent/30 text-natural-accent-dark py-2 px-4 rounded-full text-[10px] font-mono font-extrabold shadow-lg flex items-center gap-2 pointer-events-none whitespace-nowrap"
                >
                  <span className="animate-ping inline-block w-1.5 h-1.5 bg-natural-accent rounded-full shrink-0" />
                  <span>{hapticIndicatorMsg}</span>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Top Phone Header Navigation (Cell, Battery, Clock) */}
            <div className="py-2.5 px-6 flex items-center justify-between text-xs text-natural-muted z-10 select-none border-b border-natural-border bg-natural-panel font-mono tracking-tight font-semibold">
              <span>{currentTime ? currentTime.split(":")[0] + ":" + currentTime.split(":")[1] : "21:55"}</span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-natural-accent/15 text-natural-accent-dark border border-natural-accent/20 px-1 rounded-md text-[9px] uppercase font-bold">5G LTE</span>
                <span className="text-natural-gray text-[11px]">🔋 85%</span>
              </div>
            </div>

            {/* Simulated Live Free Meter Row */}
            <div className="bg-[#F5F5F0] px-4 py-1.5 flex items-center justify-between text-xs border-b border-natural-border font-semibold">
              <div className="flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${isPremium ? 'bg-natural-accent-dark' : 'bg-[#8E9D7E]'}`} />
                <span className="text-[10px] text-natural-muted">Sim Tier:</span>
                <span className="text-[10px] font-mono font-bold text-natural-text-dark uppercase">
                  {isPremium ? "👑 Premium Unlimited" : "🆓 Free Tier"}
                </span>
              </div>

              {!isPremium && (
                <div className="text-[10px] text-natural-accent-dark flex items-center gap-1 font-bold">
                  <span>Balance:</span>
                  <span className="underline">{dailyCredits} Actions left</span>
                </div>
              )}
            </div>

            {/* SCREEN VIEWPORT BODY */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col justify-between relative bg-natural-panel">
              <AnimatePresence mode="wait">
                
                {/* Simulated Paywall Screen Blockage Overlay inside Smartphone */}
                {showPaywall && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    className="absolute inset-0 bg-natural-panel/95 z-40 p-6 flex flex-col justify-between"
                  >
                    <div className="text-center mt-6">
                      <div className="w-14 h-14 bg-natural-accent/15 border border-natural-accent/25 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                        <Sparkles className="w-7 h-7 text-natural-accent-dark" />
                      </div>
                      
                      <h3 className="text-lg font-bold font-serif text-natural-text-dark">
                        Your AI Potential is Capped
                      </h3>
                      
                      <p className="text-xs text-natural-gray mt-2 max-w-xs leading-relaxed mx-auto">
                        You hit your simulated Freemium limit! (3 Actions per day). Experience how metered paywall lockouts trigger in production.
                      </p>
                    </div>

                    {/* Simple RevenueCat Visual pricing card */}
                    <div className="space-y-3 bg-natural-bg p-4 rounded-3xl border border-natural-border my-4 text-left shadow-sm">
                      <div className="flex items-center justify-between">
                        <div>
                          <strong className="text-xs block text-natural-text-dark font-bold font-serif">1-Month Unlimited Premium</strong>
                          <span className="text-[10px] text-natural-gray">Uncapped scheduling, advice & nudges</span>
                        </div>
                        <span className="text-xs text-natural-accent-dark font-bold font-mono">$4.99/mo</span>
                      </div>
                      <div className="text-[10px] text-natural-accent-dark/80 font-bold italic font-mono">
                        🔒 Full RevenueCat Store simulation active.
                      </div>
                    </div>

                    <div className="space-y-2 mt-auto">
                      <button
                        onClick={() => simulatePurchase('monthly')}
                        className="w-full bg-natural-accent hover:bg-natural-accent-dark text-natural-text-dark hover:text-white font-bold py-2.5 rounded-xl text-xs active:scale-95 transition-transform font-serif cursor-pointer"
                      >
                        💳 Purchase Premium ($4.99)
                      </button>

                      <button
                        onClick={() => simulatePurchase('addon')}
                        className="w-full bg-natural-panel hover:bg-natural-bg text-natural-text border border-natural-border font-bold py-2 text-xs rounded-xl active:scale-95 transition-transform cursor-pointer"
                      >
                        ⚡ Refill +100 Credits ($1.99)
                      </button>

                      <button
                        onClick={() => setShowPaywall(false)}
                        className="w-full text-[10px] text-natural-muted hover:text-natural-accent-dark text-center uppercase font-mono py-1 block mt-2 font-bold cursor-pointer"
                      >
                        Cancel View
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* MOBILE VIEW A: SMART TIMELINE & ENERGY SCHEDULER */}
                {mobileActiveTab === 'calendar' && (
                  <motion.div
                    key="tab-calendar"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col justify-between"
                  >
                    
                    {/* Schedule Header info */}
                    <div>
                      <div className="flex items-center justify-between mb-3 text-natural-text-dark">
                        <div>
                          <span className="text-[10px] font-mono text-natural-muted uppercase tracking-widest font-bold">TIMELINE</span>
                          <h3 className="text-base font-bold font-serif text-natural-text-dark">Focus Scheduling</h3>
                        </div>
                        
                        {/* Dynamic Tasks Counts */}
                        <div className="text-right">
                          <span className="text-[10px] bg-natural-accent/15 text-natural-accent-dark border border-natural-accent/20 px-2 py-0.5 rounded-full font-mono font-bold">
                            {tasks.length} tasks
                          </span>
                        </div>
                      </div>

                      {/* Bio Energy levels Toggle bar */}
                      <div className="bg-[#F5F5F0] border border-natural-border rounded-2xl p-3 mb-4 shadow-inner">
                        <label className="text-[10px] font-mono text-natural-gray block mb-1 font-bold">
                          ⚡ Subjective Energy State: <span className="text-natural-accent-dark font-bold">{currentEnergyLevel}</span>
                        </label>
                        
                        <div className="grid grid-cols-3 gap-1 grid-rows-1 mb-2">
                          {(["Low", "Medium", "High"] as EnergyLevelType[]).map((level) => (
                            <button
                              key={level}
                              onClick={() => {
                                setCurrentEnergyLevel(level);
                                setSystemAlertMessage(`Biometric state adjusted to ${level}!`);
                              }}
                              className={`text-[10px] font-bold py-1 rounded-xl transition-all cursor-pointer ${
                                currentEnergyLevel === level
                                  ? "bg-natural-accent/20 text-natural-accent-dark border border-natural-accent/25"
                                  : "text-natural-gray hover:bg-natural-panel hover:text-natural-text border border-transparent font-semibold"
                              }`}
                            >
                              {level === "Low" ? "😴 Low" : level === "Medium" ? "🔋 Med" : "🔥 High"}
                            </button>
                          ))}
                        </div>

                        <button
                          onClick={handleOptimizeEnergy}
                          className="w-full bg-natural-accent hover:bg-natural-accent-dark text-natural-text-dark hover:text-white text-[10px] font-bold py-1.5 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-1 uppercase tracking-wider cursor-pointer shadow-sm"
                        >
                          <Brain className="w-3 h-3" />
                          <span>Optimize Biological Day</span>
                        </button>
                      </div>

                      {/* Display Scheduled Energy optimized slots if generated */}
                      {scheduledTimeline.length > 0 && (
                        <div className="mb-4">
                          <div className="text-[10px] font-mono text-natural-muted uppercase tracking-wide mb-1.5 font-bold">
                            AI Allocated Timeline:
                          </div>
                          
                          <div className="space-y-1 bg-natural-bg p-2 border border-natural-border rounded-2xl max-h-48 overflow-y-auto">
                            {scheduledTimeline.map((slot, idx) => (
                              <div 
                                key={idx} 
                                className="flex items-center gap-2 justify-between border-b border-natural-border/60 py-1 text-[11px] last:border-none"
                              >
                                <span className="font-mono text-natural-gray text-[10px] font-semibold">{slot.timeSlot}</span>
                                <div className="flex-1 truncate pl-1">
                                  {slot.taskId ? (
                                    <span className="text-natural-accent-dark font-bold">
                                      {tasks.find(t => t.id === slot.taskId)?.title || slot.suggestedActivity}
                                    </span>
                                  ) : (
                                    <span className="text-natural-muted italic">Free Rest Cycle</span>
                                  )}
                                </div>
                                <span className={`text-[9px] px-1 rounded uppercase font-bold tracking-wider shrink-0 ${
                                  slot.energyMatch === 'Optimal' 
                                    ? 'bg-natural-accent/25 text-natural-accent-dark' 
                                    : slot.energyMatch === 'Rest' 
                                    ? 'bg-natural-border text-natural-gray' 
                                    : 'bg-natural-warning-bg text-natural-warning border border-natural-warning/20'
                                }`}>
                                  {slot.energyMatch}
                                </span>
                              </div>
                            ))}
                          </div>
                          <p className="text-[9px] text-natural-gray leading-relaxed mt-1.5 italic font-medium font-serif">
                            💡 {timelineSummary}
                          </p>
                        </div>
                      )}

                      {/* Mobile Task Database Scroll */}
                      <span className="text-[10px] font-mono text-natural-muted uppercase tracking-wide block mb-1 font-bold">
                        Task Queue:
                      </span>
                      
                      <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                        {tasks.map((task) => (
                          <div
                            key={task.id}
                            className="bg-natural-panel border border-natural-border rounded-xl p-2.5 relative hover:border-natural-accent/40 transition-all flex justify-between gap-2 overflow-hidden shadow-sm"
                          >
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                                <span className={`text-[8px] px-1.5 py-0.2 border rounded-md uppercase font-mono font-bold ${getCategoryColor(task.category)}`}>
                                  {task.category}
                                </span>
                                {task.pushedBackCount > 0 && (
                                  <span className="text-[8px] bg-natural-warning-bg text-natural-warning border border-natural-warning/25 px-1 rounded-full font-mono font-bold flex items-center gap-0.5 animate-pulse">
                                    <AlertCircle className="w-2 h-2" />
                                    <span>Pushed {task.pushedBackCount}x</span>
                                  </span>
                                )}
                              </div>
                              <h4 className={`text-xs font-bold leading-tight ${task.isCompleted ? 'line-through text-natural-muted' : 'text-natural-text-dark'}`}>
                                {task.title}
                              </h4>
                              {task.time && (
                                <span className="text-[9px] text-natural-gray font-mono mt-0.5 block flex items-center gap-1">
                                  ⏱️ {task.time} ({task.durationMinutes} mins) | Int: {task.energyRequired}
                                </span>
                              )}
                              {task.notes && (
                                <p className="text-[9px] text-natural-muted line-clamp-1 italic mt-0.5 font-serif">
                                  {task.notes}
                                </p>
                              )}
                              
                              {/* Render coach subtricks if active */}
                              {task.subTasks && task.subTasks.length > 0 && (
                                <div className="mt-2 pl-2 border-l border-natural-accent/30 space-y-1">
                                  {task.subTasks.map((st, i) => (
                                    <div key={i} className="flex items-center gap-1.5 text-[9px] text-natural-gray font-serif">
                                      <input 
                                        type="checkbox" 
                                        checked={st.isCompleted} 
                                        onChange={() => {
                                          const nextState = !st.isCompleted;
                                          triggerHaptic('light', nextState ? "Subtask Checked" : "Subtask Unchecked");
                                          setTasks(prev => prev.map(t => {
                                            if (t.id === task.id && t.subTasks) {
                                              const updated = [...t.subTasks];
                                              updated[i].isCompleted = nextState;
                                              return { ...t, subTasks: updated };
                                            }
                                            return t;
                                          }));
                                        }}
                                        className="h-2.5 w-2.5 rounded text-natural-accent bg-natural-panel border-natural-border" 
                                      />
                                      <span className={st.isCompleted ? 'line-through opacity-50' : ''}>
                                        {st.title} ({st.durationMinutes}m)
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Task item right modifiers */}
                            <div className="flex flex-col gap-1 items-end shrink-0 justify-between font-bold">
                              <button
                                onClick={() => {
                                  const nextState = !task.isCompleted;
                                  triggerHaptic(nextState ? 'success' : 'medium', nextState ? "Task Checked" : "Task Unchecked");
                                  setTasks(prev => prev.map(t => t.id === task.id ? { ...t, isCompleted: nextState } : t));
                                  setSystemAlertMessage(nextState ? "Task marked as complete! Well done." : "Task set to active");
                                }}
                                className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all cursor-pointer ${
                                  task.isCompleted 
                                    ? "bg-natural-accent border-natural-accent-dark text-natural-text-dark" 
                                    : "border-natural-border hover:border-natural-muted bg-natural-bg"
                                }`}
                              >
                                {task.isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-natural-text-dark" />}
                              </button>

                              <button
                                onClick={() => {
                                  setTasks(prev => prev.filter(t => t.id !== task.id));
                                  setSystemAlertMessage("Task removed from active sandbox queue.");
                                }}
                                className="text-natural-muted hover:text-red-600 p-0.5 cursor-pointer transition-colors"
                                title="Delete task"
                              >
                                <Trash className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </motion.div>
                )}

                {/* MOBILE VIEW B: QUICK FRICTIONLESS CAPTURE (VOICE-TO-TASK) */}
                {mobileActiveTab === 'capture' && (
                  <motion.div
                    key="tab-capture"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="mb-4">
                        <span className="text-[10px] font-mono text-natural-muted uppercase tracking-widest font-bold">ON-THE-GO CAPTURE</span>
                        <h3 className="text-base font-bold font-serif text-natural-text-dark">Conversational Voice Parser</h3>
                        <p className="text-[11px] text-natural-gray mt-1 leading-relaxed">
                          We parse unstructured speech transcriptions or messy notes, transforming them into clean categorized items automatically!
                        </p>
                      </div>

                      {/* Microphone Pulsing simulation box */}
                      <div className="bg-[#F5F5F0] border border-natural-border rounded-[24px] p-4 text-center mb-4 relative overflow-hidden shadow-sm">
                        
                        <div className="w-10 h-10 bg-natural-accent/15 border border-natural-accent/25 rounded-full flex items-center justify-center mx-auto mb-2 voice-pulse relative">
                          <div className="absolute inset-0 bg-natural-accent/20 rounded-full animate-ping pointer-events-none" />
                          <Volume2 className="w-5 h-5 text-natural-accent-dark" />
                        </div>
                        
                        <span className="text-[10px] font-mono text-natural-gray block font-semibold">
                          [Microphone Capture Simulator Ready]
                        </span>
                      </div>

                      {/* Quick Conversational Prompt presets */}
                      <div className="mb-4">
                        <span className="text-[10px] font-mono text-natural-muted uppercase tracking-wide block mb-1.5 font-bold">
                          Tap a chaotic human block below:
                        </span>
                        
                        <div className="space-y-1.5 max-h-40 overflow-y-auto">
                          {PRESET_CONVERSATIONS.map((preset, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                setCaptureInput(preset);
                                setSystemAlertMessage("Messy preset selected. Tap 'Process text' below to send to Gemini!");
                              }}
                              className="w-full text-left bg-natural-panel hover:bg-natural-bg border border-natural-border p-2.5 rounded-xl text-[10px] text-natural-accent-dark font-medium leading-normal transition-all cursor-pointer shadow-sm"
                            >
                              " {preset} "
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Manual Capture writing box */}
                      <div className="relative">
                        <textarea
                          rows={3}
                          value={captureInput}
                          onChange={(e) => setCaptureInput(e.target.value)}
                          placeholder="Type or select a disorganized schedule thought..."
                          className="w-full bg-[#F5F5F0] border border-natural-border rounded-xl p-3 text-[11px] text-natural-text-dark placeholder-natural-muted focus:outline-none focus:ring-1 focus:ring-natural-border focus:border-natural-accent uppercase-none leading-relaxed"
                        />
                      </div>
                    </div>

                    {/* Action trigger button */}
                    <div className="mt-4">
                      <button
                        onClick={() => handleParseCapture()}
                        disabled={isCapturing || !captureInput.trim()}
                        className="w-full bg-natural-accent hover:bg-natural-accent-dark text-natural-text-dark hover:text-white text-[11px] font-bold py-2.5 rounded-xl transition-all active:scale-95 disabled:opacity-40 disabled:scale-100 flex items-center justify-center gap-1.5 uppercase tracking-wider h-10 cursor-pointer shadow-md font-serif"
                      >
                        {isCapturing ? (
                          <>
                            <RefreshCw className="w-4.5 h-4.5 text-natural-text-dark animate-spin" />
                            <span>Gemini Parsing Thoughts...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5 text-natural-text-dark" />
                            <span>Feed to Gemini Brain</span>
                          </>
                        )}
                      </button>
                    </div>

                  </motion.div>
                )}

                {/* MOBILE VIEW C: COCHING NUDGES FOR PROCRASTINATION */}
                {mobileActiveTab === 'nudges' && (
                  <motion.div
                    key="tab-nudges"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="mb-4">
                        <span className="text-[10px] font-mono text-natural-muted uppercase tracking-widest font-bold">COACH ASSISTANT</span>
                        <h3 className="text-base font-bold font-serif text-natural-text-dark">Overwhelmed Nudge Intercept</h3>
                        <p className="text-[11px] text-natural-gray mt-1 leading-relaxed">
                          When task deadlines push repeatedly, executive dysfunction stalls action. Tap our Nudge Coach below to dismantle huge obstacles into 5-minute micro-steps!
                        </p>
                      </div>

                      {/* Select target procrastion tasks */}
                      <span className="text-[10px] font-mono text-natural-muted uppercase tracking-wide block mb-1 font-bold">
                        Select Overwhelming Task to De-stress:
                      </span>

                      <div className="space-y-1.5 mb-4 max-h-[140px] overflow-y-auto">
                        {tasks.filter(t => !t.isCompleted).map((t) => (
                          <button
                            key={t.id}
                            onClick={() => {
                              setCoachActiveTaskId(t.id);
                              setSubstepsBreakout([]);
                              setCoachQuote("");
                            }}
                            className={`w-full text-left p-2.5 rounded-xl border text-[11px] transition-all flex items-center justify-between gap-2.5 cursor-pointer shadow-sm ${
                              coachActiveTaskId === t.id
                                ? "bg-natural-warning-bg text-natural-warning border-natural-warning/30 font-bold"
                                : "bg-natural-panel text-natural-gray border-natural-border hover:bg-natural-bg hover:text-natural-text-dark font-medium"
                            }`}
                          >
                            <span className="truncate font-semibold">{t.title}</span>
                            <span className={`text-[9px] px-1.5 py-0.5 rounded-full shrink-0 font-mono font-bold border ${
                              coachActiveTaskId === t.id 
                                ? 'bg-natural-warning/20 border-natural-warning/30 text-natural-warning-dark'
                                : 'bg-natural-warning-bg border-natural-warning/15 text-natural-warning'
                            }`}>
                              Pushed {t.pushedBackCount || 3}x
                            </span>
                          </button>
                        ))}
                      </div>

                      {/* coaching block outcomes */}
                      {substepsBreakout.length > 0 ? (
                        <div className="bg-[#F5F5F0] border border-natural-border p-3.5 rounded-[24px] mb-4 relative overflow-hidden shadow-inner">
                          <div className="text-[9px] font-mono text-natural-muted mb-2 uppercase font-bold">
                            🔬 Three 5-min Mini Micro Steps:
                          </div>
                          
                          <div className="space-y-2 mb-3">
                            {substepsBreakout.map((st, idx) => (
                              <div key={idx} className="flex gap-2 text-[10px] text-natural-text-dark items-start font-medium animate-fade-in">
                                <span className="w-4 h-4 bg-natural-accent/20 text-natural-accent-dark border border-natural-accent/25 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 mt-0.5 font-mono">
                                  {idx + 1}
                                </span>
                                <span className="leading-normal">{st.title}</span>
                              </div>
                            ))}
                          </div>

                          <div className="border-t border-natural-border pt-2.5 text-[10px] text-natural-accent-dark italic leading-relaxed font-serif font-medium">
                            {coachQuote}
                          </div>
                        </div>
                      ) : (
                        <div className="border border-natural-border border-dashed text-center p-6 rounded-2xl bg-[#F5F5F0]/65 text-xs text-natural-gray font-medium">
                          <Flame className="w-5 h-5 text-natural-muted mx-auto mb-1 animate-pulse" />
                          <span>Choose a task above and trigger the coach!</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4">
                      <button
                        onClick={() => coachActiveTaskId && handleCoachingNudge(coachActiveTaskId)}
                        disabled={isCoaching || !coachActiveTaskId}
                        className="w-full bg-natural-accent hover:bg-natural-accent-dark text-natural-text-dark hover:text-white text-[11px] font-bold py-2.5 rounded-xl transition-all active:scale-95 disabled:opacity-40 flex items-center justify-center gap-2 uppercase tracking-wider cursor-pointer shadow-md font-serif"
                      >
                        {isCoaching ? (
                          <>
                            <RefreshCw className="w-4 h-4 text-natural-text-dark animate-spin" />
                            <span>AI Coach Planning Steps...</span>
                          </>
                        ) : (
                          <>
                            <Flame className="w-4 h-4 text-natural-text-dark" />
                            <span>⚡ AI Break Free Nudge Coach</span>
                          </>
                        )}
                      </button>
                    </div>

                  </motion.div>
                )}

              </AnimatePresence>
            </div>

            {/* Bottom Smartphone Navigation Menu Tab Buttons */}
            <div className="py-3 px-2 border-t border-natural-border bg-natural-panel flex items-center justify-around text-[10px] z-10 selection:bg-transparent">
              <button
                onClick={() => setMobileActiveTab('calendar')}
                className={`flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                  mobileActiveTab === 'calendar' ? 'text-natural-accent-dark font-bold' : 'text-natural-muted hover:text-natural-text-dark'
                }`}
              >
                <Calendar className="w-4.5 h-4.5" />
                <span className="font-bold text-[9px]">Timeline</span>
              </button>

              <button
                onClick={() => setMobileActiveTab('capture')}
                className={`flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                  mobileActiveTab === 'capture' ? 'text-natural-accent-dark font-bold' : 'text-natural-muted hover:text-natural-text-dark'
                }`}
              >
                <Smartphone className="w-4.5 h-4.5" />
                <span className="font-bold text-[9px]">Quick Capture</span>
              </button>

              <button
                onClick={() => setMobileActiveTab('nudges')}
                className={`flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                  mobileActiveTab === 'nudges' ? 'text-natural-accent-dark font-bold' : 'text-natural-muted hover:text-natural-text-dark'
                }`}
              >
                <Flame className="w-4.5 h-4.5" />
                <span className="font-bold text-[9px]">Nudges</span>
              </button>
            </div>

          </div>

          {/* Simulated Physical Bottom Speaker / Home Bar inside Smartphone */}
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full z-30" />

        </div>

      </div>

    </div>
  );
}
