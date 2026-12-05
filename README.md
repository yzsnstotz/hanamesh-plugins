# HanaMesh Agent 0.3.0

One HanaMesh plugin for Claude Code and Codex. The bundled Agent uses the normal Core 0.5.1 artifact and Usage 0.5.1 source. On macOS, verified Node 24.13.1 caches from earlier HanaMesh releases continue to work.

Follow the current installation instructions for [Claude Code](https://market.hanamesh.com/en/docs/connect/claude-code) or [Codex](https://market.hanamesh.com/en/docs/connect/codex) and install `hanamesh@hanamesh`. After installation, use `hanamesh_status` to check local collection, consent and binding status. Review the host's permission prompt before enabling its hooks.

The plugin records minimal call metadata locally. Upload begins after you consent and bind the device on the HanaMesh website. The default service is `https://api.hanamesh.com` and the website is `https://market.hanamesh.com`.

## Release evidence

- Usage materialization source `c0fc64bdf80292d199249945299ef7582b933ee1` and Core npm archive SHA-256 `9bcedeb3d1d2b1d0210e7d7349d1caca873ba00c331d9826eb9528f3b147ee55`.
- Materialized plugin archive SHA-256 `f5b4c9782001314ce26cf6d9a12dafa653d370e72589e7214ade4d70700fa158`.
- Payload SHA-256 `21ff65bbdc5b81f4ba5a8fa23f589b747164dde0b37a1be9df8f001f183de9f2`. The complete file inventory is in [suite-receipt.json](plugins/hanamesh/suite-receipt.json).
