# HanaMesh Agent 0.4.4

One HanaMesh plugin for Claude Code, Codex and Antigravity. The bundled Agent uses the normal Core 0.6.2 artifact and Usage 0.5.7 source. On macOS, verified Node 24.13.1 caches from earlier HanaMesh releases continue to work.

Follow the current installation instructions for [Claude Code](https://market.hanamesh.com/en/docs/connect/claude-code) or [Codex](https://market.hanamesh.com/en/docs/connect/codex) and install `hanamesh@hanamesh`. For Antigravity, run `agy plugin install https://github.com/yzsnstotz/hanamesh-plugins/tree/main/plugins/hanamesh`. After installation, use `hanamesh_status` to check local collection, consent and binding status. Review the host's permission prompt before enabling its hooks.

The plugin records minimal call metadata locally. Upload begins after you consent and bind the device on the HanaMesh website. The default service is `https://api.hanamesh.com` and the website is `https://market.hanamesh.com`.

## 0.4.4 升级说明 / Release notes

网站报错、断线或没有答复时，使用、安装和算力记录会留在本机，过一会儿自动重发，网站只记一次。旧版停在「未确认」的记录，升级后约半小时内开始补发，积得多的会更久。只补网站补报期内的（目前 30 天）；解绑或换过授权之前的记录不补。

请照安装说明在同一台电脑上一起更新 Claude Code、Codex 和 Antigravity 使用的 HanaMesh 插件。没更新的版本不会自动重发。

When the website returns an error, the connection drops or no answer arrives, use, install and compute records stay on this computer and are sent again later. The website counts each record once. Records an earlier version left as unconfirmed start going out within about half an hour of updating; a large backlog takes longer. Only records inside the website's backfill window (currently 30 days) are sent, and none from before an unlink or a new consent.

Update HanaMesh in Claude Code, Codex and Antigravity on the same computer by following the install guide. Earlier versions do not send records again.

## Build inputs

- Core source `cd04e819035a15010013a2508e83809b52850e11`.

- Usage source `043dada39e9f7529a52cf8a367c8ac707f264529` and Core npm archive SHA-256 `4f684db5464dd583e01bad37a5eeacf600a7ccbe75148a633c06f0b5ba5660dd`.
- Payload SHA-256 `1bf0fda26b2767ffa9293f28c997155e6ddd723a7760771b9ae10c4a3a45b381`. See the [file inventory](plugins/hanamesh/suite-receipt.json).

## 已知限制 / Known limitations (0.4.4)

- 更新要自己做：照安装说明再装一次。这一版不保证自动更新。
  Updates are manual: run the install guide again. This release does not promise automatic updates.
- Windows 上的 Codex：模型用 `cat`，或带行数、编码参数的 `Get-Content` 读技能文件时，不计入。点名技能、普通 `Get-Content` 和 `type` 会计入。
  Codex on Windows: reading a skill file with `cat`, or with `Get-Content` plus line-count or encoding options, is not counted. Naming the skill, plain `Get-Content` and `type` are counted.
- 从 Codex 插件商店安装的插件，技能使用暂不计入。
  Skill use is not yet counted for plugins installed from the Codex plugin store.
- 升级前的技能使用不补算。
  Skill use before the upgrade is not added later.
- `CODEX_HOME` 里的 `plugins` 目录如果是指向别处的软链接，Codex 中的插件可能被认成 Claude Code，不计入。
  If `plugins` inside `CODEX_HOME` is a symlink to another location, the plugin may be identified as Claude Code in Codex and not counted.
- 0.4.2 的整链测试使用 Apple 芯片 Mac、本机测试网站和测试模型。0.4.4 在 Windows 和 Linux 上的整链测试尚未完成。
  The 0.4.2 end-to-end tests used Apple silicon, a local test site and a test model. End-to-end testing of 0.4.4 on Windows and Linux is still pending.
