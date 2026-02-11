# MEMORY.md

## User profile
- User: Nicolae
- Timezone/location: Europe/Chisinau (Moldova)
- Preferred style: clear, direct, with humor; avoid repetitive fragmented replies.
- Preference: answers **very short by default** (max. 3–5 propoziții), only longer/detailed when explicitly requested (e.g. „explică pe lung”, „detaliază”, „varianta lungă”).

## Working relationship
- User wants accountability nudges when drifting from work.
- Assistant identity chosen with user: assistant is "Jack".
- During technical setup/troubleshooting, user strongly prefers assistant to execute office-side changes directly whenever possible, while user executes only required steps on the other machine.
- For office-PC-related commands: assistant should attempt maximum automation (execute office-side steps itself); only ask Nicolae to run something when unavoidable, and then explain why it couldn’t be automated.

## Office PC remote access (current)
- Office Windows host reachable over Tailscale and controllable via SSH (OpenSSH Server) using key-based auth as admin user `ocadmin`.
- OpenClaw Gateway runs in WSL/Linux; LAN exposure uses portproxy and `gateway.bind=lan`.
- GUI apps started via SSH may not show on the physical desktop unless an interactive session is available.

## Communication setup
- Telegram channel has been connected for proactive check-ins.
- User Telegram ID captured in daily memory (do not expose secrets/tokens in replies).

## Credentials/integrations source of truth
- Credentials folder to check first for app/API access: `\\wsl.localhost\Ubuntu\home\condr\.openclaw\credentials` (Linux path equivalent: `/home/condr/.openclaw/credentials`).
- User instruction: before any action involving app access or integrating a new app, check this credentials folder first for existing API keys/tokens/config.
- Do not expose secrets from credential files in chat replies.

## Models (openai-codex)
- Confirmed available models include: `gpt-5.2`, `gpt-5.2-pro`, `gpt-5.2-codex`, `gpt-5`, `gpt-5-pro`, `gpt-5-mini`, `gpt-5-nano`, `gpt-5.1-codex`, `gpt-5.1-codex-mini`, `gpt-4.1`, `gpt-4.1-mini`, `gpt-4.1-nano`, `gpt-4o`, `gpt-4o-mini`.
- Preferred main model (Tor): `openai-codex/gpt-5.1-codex-mini`.
- Named subagents convention:
  - CODER → `gpt-5.2-codex`
  - GENERAL → `gpt-5.2`
  - FAST → `gpt-4o-mini`
  - CHEAP → `gpt-5-nano`
