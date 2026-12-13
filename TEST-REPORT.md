# Local end-to-end test report

Date: 2026-12-13  
Plugin: `@stjq12/dsh-remote-control@0.3.0`

## Environment

| Target | DSH | Runtime |
|---|---|---|
| Latest prerelease | `0.2.3-alpha.3` | Node `24.22.3` (official tarball) |
| Previous release | `0.2.2-rc.5` | Desktop bundled Node `24.21.0` |

Both instances used isolated `DSH_HOME` directories and a separate test profile; the normal desktop profile was not touched.

## Local-only checks (latest DSH)

1. Host started with no plugin errors or warnings.
2. `Remote Control` appears in the sidebar.
3. Card opens and reports `v0.3.0`.
4. Local tab accepts a valid concrete IP and port above 1024.
5. Local listener reports `enabled: true`, `listening: true`.
6. Port `127.0.0.1:17431` is listening.
7. Bridge handshake with the correct token returns:
   `{"kind":"hello","protocol":1,"principal":"owner","streams":true}`.
8. Bridge handshake with an incorrect token returns HTTP 401.
9. Invalid local targets are rejected with HTTP 400:
   - wildcard `0.0.0.0`
   - hostname `example.local`
   - port `70000`
10. A port already in use returns HTTP 502 / `EADDRINUSE`; the switch returns to off. This is the current documented behavior, not a successful bind.
11. Local UI with no remote connection:
    - New Session works.
    - Right sidebar opens.
    - Workspace files / New terminal / More tools are shown.
12. Reloading the page while the local bridge is enabled keeps it enabled and listening.
13. Turning Local off returns `enabled: false`, `listening: false`, and closes the port.
14. Restarting DSH keeps the preset/port but starts with the switch off; the port is closed. This matches the existing lifetime semantics.
15. Remote switch remained `false` throughout the local-only test.

## Local-only checks (DSH 0.2.2-rc.5)

1. Host started with no plugin errors or warnings.
2. Card opens and reports `v0.3.0`.
3. Local switch accepts `127.0.0.1:17433` and listens.
4. Bridge with the correct token returns `hello` protocol 1.
5. Bridge with an incorrect token returns HTTP 401.
6. Local switch turns off and the port closes.

## Automated checks

```text
node --test
5 tests passed
```

Covered: entry-url token extraction, route admission policy, address/token normalization.

## Not covered

These require a real model account, a live conversation, or a controlled file scenario and were not part of this local-only run:

- approval and clarifying-question round trips;
- an actual file download through the remote download ticket;
- a deliberately dropped connection and automatic fallback notice;
- installing through the plugin market from a clean machine.

The remote screenshot test already exercised the remote page and right sidebar/file tree separately, but those results are not counted as local-only checks here.


## DSH 0.3.0-rc.1 verification

Environment: DSH `0.3.0-rc.1`, isolated profiles, plugin candidate `0.3.1`.

- Host started without a plugin compatibility warning.
- Sidebar row and plugin card appeared; card reported `v0.3.1`.
- Local switch enabled and reported a listening bridge.
- Remote page opened with the native DSH shell and the sidebar status dot.
- - `engines.dsh` range was widened to `>=0.2.1-rc.4 <0.4.0`; the running rc.1 was accepted by DSH.
- Stable DSH `0.3.0` is not yet published in the package registry, so a stable-version test is still pending.

This is a smoke/regression pass, not a full two-machine acceptance run.
