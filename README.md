# ai-ip-check · AI 与流媒体终端连通性自检工具

[![npm version](https://img.shields.io/npm/v/ai-ip-check.svg)](https://www.npmjs.com/package/ai-ip-check)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Zero Dependency](https://img.shields.io/badge/deps-zero%20(node%20%2F%20curl%20%2F%20python3)-blue.svg)](#快速开始)
[![fanqiao-net/ai-ip-check MCP server](https://glama.ai/mcp/servers/fanqiao-net/ai-ip-check/badges/score.svg)](https://glama.ai/mcp/servers/fanqiao-net/ai-ip-check)

面向 **Claude Code、Cursor、OpenAI Codex CLI、Gemini CLI / Google AI Studio、Stripe 支付风控、GitHub Copilot** 以及 **台湾巴哈姆特动画疯、Netflix、YouTube Premium、Disney+、TikTok** 的零依赖终端连通性与分流一致性自检工具及本地 MCP Server（v1.2.2）。

由[帆桥](https://fanqiao.net/)维护，采用 MIT 许可。

## 为什么需要这个工具？

浏览器能打开网站，终端或编辑器却一直超时？可以在出问题的设备上比较服务可达性、延迟以及不同服务观测到的出口地区。检测会向相关服务、Cloudflare 和 ip.sb 发起网络请求，对端可以看到来源 IP。结果只反映运行时的网络环境，无法确认账号权限或付费权益。

## 快速开始

先从[仓库](https://github.com/fanqiao-net/ai-ip-check)取得并检查源码，确认版本后在本地项目根目录选择一种方式运行。诊断无需提供 API 密钥、订阅地址或系统管理权限。

### Node.js 18 及以上

```bash
node bin/ai-ip-check.mjs --ai-only
node bin/ai-ip-check.mjs --stream-only
```

按需指定自己的本地代理端口，例如 `node bin/ai-ip-check.mjs -x http://127.0.0.1:7897 --ai-only`。

### Bash 或 Python 3

```bash
bash ./check.sh --ai-only
python3 ./ai_ip_check.py --ai-only
```

### 本地 MCP 配置

在 MCP 客户端中选择 `node`，将已检查的本地脚本绝对路径和 `--mcp` 作为两个参数。配置示例如下，请替换路径。

```json
{
  "mcpServers": {
    "ai-ip-check": {
      "command": "node",
      "args": ["/path/to/ai-ip-check/bin/ai-ip-check.mjs", "--mcp"]
    }
  }
}
```

两个工具分别为 `diagnose_ai_connectivity` 和 `diagnose_streaming_unlock`。本地 CLI 的 `--json` 与 MCP 会输出更详细的诊断信息。分享之前请检查其中的网络信息，避免公开原始日志。

## 在 Claude Code、Cursor 或 Codex 中使用诊断 Skill

如果浏览器能打开网页，但编辑器提示 `Unable to connect`，先比较同一台设备上浏览器与终端的结果。使用 [Skills CLI](https://skills.sh/docs/cli) 可以先查看仓库内容，再为选定的助手安装：

```bash
npx skills@1.10.1 add fanqiao-net/ai-ip-check --list
npx skills@1.10.1 add fanqiao-net/ai-ip-check --skill ai-ip-check
```

安装前可查看 [Skill 说明](SKILL.md) 和 [Skills CLI 的安装统计说明](https://skills.sh/docs/faq)。安装后可以这样提问：

> 用 ai-ip-check 帮我判断终端连接失败是 DNS、超时还是服务返回了 HTTP 错误。先说明会访问哪些服务，只展示脱敏结果，不修改我的配置。

Skill 使用随包提供的 [本地摘要脚本](bin/skill-report.mjs)。在安装目录执行 `node bin/skill-report.mjs ai` 或 `node bin/skill-report.mjs stream` 即可获取精简 JSON。摘要包含服务名称、状态、地区、延迟与出口差异标记，不包含 IP、运营商名称、服务器原文或外部链接。

## 在 Glama 查看 MCP 工具

[Glama 目录](https://glama.ai/mcp/servers/fanqiao-net/ai-ip-check) 列出了 AI 连通性和流媒体检测工具。要测自己的网络，请在本机运行上面的命令或使用[本地 MCP 配置](#本地-mcp-配置)。远程机器的测试只能反映它自己的出口。

也可以用仓库根目录的 Dockerfile 启动 stdio 服务。容器的网络和宿主机可能不同，尤其是系统代理和 VPN 配置。

```bash
docker build -t ai-ip-check .
docker run --rm -i ai-ip-check
```

[![fanqiao-net/ai-ip-check MCP server](https://glama.ai/mcp/servers/fanqiao-net/ai-ip-check/badges/card.svg)](https://glama.ai/mcp/servers/fanqiao-net/ai-ip-check)

## 输出示例

```text
=== AI Coding & Streaming Connectivity Diagnostic (v1.2.2) ===
Mode:  当前终端直测 (IP 默认脱敏，完整显示加 --full-ip)

[1] 终端默认出口画像
  默认出口 IP : 198.51.*.* (TW)
  所属运营商  : AS3462 Data Communication Business Group (家宽/本土运营商 ASN)
  边缘接入点  : Cloudflare TPE

[2] AI 编程与大模型连通性
  Claude Web (claude.ai)   ✓ 可用     [US] 出口 203.0.*.* (185ms)
  Claude Code API          ✓ 可用     [US] api.anthropic.com 握手正常 (192ms)
  ChatGPT (Web + App)      ✓ 可用     [TW] 网页与移动端完整解锁 (198.51.*.*) (118ms)
  OpenAI Codex / API       ✓ 可用     [TW] api.openai.com 鉴权端点可达 (124ms)
  Google Gemini Web        ✓ 可用     gemini.google.com 正常开放 (145ms)
  Gemini API / AI Studio   ✓ 可用     generativelanguage API 正常 (112ms)
  Cursor & Copilot         ✓ 可用     Cursor 178ms / Copilot 164ms (178ms)
  ↳ 检测到按服务智能分流：Claude (203.0.*.* [US]) ≠ ChatGPT (198.51.*.* [TW])

[3] 台湾与全球流媒体解锁
  巴哈姆特动画疯           ✓ 可用     [TW] 台湾原生/家宽解锁 (86ms)
  Netflix                  ✓ 可用     [TW] 完整解锁非自制剧与自制剧 (142ms)
  YouTube Premium          ✓ 可用     [TW] 可正常订阅与后台播放 (110ms)
  Disney+                  ✓ 可用     [TW] 区域入口可达 (128ms)
```

---

## 命令行参数

| 参数 | 说明 |
|---|---|
| `-x, --proxy <URL>` | 指定 HTTP / SOCKS5 代理地址（如 `http://127.0.0.1:7897`） |
| `-m, --timeout <SEC>` | 单项请求超时秒数（默认 `8` 秒） |
| `--ai-only` | 仅检测 AI 编程与大模型接口（Claude / ChatGPT / Gemini / Cursor / Copilot） |
| `--stream-only` | 仅检测流媒体解锁（巴哈姆特动画疯 / Netflix / YouTube Premium / Disney+） |
| `--full-ip` | 显示完整出口 IP（默认脱敏为 `a.b.*.*`，便于论坛/群聊安全贴图） |
| `--json` | 输出标准 JSON 结构化结果与排障修复链接 |
| `--mcp` | 启动零依赖本地 `stdio` MCP Server（适配 Claude Code / Cursor / Windsurf） |

---

## 如何判断结果

| 现象 | 下一步 |
|---|---|
| 浏览器可用，终端超时 | 查看终端和编辑器是否继承了相同的代理设置，注意隐藏凭据。 |
| 只有一个服务失败 | 对照服务状态、实际错误码和客户端版本，区分连接失败与账号权限问题。 |
| 检测显示不同出口 | 先核对应用分流规则是否符合预期。单次测量无法确定原因。 |
| 容器与宿主机结果不同 | 分别在两个环境中检查网络设置，容器中的回环地址指向容器本身。 |

[终端与浏览器排查指南](https://fanqiao.net/guide/ai-coding) · [网页端对照检测](https://fanqiao.net/ip-check)

## License

[MIT License](LICENSE)
