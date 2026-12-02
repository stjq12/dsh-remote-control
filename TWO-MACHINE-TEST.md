# Two-machine acceptance test

This is the test set that proves the plugin works on the new DSH, not merely that the card opens. Run both machines on the same DSH version first: **0.2.3-alpha.3** + **Node 24.22.3** + plugin **0.3.0**. Use Tailscale, SSH, or WireGuard between the machines. Do not expose the bridge port to the public internet.

Use a disposable workspace on the controlled machine and a small text file whose hash you know.

## Roles

- **Host B**: the machine being controlled. Runs the voice/model/session workloads.
- **Controller A**: the machine you sit at. The DSH window must show B's native UI.

## P0 — must pass before deeper tests

1. Install the same plugin on both machines; fully quit and restart DSH.
2. Open `Remote Control` on both. The card must show `v0.3.0`.
3. On B, Local: choose a concrete IP and a port at 1024 or higher, turn the switch on, copy the token.
4. On A, Remote: enter B's address and token, turn the switch on. The page must reload into B's DSH.
5. On A, confirm the sidebar, session list, composer, model selector, and right-sidebar entry are present. This proves the native UI, not a login page or reduced panel.
6. On B, make a new session and rename it to a unique marker, e.g. `REMOTE-ACCEPT-01`. It must appear on A.
7. On A, send one short message to that session. The reply must stream into the same native conversation view.

Stop here if any P0 item fails; record the console error and the Host log.

## P1 — functional depth

### Agent Team / subagents

Yes, enable a small Agent Team on B. It is a good test because it exercises session status, subagent streams, task state, and the new alpha.3 client surface.

- Enable Team mode for one new session on B.
- Ask for two small independent deliverables, for example two short Markdown notes in the workspace.
- On A, open the Team/Timeline/task views and confirm:
  - both teammates appear;
  - task status changes stream without a page refresh;
  - both output files appear in the file tree;
  - the session can still be stopped from A.
- If Team mode is unavailable or too expensive, use one subagent task instead; do not skip the stream test.

### File types and previews

Create or copy these into B's workspace, then open them from A's right sidebar:

| Type | What to verify |
|---|---|
| `.md` with headings, a table, and a code block | Markdown preview, scrolling, long content |
| `.ts` or `.py` | Syntax highlighting and line numbers |
| `.png` / `.jpg` | Image preview and zoom/pan |
| `.pdf` | PDF preview, page navigation |
| `.docx` / `.xlsx` / `.pptx` | Office preview if the Office preview plugin is enabled; otherwise at least detection and download |
| `.zip` | Binary/unpreviewable state and download path |

If a type is unsupported by the installed DSH bundle, record that as a DSH limitation, not automatically a plugin failure.

### Downloads

1. Set B's Local file policy to `Workspace and specified directory` and choose the workspace.
2. From A, download a known text file and a small image. Compare SHA-256 with B's originals.
3. Try a path outside the allowed root; it must be denied.
4. Change the policy to `Off`; the remote download affordance must disappear.
5. Change the policy to `Home directory`; test one file inside home and one protected path. Do not use a broad root for daily use.

Downloading a `.md`, `.png`, `.pdf`, and a binary `.zip` gives better coverage than only one text file.

### Approval and question handling

Use a prompt that requires a permission approval, for example a shell command that needs elevated/external access. From A:

- the approval card must appear in the remote native UI;
- approving/denying it must affect the work on B;
- the result/stream must continue on A.

Then ask the agent to request a clarification before acting. Confirm the question appears and can be answered from A. This plugin's existing architecture answers approval/waterfall prompts on the remote side only; do not expect a second local popup.

### Reconnect and fallback

1. While A is connected, stop B's Local switch.
2. A should report the link failure and return to a usable local state rather than a blank/spinning window.
3. Turn B's Local switch back on and reconnect from A.
4. Reload A while connected; the remote view must come back.
5. Quit and restart B; reconnect from A and repeat one short session message.

### Restart and persistence

- Restart DSH on B after enabling Local. Record whether the switch is off (expected current behavior) and whether the last IP/port/preset remains.
- Restart A while Remote is on. Reconnect and verify the remote session list is still B's.

## P2 — security and cross-version

- Connect with a wrong token; B must reject the handshake (HTTP 401), not fall back silently.
- Rotate the token on B; existing A connections must stop working until A uses the new token.
- Confirm the bridge port is reachable only over the intended tunnel/interface.
- Optional cross-version test: one machine on `0.2.2-rc.5`, the other on `0.2.3-alpha.3`. Both directions should still work within the declared engine range.

## Evidence to record

For each pass/fail line, record:

- DSH version and Node version on both machines;
- plugin version shown in the card;
- a screenshot of the remote native session, not just the card;
- Host log/console errors (none expected);
- SHA-256 for downloaded files;
- whether the approval/question appeared on the remote side.

A run should not be called a full pass unless P0, the Team/subagent stream, at least three preview types, downloads, approval/question, and one reconnect/restart have all been exercised.
