# Supabase MCP — Integração com Claude Code

Este documento explica como configurar o Claude Code para atualizar o dashboard de observabilidade em tempo real via Supabase MCP.

## 1. MCP já configurado

O servidor MCP já foi adicionado ao projeto em `.mcp.json`:

```json
{
  "mcpServers": {
    "supabase": {
      "transport": "http",
      "url": "https://mcp.supabase.com/mcp?project_ref=myotrfczmjomjzbqkjwi"
    }
  }
}
```

## 2. Autenticação

No terminal (fora do IDE), rode:
```
claude /mcp
```
Selecione o servidor `supabase` e siga o fluxo de autenticação.

## 3. Regra Global para Claude Code

Adicione o seguinte bloco ao seu `CLAUDE.md` (raiz do projeto) ou às configurações de sistema do Claude Code:

```markdown
## Supabase Agent Observability

At the START of any non-trivial task, update your agent state by calling the Supabase MCP:
1. UPSERT into agent_states: agent_name=your identifier, current_skill=task description, status='working', message=brief status
2. On task COMPLETION: UPDATE status='idle', clear current_skill and message
3. On ERROR: UPDATE status='error', message=error details
```

### Exemplo de chamadas via MCP

**Ao iniciar trabalho:**
```sql
INSERT INTO agent_states (agent_name, current_skill, status, message)
  VALUES ('Claude-Dev', 'refactor auth middleware', 'working', 'Iniciando refatoração...')
  ON CONFLICT (agent_name) DO UPDATE SET
    current_skill = 'refactor auth middleware',
    status = 'working',
    message = 'Iniciando refatoração...',
    updated_at = now();
```

**Ao concluir:**
```sql
UPDATE agent_states SET status='idle', current_skill='', message='Tarefa concluída', updated_at=now()
WHERE agent_name = 'Claude-Dev';
```

## 4. Schema do Banco

Certifique-se de ter rodado `supabase/schema.sql` no SQL Editor do Supabase.
