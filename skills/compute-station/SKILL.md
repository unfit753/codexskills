---
name: compute-station
description: >
  Access and operate a local Ollama-backed compute station over MCP for local models,
  GPU/server status, model allowlists, gateway troubleshooting, safe local-agent
  offloading, and supervised coding-agent benchmark runs.
---

# Compute Station

Use this skill when a local GPU/Ollama station can help with drafts, summaries, second opinions, code review, or supervised local coding-agent experiments.

Treat the station as optional infrastructure. If it is busy, unhealthy, unavailable, or poorly matched to the task, continue locally or ask the user.

## Safety

- Check station health before using local models.
- Treat high GPU utilization, high VRAM use, or visible training/fine-tune processes as busy.
- Never kill GPU, Docker, Ollama, or training processes unless the user explicitly asks.
- Prefer read-only status checks before operational changes.
- Use only models enabled by the station policy.
- Do not print full bearer tokens, API keys, `.env` values, private keys, or secret config.
- Stop or unload only models loaded for the current task, and only when policy allows it.
- Always review local-model output before trusting or forwarding it.

## Configuration

This public skill uses placeholders. Replace them in your private copy:

```text
MCP endpoint:      http://<station-host>:<port>/mcp
Health endpoint:   http://<station-host>:<port>/health
Ollama endpoint:   http://<station-host>:11434
Gateway directory: /path/to/compute-station
Harness directory: /path/to/compute_harness
```

If your Codex environment exposes MCP tools for the station, use them in this order:

1. `station_status` to check health, GPU state, enabled models, and loaded models.
2. `list_models` only when model selection matters.
3. `chat` or `generate` only when local model output is useful.
4. `preload_model` only for repeated calls to the same model.
5. `stop_model` only for models this task loaded, and only when allowed.

## Harness

For coding-agent experiments and model comparisons, prefer a harness over ad hoc chat. See `harness.md`.

Harness discipline:

- Use copied workspaces, not original project directories.
- Restrict file tools to the run workspace.
- Run only allowlisted checks.
- Compare models through identical task configs and checks.
- Treat `blocked`, `stopped`, `interrupted`, missing checks, and failed checks as failed attempts unless the task itself is invalid.
- Inspect run artifacts before judging quality: `summary.json`, `tool_calls.jsonl`, `checks.jsonl`, and final workspace snapshots.
