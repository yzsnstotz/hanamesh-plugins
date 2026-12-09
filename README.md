# HanaMesh Agent 0.3.0

One HanaMesh plugin for Claude Code and Codex. The bundled Agent uses the normal Core 0.6.0 artifact and Usage 0.5.1 source. On macOS, verified Node 24.13.1 caches from earlier HanaMesh releases continue to work.

Follow the current installation instructions for [Claude Code](https://market.hanamesh.com/en/docs/connect/claude-code) or [Codex](https://market.hanamesh.com/en/docs/connect/codex) and install `hanamesh@hanamesh`. After installation, use `hanamesh_status` to check local collection, consent and binding status. Review the host's permission prompt before enabling its hooks.

The plugin records minimal call metadata locally. Upload begins after you consent and bind the device on the HanaMesh website. The default service is `https://api.hanamesh.com` and the website is `https://market.hanamesh.com`.

## Release evidence

- Usage materialization source `d15543502a5becfa7bbe10700d09ae3fdfe0dea8` and Core npm archive SHA-256 `f68a715224656050752cf119f6f04b1bb9c735a479cdbe59d128a8c901c36f4f`.
- Materialized plugin archive SHA-256 `9e804695caac2f0157f8b57a4e0e8ab891ebf3999c3841d5d40064306000217d`.
- Payload SHA-256 `a5f9fd304be5e59ae5c61b32cc69e4875a8461a43e5ba5575672cef5abb5aad0`. The complete file inventory is in [suite-receipt.json](plugins/hanamesh/suite-receipt.json).
