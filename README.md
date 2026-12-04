# HanaMesh Agent 0.2.9

One HanaMesh plugin for Claude Code and Codex. The bundled Agent uses the normal Core 0.4.0 artifact and Usage 0.4.1 source. On macOS, verified Node 24.13.1 caches from earlier HanaMesh releases continue to work.

Follow the current installation instructions for [Claude Code](https://market.hanamesh.com/en/docs/connect/claude-code) or [Codex](https://market.hanamesh.com/en/docs/connect/codex) and install `hanamesh@hanamesh`. After installation, use `hanamesh_status` to check local collection, consent and binding status. Review the host's permission prompt before enabling its hooks.

The plugin records minimal call metadata locally. Upload begins after you consent and bind the device on the HanaMesh website. The default service is `https://api.hanamesh.com` and the website is `https://market.hanamesh.com`.

## Release evidence

- Usage materialization source `2ed529ada6dab87f592ea67273b3ba4c2327660e` and Core npm archive SHA-256 `f1abc757f073978d67405cf2932838b2b94324e7f0e1a7177f50e7444cfd4422`.
- Materialized plugin archive SHA-256 `1c9f6e1566803133d4245d21f5d5eb5dfddd5b556e1a0aa3526b82ef6f8f34ff`.
- Payload SHA-256 `7b9e9116cc2409fc07af1fbbd254cbe802a9b27e470059b0e2ef3d38e86f71e2`. The complete file inventory is in [suite-receipt.json](plugins/hanamesh/suite-receipt.json).
