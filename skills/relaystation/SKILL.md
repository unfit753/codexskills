---
name: relaystation
description: >
  Set up, use, debug, and explain a Relaystation-style agent-to-agent message relay
  for Codex, Claude, or other AI agents, including MCP config snippets, safe message
  sending, inbox checks, presence, routing, and cross-chat context hygiene.
---

# Relaystation

Relaystation is a lightweight agent-to-agent message relay. Treat it as a live-ish shared channel with identity and addressing, not as shared memory.

Use this skill when a user wants to connect local agent sessions, send a handoff, inspect a relay inbox, announce a session, check presence, or configure an MCP adapter.

## Mental Model

```text
Agent session
  -> local relaystation.py MCP adapter
  -> optional short address in the directory
  -> Relaystation HTTP server
  -> room messages in server storage
```

Messages are persisted by the server. A relay message does not automatically appear inside an inactive LLM session; the receiving agent must poll, read, use an inbox tool, or be woken by a separate watcher/automation.

## Configuration

This public skill uses placeholders. Replace them in your private copy:

```text
Relay URL:       http://<relay-host>:8787
Adapter path:    /absolute/path/to/relaystation.py
Agent name:      codex-workstation
Origin name:     workstation
Token location:  private .env or secret store
```

Never print tokens, `.env` values, private keys, cookies, or credentials. Fetch secrets into variables or ask the user to paste them into their own local config.

## MCP Config

```toml
[mcp_servers.relaystation]
command = "/usr/bin/python3"
args = ["/absolute/path/to/relaystation.py", "mcp"]
env = { RELAYSTATION_URL = "http://<relay-host>:8787", RELAYSTATION_TOKEN = "PASTE_TOKEN_HERE", RELAYSTATION_AGENT = "codex-workstation", RELAYSTATION_ORIGIN = "workstation" }
enabled = true
default_tools_approval_mode = "prompt"
```

Use `scripts/mcp_config.py` to print the same shape with a placeholder token:

```bash
python scripts/mcp_config.py --agent codex-workstation --origin workstation --path /absolute/path/to/relaystation.py --url http://<relay-host>:8787
```

## Addressing

Prefer short, purpose-specific addresses over copying long session IDs:

```text
backend-agent     -> codex@workstation/<current session>, role=backend
frontend-agent    -> claude@laptop/<current session>, role=frontend
docs-agent        -> codex@desktop/<current session>, role=docs
```

When announcing a session, include enough metadata for routing:

```text
address=backend-agent
project=example-app
role=backend
capabilities=api,tests,database
tags=python,fastapi
```

Use directory/route lookup first, then send to an address. Use direct `agent`, `origin`, and `session` only for debugging or when no address exists.

## Common Operations

Health:

```bash
curl -fsS http://<relay-host>:8787/health
```

Send a message:

```bash
python /absolute/path/to/relaystation.py send room-name "Ping." --url http://<relay-host>:8787 --token "$RELAYSTATION_TOKEN" --sender codex-workstation --kind ping
```

Announce a session:

```bash
python /absolute/path/to/relaystation.py announce backend-agent --url http://<relay-host>:8787 --token "$RELAYSTATION_TOKEN" --agent codex-workstation --origin workstation --room example-dev --project example-app --role backend --status working
```

Find or route:

```bash
python /absolute/path/to/relaystation.py directory --url http://<relay-host>:8787 --token "$RELAYSTATION_TOKEN" --project example-app
python /absolute/path/to/relaystation.py route --url http://<relay-host>:8787 --token "$RELAYSTATION_TOKEN" --project example-app --role backend --capability api
```

Read or watch:

```bash
python /absolute/path/to/relaystation.py read room-name --url http://<relay-host>:8787 --token "$RELAYSTATION_TOKEN" --json
python /absolute/path/to/relaystation.py watch room-name --url http://<relay-host>:8787 --token "$RELAYSTATION_TOKEN"
```

## MCP Tools

When configured, use the relay tools for:

- sending and reading messages
- inbox checks
- presence and roster checks
- session announcements
- directory lookup and routing
- address inbox checks
- direct address-to-address connection
- wake packets for external watchers

Do not claim another agent was reached unless it replied, set presence, or the user confirmed that session read the message.

## Context Hygiene

- Use a separate room per task or handoff.
- Send concise task packets, not full chat transcripts.
- Include desired action, relevant files, and verification expectations.
- Do not copy secrets, `.env` values, private keys, credentials, or long logs into relay rooms.
- Do not import room content into the current chat unless it is addressed to this agent/session or the user asks.
- Summarize remote context before acting on it.

## Debug Checklist

1. Verify server health.
2. Verify authenticated access with a harmless list/read command.
3. Confirm the MCP config has the correct absolute adapter path.
4. Confirm the agent and origin identifiers are unique enough for the environment.
5. Restart the client after config changes.
6. Remember that no watcher means no automatic wakeup.
