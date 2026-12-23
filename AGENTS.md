# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **This is a variant package.** The Makefile overrides `TARGETS`/`ARCHES` with `<variant>-<arch>` leaf rules that recurse into `s9pk.mk` with `VARIANT` set, producing `ollama_<variant>_<arch>.s9pk`; `VARIANT` (default `generic`) selects the image config in `startos/manifest/index.ts`. Adding a variant means touching both — a manifest entry alone builds nothing.
- **Don't rename `port` or `apiHostId` in `startos/utils.ts`.** `open-webui-startos` imports both through its `ollama-startos#next` dependency.
