# Verification — pending execution
Automated tests included: approval/cancel, stale proposal, concurrent confirmation. Not run against MongoDB here.
Manual checklist (record pass/fail and Android version/device):
- Voice English request; editable transcript before sending.
- Deny microphone permission; text still works.
- Empty recording; no crash; retry.
- Prepare order, background/foreground, reopen; proposal preserved.
- Vegetarian <=200 selects m4 at 160; make m4 unavailable before confirm; m1 at 180 requires fresh approval.
- Missing budget/diet asks follow-up; unsupported real purchase rejected.
- Cancel creates no order; retry confirm returns same order.
- Disconnect network, reconnect and retry; history persists after server restart.
- Maps opens demo destination; missing handler falls back to HTTPS; no duplicate order.
- Export nonempty run trace; no secrets or raw audio.
Demo video 3–5 min: voice, proposal, confirm, changed availability, Maps, persistent history. Submit APK, source, README, video, trace, engineering note and actual verification results to info@lynky.tech, subject Mobile Developer Assessment - Your Name, within agreed 24h window.
