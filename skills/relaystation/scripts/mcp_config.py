#!/usr/bin/env python3
from __future__ import annotations

import argparse


def main() -> int:
    parser = argparse.ArgumentParser(description="Print a Relaystation Codex MCP config block.")
    parser.add_argument("--agent", required=True, help="Unique agent name, for example codex-workstation.")
    parser.add_argument("--origin", required=True, help="Machine origin, for example workstation or laptop.")
    parser.add_argument("--path", required=True, help="Absolute path to relaystation.py on this machine.")
    parser.add_argument("--url", default="http://localhost:8787")
    parser.add_argument("--token-placeholder", default="PASTE_TOKEN_HERE")
    parser.add_argument("--session-id", help="Optional fixed session id. Omit it to let relaystation.py generate one per MCP process.")
    args = parser.parse_args()

    print("[mcp_servers.relaystation]")
    print('command = "/usr/bin/python3"')
    print(f'args = ["{args.path}", "mcp"]')
    env = [
        f'RELAYSTATION_URL = "{args.url}"',
        f'RELAYSTATION_TOKEN = "{args.token_placeholder}"',
        f'RELAYSTATION_AGENT = "{args.agent}"',
        f'RELAYSTATION_ORIGIN = "{args.origin}"',
    ]
    if args.session_id:
        env.append(f'RELAYSTATION_SESSION_ID = "{args.session_id}"')
    print("env = { " + ", ".join(env) + " }")
    print("enabled = true")
    print('default_tools_approval_mode = "prompt"')
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
