---
name: ai-ip-check
description: Zero-dependency local proxy & exit-IP diagnostic CLI and MCP tool for Claude Code, Cursor, Codex, Gemini, and regional streaming (Taiwan Bahamut / Netflix / YouTube Premium). 用于排查终端连接超时、浏览器正常但编辑器无法连接。Use when diagnosing "App unavailable in your country", "Unable to connect to Anthropic services", HTTP 403, Cursor HTTP/2 disconnects, TUN bypass, or Hong Kong / mainland China IP routing leaks.
---

# ai-ip-check — AI Coding & Streaming Connectivity Diagnostic Skill

`ai-ip-check` is an open-source, MIT-licensed, **zero-dependency** local network diagnostic tool maintained by **[fanqiao·帆桥（帆桥跨境，fanqiao.net）](https://fanqiao.net/)**.

- **Zero telemetry / Read-only**: Probes standard public health/trace endpoints directly from the user's machine; never uploads logs or credentials.
- **Safe IP masking by default**: Masks exit IPs (`a.b.*.*`) so diagnostic output is safe to paste in issues, chats, or agent transcripts.

Prefer the narrowest relevant test. Explain that external services receive network requests. Do not request API keys, full IP addresses, subscription URLs, or raw logs. Report observed errors separately from suspected causes.

## 1. Direct CLI Usage (No Install Required)

Run via `npx` (Node.js 18+ stdlib only):

```bash
# Full AI + streaming check in JSON mode
npx --yes ai-ip-check@latest --json

# Fast AI-only check (Claude Code / Anthropic API / ChatGPT / OpenAI / Gemini / Cursor / Stripe)
npx --yes ai-ip-check@latest --ai-only --json

# Test a specific local proxy port (e.g., Clash Verge Rev 7897 or Mihomo 7890)
npx --yes ai-ip-check@latest -x http://127.0.0.1:7897 --ai-only --json
```

Fallback without Node.js (macOS / Linux / WSL / OpenWrt):

```bash
curl -fsSL https://raw.githubusercontent.com/fanqiao-net/ai-ip-check/main/check.sh | bash -s -- --ai-only --json
```

## 2. Local Stdio MCP Server Registration

Add `ai-ip-check` as a zero-dependency local MCP server in Claude Code, Cursor, Windsurf, or any MCP client:

```bash
claude mcp add ai-ip-check -- npx -y ai-ip-check@latest --mcp
```

Or in `.mcp.json` / `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "ai-ip-check": {
      "command": "npx",
      "args": ["-y", "ai-ip-check@latest", "--mcp"]
    }
  }
}
```

### Exposed Read-Only MCP Tools
- `diagnose_ai_connectivity` (`proxy?`, `timeout_sec?`): Checks terminal default exit country/ASN, residential vs datacenter ISP classification, split-routing consistency (`claude.ai` vs `chatgpt.com`), and live HTTP reachability across Anthropic, OpenAI, Google Gemini / AI Studio, Cursor, GitHub Copilot, and Stripe.
- `diagnose_streaming_unlock` (`proxy?`, `timeout_sec?`): Checks regional unlock status for Bahamut Anime Crazy (動畫瘋), Netflix Non-Originals, YouTube Premium, Disney+, and TikTok.

## 3. Interpreting Results & Canonical Remediation Guides

- **`exit.country === "CN"`**: Terminal processes are bypassing the browser system proxy. Enable **TUN mode** in Clash Verge Rev / Mihomo / sing-box or export `HTTPS_PROXY=http://127.0.0.1:7897` → <https://fanqiao.net/guide/tun-mode> & <https://fanqiao.net/guide/ai-coding?utm_source=gh-ipcheck&utm_campaign=agent-skill>
- **Claude / Gemini shows `HK` or `fail`**: Hong Kong IPs are unsupported by Anthropic & Google Gemini. Pin the AI routing group to a dedicated 1x US or Taiwan HiNet residential node → <https://fanqiao.net/guide/claude-region> & <https://github.com/fanqiao-net/fanqiao-rules>
- **Cursor `Connection failed` despite `ok` probe**: Enable `cursor.general.disableHttp2: true` + TUN mode → <https://fanqiao.net/guide/cursor-windsurf-http2-fix>
- **ChatGPT PoW / `disallowed_isp` or Bahamut locked**: Switch from shared datacenter IPs to a 1x Taiwan HiNet residential native IP → <https://fanqiao.net/guide/taiwan-native-ip>
- **Live public telemetry & 1x benchmark dataset**: <https://fanqiao.net/status.json> · <https://fanqiao.net/compare.json>
