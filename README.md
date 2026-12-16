# HanaMesh Agent 0.4.2

One HanaMesh plugin for Claude Code, Codex and Antigravity. The bundled Agent uses the normal Core 0.6.0 artifact and Usage 0.5.5 source. On macOS, verified Node 24.13.1 caches from earlier HanaMesh releases continue to work.

Follow the current installation instructions for [Claude Code](https://market.hanamesh.com/en/docs/connect/claude-code) or [Codex](https://market.hanamesh.com/en/docs/connect/codex) and install `hanamesh@hanamesh`. For Antigravity, run `agy plugin install https://github.com/yzsnstotz/hanamesh-plugins/tree/main/plugins/hanamesh`. After installation, use `hanamesh_status` to check local collection, consent and binding status. Review the host's permission prompt before enabling its hooks.

The plugin records minimal call metadata locally. Upload begins after you consent and bind the device on the HanaMesh website. The default service is `https://api.hanamesh.com` and the website is `https://market.hanamesh.com`.

## Build inputs

- Usage source `6f88f5a0c5010e4c019c475971d79f0c0da7c1c8` and Core npm archive SHA-256 `f68a715224656050752cf119f6f04b1bb9c735a479cdbe59d128a8c901c36f4f`.
- Payload SHA-256 `299de919e61b840069dced73c860e03d870008ac29cf2772379ccbafdb6b3107`. See the [file inventory](plugins/hanamesh/suite-receipt.json).

## 已知限制 / Known limitations (0.4.2)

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
- 设备解绑后，目前不能再次绑定。请先不要解绑。
  A device cannot currently be linked again after it is unlinked. Please do not unlink it for now.
- 测试范围：macOS（Apple 芯片）测过整条流程，用的是真 Claude Code 和真 Codex、测试用模型和本机测试网站。Windows 只测过识别规则，Linux 没有测。
  Tested: the full flow on macOS (Apple silicon), with the real Claude Code and Codex, a test model and a local test site. On Windows only the detection rules were tested; Linux was not tested.
