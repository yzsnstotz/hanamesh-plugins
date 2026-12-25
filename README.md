# HanaMesh Agent 0.4.4

One HanaMesh plugin for Claude Code, Codex and Antigravity. The bundled Agent uses the normal Core 0.6.3 artifact and Usage 0.5.8 source. On macOS, verified Node 24.13.1 caches from earlier HanaMesh releases continue to work.

Follow the current installation instructions for [Claude Code](https://market.hanamesh.com/en/docs/connect/claude-code) or [Codex](https://market.hanamesh.com/en/docs/connect/codex) and install `hanamesh@hanamesh`. For Antigravity, run `agy plugin install https://github.com/yzsnstotz/hanamesh-plugins/tree/main/plugins/hanamesh`. After installation, use `hanamesh_status` to check local collection, consent and binding status. Review the host's permission prompt before enabling its hooks.

The plugin records minimal call metadata locally. Upload begins after you consent and bind the device on the HanaMesh website. The default service is `https://api.hanamesh.com` and the website is `https://market.hanamesh.com`.

## 0.4.4 升级说明 / Release notes

请在同一台电脑上一起更新 Claude Code、Codex 和 Antigravity 使用的 HanaMesh 插件。一台电脑上的工具没全部升级前，同名插件仍可能记到别人名下（与 0.4.2 相同，非新问题）。Antigravity 会核对清单中的 GitHub 仓库所有者。无法识别所有者时仍按名称匹配。

确认网站解绑后，本机停止记录并清除待上传的数据。主动请求绑定可获取新链接。请在网站重新点击「同意并绑定」。解绑前的记录不会随新授权上传。此版还修正了 Codex 默认目录为软链接时的宿主识别，并调整了缓存写入量的计算以避免重复计入输入。历史记录不重算。

Update HanaMesh in Claude Code, Codex and Antigravity on the same computer. Until every host is updated, a plugin can still be credited to another publisher with the same plugin name, as in 0.4.2. Antigravity checks the GitHub owner when available and falls back to the plugin name otherwise.

Once website unlinking is confirmed, recording stops and the local queue is cleared. Request a new link and approve it on the website. The new consent excludes earlier records. This release also recognizes a symlinked default Codex home and adjusts input accounting to avoid counting cache writes twice. Prior totals stay unchanged.

## Build inputs

- Core source `c1a7252f9fae325f417e939e3a0885566c05bd7a`.

- Usage source `643e458ece492bcc5df462f86d0864bbd9f15a34` and Core npm archive SHA-256 `04eb17353d018382d115d338136209df80ecea9ea54ace37950cb6c4cd271918`.
- Payload SHA-256 `7f16c0c31a931b8a4a8be5b5667bce64becdbe7ead7cd95142ed7138cc1d8382`. See the [file inventory](plugins/hanamesh/suite-receipt.json).

## 已知限制 / Known limitations (0.4.4)

- 更新要自己做：照安装说明再装一次。这一版不保证自动更新。
  Updates are manual: run the install guide again. This release does not promise automatic updates.
- Windows 上的 Codex：模型用 `cat`，或带行数、编码参数的 `Get-Content` 读技能文件时，不计入。点名技能、普通 `Get-Content` 和 `type` 会计入。
  Codex on Windows: reading a skill file with `cat`, or with `Get-Content` plus line-count or encoding options, is not counted. Naming the skill, plain `Get-Content` and `type` are counted.
- Codex 商店插件的技能需要目录已登记商店编号和技能名。
  Codex Store skills require a registered Store ID and skill name.
- 升级前的技能使用不补算。
  Skill use before the upgrade is not added later.
- `CODEX_HOME` 里的 `plugins` 目录如果是指向别处的软链接，Codex 中的插件可能被认成 Claude Code，不计入。
  If `plugins` inside `CODEX_HOME` is a symlink to another location, the plugin may be identified as Claude Code in Codex and not counted.
- 0.4.2 的整链测试使用 Apple 芯片 Mac、本机测试网站和测试模型。0.4.4 在 Windows 和 Linux 上的整链测试尚未完成。
  The 0.4.2 end-to-end tests used Apple silicon, a local test site and a test model. End-to-end testing of 0.4.4 on Windows and Linux is still pending.
