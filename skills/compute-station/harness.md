# Compute Harness Workflow

Use a local harness for supervised coding-agent runs, benchmark tasks, and repeated model/profile comparisons.

## Expected Shape

The harness should provide:

- Isolated copied workspaces per run.
- A small, strict tool protocol for file reads, edits, searches, checks, and finish signals.
- Model profiles for local Ollama models.
- Allowlisted checks instead of a general shell.
- Run artifacts for later inspection.
- Benchmark suites that run the same tasks across multiple model profiles.

## Example Commands

Replace paths and config names with your local harness:

```bash
cd /path/to/compute_harness
.venv/bin/compute-harness status --config configs/example.toml
.venv/bin/compute-harness run --config configs/tiny_cli.toml --model local-model
.venv/bin/compute-harness bench --suite configs/suites/fast.toml --models model-a,model-b --dry-run
```

## Benchmark Discipline

- Use the same config and checks for every model being compared.
- Start with small tasks before expensive or UI-heavy tasks.
- Prefer short benchmark suites for profile tuning loops.
- Keep benchmark runs honest: do not manually repair model code inside run workspaces.
- Compare objective checks and artifacts, not just final prose.

## Tuning Notes

- If a model emits prose instead of tools, adjust the profile or parser tolerance before changing the task.
- If a model repeatedly hits output length, lower `num_predict` or tighten the tool-call prompt.
- Keep explicit profile variants for hypotheses such as thinking on/off, different context sizes, or different feedback styles.
- Change prompts, profiles, parser tolerance, or checks, then rerun the same benchmark to measure the effect.
