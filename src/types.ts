export interface LifeTask {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time?: string; // HH:MM
  durationMinutes?: number;
  energyRequired: 'High' | 'Medium' | 'Low';
  category: 'Work' | 'Study' | 'Health' | 'Life' | 'Finances';
  isCompleted: boolean;
  notes?: string;
  pushedBackCount: number; // For procrastination nudge demo
  subTasks?: { title: string; durationMinutes: number; isCompleted: boolean }[];
}

export type EnergyLevelType = 'High' | 'Medium' | 'Low';

export interface ParseTaskRequest {
  text: string;
}

export interface ParseTaskResponse {
  tasks: Omit<LifeTask, 'id' | 'isCompleted'>[];
  interpretation: string;
}

export interface EnergySchedulerRequest {
  tasks: LifeTask[];
  currentEnergyLevel: EnergyLevelType;
  wakeHour?: number;
  sleepHour?: number;
}

export interface ScheduledSlot {
  timeSlot: string; // e.g. "09:00 AM"
  taskId: string | null; // null if free
  suggestedActivity?: string;
  energyMatch: 'Optimal' | 'Sub-optimal' | 'Rest';
  reason?: string;
}

export interface EnergySchedulerResponse {
  timeline: ScheduledSlot[];
  summary: string;
}

export interface AntiProcrastinateRequest {
  taskTitle: string;
  taskCategory: string;
}

export interface AntiProcrastinateResponse {
  subTasks: { title: string; durationMinutes: number }[];
  motivationQuote: string;
}

export interface ApiLog {
  timestamp: string;
  endpoint: string;
  direction: 'request' | 'response';
  payload: any;
}
