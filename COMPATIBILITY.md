# Compatibility

## Tested DSH releases

| DSH | Node | Plugin | Status |
|---|---|---|---|
| `0.2.2-rc.5` | 24.9+ | `0.3.1` | Smoke-tested: Host loads and card opens; legacy launch-token fallback retained |
| `0.2.3-alpha.3` | 24.22.3+ | `0.3.0` | Tested: Host loads, card opens, local/remote switches, right sidebar, startup launch-token capture |
| `0.3.0-rc.1` | 24.22.3+ | `0.3.1` | Smoke-tested: Host load, card, local bridge, remote page |

`0.2.3-alpha.1` and `alpha.2` are also inside the manifest range. `alpha.2` mainly raises the Node floor; `alpha.3` adds React 19 and client-package loading changes.

The `0.3.0-rc.1` engine range is now `<0.4.0`; the previous `<0.3.0` would reject the final 0.3.0 release. A stable 0.3.0 test remains required before calling it fully supported.

## What changed in DSH 0.2.3

- `connection.authenticatedUrl` is gone. The plugin now captures the launch credential from the `webserver/entry-url` event, after the synchronous event dispatch has let every provider append its entry. It keeps the old `authenticatedUrl` path for older releases.
- Newer WebServer routes default to `required` admission. The plugin's routes are explicitly `anonymous` and authenticate inside the handler with the owner Cookie or the per-process page capability. This also keeps the desktop shell path working.
- New Connection releases expose `connection.browserPeer`. The local relay uses it after the page capability has already been accepted, so a desktop page does not need a browser Cookie for local HTTP.
- React 19 and the dynamic `ui-slots`, `ui-primitives`, and `ui-dockkit` packages are used by the Web client. The plugin still loads React from the shared module table and has no React 18-only APIs.
- The plugin does not read `uiSession.sessionStatus`, so the session-status package move needs no injection change.

## Boundaries

- The bridge remains plaintext `ws://` + bearer token. DSH's transport compression or its own remote-login feature does not make the bridge TLS. Use Tailscale, SSH, WireGuard, or another encrypted tunnel.
- The plugin's bridge is not DSH's browser remote-login: that built-in feature signs another browser into the same Host; this plugin connects one Host's DSH window to another Host.
- No remote upload. RPC results are capped at 64 MB; ordinary downloads use 256 KB chunks.
- The test matrix covers the core Host/Client surface, not every connector, Office preview, or experimental DSH bundle.

The local test results are recorded in [TEST-REPORT.md](./TEST-REPORT.md).

## Reproduce

```bash
node --test
```

For an end-to-end check, install the same checkout into two isolated DSH profiles, enable Local on one, enable Remote on the other, and verify a page reload, a conversation send/stop, and a file preview/download.
