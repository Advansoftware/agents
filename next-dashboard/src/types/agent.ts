export interface Agent {
  id: string;
  agent_name: string;
  current_skill: string;
  status: 'idle' | 'working' | 'error';
  message: string;
  updated_at: string;
  xp?: number;
  level?: number;
}

export interface SystemStats {
  cpu: number;
  ram: number;
  latency: number;
  uptime: string;
  tasksCompleted: number;
}
