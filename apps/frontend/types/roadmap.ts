
export interface DailyPlan {
  day_number: number;
  title: string;
  points: string[];
}

export interface Week {
  week_number: number;
  days: string;
  title: string;
  points: string[];
  daily_plan: DailyPlan[];
}

export interface Phase {
  name: string;
  weeks: Week[];
  isCompleted?: boolean;
}

export interface RenderData {
  phases: Phase[];
}