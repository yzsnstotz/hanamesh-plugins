# HanaMesh Agent 0.2.9

One HanaMesh plugin for Claude Code and Codex. The bundled Agent uses the normal Core 0.4.0 artifact and Usage 0.4.1 source.

Follow the current installation instructions for [Claude Code](https://market.hanamesh.com/en/docs/connect/claude-code) or [Codex](https://market.hanamesh.com/en/docs/connect/codex) and install `hanamesh@hanamesh`. After installation, use `hanamesh_status` to check local collection, consent and binding status. Review the host's permission prompt before enabling its hooks.

The plugin records minimal call metadata locally. Upload begins after you consent and bind the device on the HanaMesh website. The default service is `https://api.hanamesh.com` and the website is `https://market.hanamesh.com`.

## Release evidence

- Usage materialization source `49acfd87c2e8d250a1adab9106b11d6c8843b227` and Core npm archive SHA-256 `f1abc757f073978d67405cf2932838b2b94324e7f0e1a7177f50e7444cfd4422`.
- Materialized plugin archive SHA-256 `cf4be2ebeb4083a130da2f8c0cbc0b8470588cb6b0ab18f7a806569453e28e75`.
- Payload SHA-256 `d29a9081f784c04aaaab3956bcd4b9cb9069713edc0c83c022d16e7ebc26bbff`. The complete file inventory is in [suite-receipt.json](plugins/hanamesh/suite-receipt.json).
