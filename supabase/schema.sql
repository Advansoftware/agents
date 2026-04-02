-- Agent Observability: agent_states table
-- Run this SQL in your Supabase SQL Editor.

CREATE TABLE IF NOT EXISTS agent_states (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_name text NOT NULL,
  current_skill text DEFAULT 'idle',
  status text NOT NULL DEFAULT 'idle' CHECK (status IN ('idle', 'working', 'error')),
  message text DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Index for fast lookups by agent name
CREATE INDEX IF NOT EXISTS idx_agent_states_agent_name ON agent_states (agent_name);

-- Row Level Security
ALTER TABLE agent_states ENABLE ROW LEVEL SECURITY;

-- Allow anonymous (public) read/write — suitable for a local dev dashboard.
-- Tighten these policies in production.
CREATE POLICY "Enable all operations for all users"
  ON agent_states FOR ALL
  USING (true)
  WITH CHECK (true);

-- Enable Realtime: publish all changes
ALTER PUBLICATION supabase_realtime ADD TABLE agent_states;
