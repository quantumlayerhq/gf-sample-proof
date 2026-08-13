# gf-sample-proof

Minimal public sample app for QuantumDeploy greenfield **proof runs**.

- Listens on **:8080** (not 3000) — a successful deploy on 8080 proves repo
  detection threads the real port into the deploy (Deploy Build Board, P1).
- `GET /api/health` → `{"status":"ok",...}` (the platform's expected probe).
- Demo deploys of this repo are ephemeral: the TTL reaper destroys them (P3).
