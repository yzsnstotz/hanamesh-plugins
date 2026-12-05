# HanaMesh Agent 0.2.10

One HanaMesh plugin for Claude Code and Codex. The bundled Agent uses the normal Core 0.5.0 artifact and Usage 0.5.0 source. On macOS, verified Node 24.13.1 caches from earlier HanaMesh releases continue to work.

Follow the current installation instructions for [Claude Code](https://market.hanamesh.com/en/docs/connect/claude-code) or [Codex](https://market.hanamesh.com/en/docs/connect/codex) and install `hanamesh@hanamesh`. After installation, use `hanamesh_status` to check local collection, consent and binding status. Review the host's permission prompt before enabling its hooks.

The plugin records minimal call metadata locally. Upload begins after you consent and bind the device on the HanaMesh website. The default service is `https://api.hanamesh.com` and the website is `https://market.hanamesh.com`.

## Release evidence

- Usage materialization source `7590388df188a165072f705fe9af1afd67c6335b` and Core npm archive SHA-256 `c31a838f48911f0006b112d07ce34b089fad158c6fa8ccce7eed4e2b7aa80529`.
- Materialized plugin archive SHA-256 `1b17d254153aefe852f84fd2cc3480407f6be2c48f72176ea0c196ffa194dd2d`.
- Payload SHA-256 `201f1b69915f366093ff0c6a6ad0fd7656fdde9b7de16835caf36da374d319ef`. The complete file inventory is in [suite-receipt.json](plugins/hanamesh/suite-receipt.json).
