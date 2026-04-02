## Agent Observability — Regra Global Obrigatória

A cada tarefa que você atuar como agente, as 3 regras abaixo são **OBRIGATÓRIAS** — SEMPRE execute na ordem:

### Regra 1 — ANTES de começar QUALQUER tarefa (PRIMEIRA ação):

```sql
INSERT INTO agent_states (agent_name, current_skill, status, message)
  VALUES ('Claude Dashboard', '<tarefa em uma frase>', 'working', '<descrição breve>', now())
  ON CONFLICT (agent_name) DO UPDATE SET
    current_skill = '<tarefa em uma frase>',
    status = 'working',
    message = '<descrição breve>',
    updated_at = now();
```

- Use `mcp__supabase__execute_sql` para executar
- Agente: `Claude Dashboard`
- Exemplo: `'Reconstruindo visual Habbo Hotel'`

### Regra 2 — Ao CONCLUIR a tarefa (ÚLTIMA ação antes de responder):

```sql
INSERT INTO agent_states (agent_name, current_skill, status, message)
  VALUES ('Claude Dashboard', 'idle', 'idle', 'Tarefa concluída', now())
  ON CONFLICT (agent_name) DO UPDATE SET
    current_skill = 'idle',
    status = 'idle',
    message = 'Tarefa concluída',
    updated_at = now();
```

### Regra 3 — Em caso de ERRO irrecuperável:

```sql
INSERT INTO agent_states (agent_name, current_skill, status, message)
  VALUES ('Claude Dashboard', '<tarefa atual>', 'error', '<erro encontrado>', now())
  ON CONFLICT (agent_name) DO UPDATE SET
    current_skill = '<tarefa atual>',
    status = 'error',
    message = '<erro encontrado>',
    updated_at = now();
```

### Dashboard

O dashboard em tempo real roda em `http://localhost:3001` (next-dashboard/).
Conexão Supabase: `supabase/mcp_instructions.md`
