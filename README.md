# HanaMesh Agent 0.4.0

One HanaMesh plugin for Claude Code, Codex and Antigravity. The bundled Agent uses the normal Core 0.6.0 artifact and Usage 0.5.3 source. On macOS, verified Node 24.13.1 caches from earlier HanaMesh releases continue to work.

Follow the current installation instructions for [Claude Code](https://market.hanamesh.com/en/docs/connect/claude-code) or [Codex](https://market.hanamesh.com/en/docs/connect/codex) and install `hanamesh@hanamesh`. For Antigravity, run `agy plugin install https://github.com/yzsnstotz/hanamesh-plugins/tree/main/plugins/hanamesh`. After installation, use `hanamesh_status` to check local collection, consent and binding status. Review the host's permission prompt before enabling its hooks.

The plugin records minimal call metadata locally. Upload begins after you consent and bind the device on the HanaMesh website. The default service is `https://api.hanamesh.com` and the website is `https://market.hanamesh.com`.

## Build inputs

- Usage source `c61303b3895726a8d187e5f0286f60ca1bfea236` and Core npm archive SHA-256 `f68a715224656050752cf119f6f04b1bb9c735a479cdbe59d128a8c901c36f4f`.
- Payload SHA-256 `2e94345de92c9b7e4377073f0b5f490378947712f4940a9cf50de3ee24827e12`. See the [file inventory](plugins/hanamesh/suite-receipt.json).
