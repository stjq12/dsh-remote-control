# Changelog

## 0.3.0

- Add compatibility with DSH `0.2.3-alpha.1` through `0.2.3-alpha.3` while keeping `0.2.2-rc.5` working.
- Capture the process launch credential from `webserver/entry-url` after synchronous dispatch, with the legacy `connection.authenticatedUrl` path retained for older releases.
- Make plugin-owned WebServer routes explicitly `anonymous` and keep owner/capability checks in the handlers; newer WebServer versions otherwise default to `required`.
- Use `connection.browserPeer` for the local relay after a valid page capability, with the legacy loopback launch-token path retained.
- Add `COMPATIBILITY.md`, compatibility unit tests, and the `test` script.
- Keep the bridge protocol and the plugin's native local/remote UI unchanged.

## 0.2.9

- Sidebar popup overlay and version display fixes.
