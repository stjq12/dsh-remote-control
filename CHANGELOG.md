# Changelog

## 0.3.1

- Test DSH `0.3.0-rc.1` with the current Host/Client compatibility layer: Host load, plugin card, local bridge, remote page, and client slots.
- Widen `engines.dsh` to `<0.4.0` so the 0.3.x stable line can load the plugin after validation; 0.2.x remains supported.
- Keep the 0.3.0 compatibility fixes unchanged.

## 0.3.0

- Add compatibility with DSH `0.2.3-alpha.1` through `0.2.3-alpha.3` while keeping `0.2.2-rc.5` working.
- Capture the process launch credential from `webserver/entry-url` after synchronous dispatch, with the legacy `connection.authenticatedUrl` path retained for older releases.
- Make plugin-owned WebServer routes explicitly `anonymous` and keep owner/capability checks in the handlers; newer WebServer versions otherwise default to `required`.
- Use `connection.browserPeer` for the local relay after a valid page capability, with the legacy loopback launch-token path retained.
- Add `COMPATIBILITY.md`, compatibility unit tests, and the `test` script.
- Keep the bridge protocol and the plugin's native local/remote UI unchanged.

## 0.2.9

- Sidebar popup overlay and version display fixes.
