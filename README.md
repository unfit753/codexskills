# Codex Skills

Public, sanitized Codex skills.

These skills are general-purpose exports from a private skill catalog. Private environment details, hostnames, local paths, and personal workflows are intentionally excluded.

## Included Skills

- `compute-station`: generic local Ollama/GPU station workflow and harness discipline.
- `relaystation`: generic agent-to-agent relay setup and message hygiene.
- `tui-builder`: terminal UI design, critique, and implementation guidance.

Private environment skills such as `homelab-context` are intentionally excluded.

## Install

Copy a skill directory into your Codex skills directory, for example:

```bash
mkdir -p ~/.codex/skills
cp -R skills/tui-builder ~/.codex/skills/
```
