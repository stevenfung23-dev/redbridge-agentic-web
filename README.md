# RedBridge Studio — Open Agentic Web Site (`redbridge_gtm_network`)

[![Open Agentic Web MVP 0.3](https://img.shields.io/badge/Open_Agentic_Web-MVP_0.3_Conformant-10b981)](https://redbridgestudio.com/agent-manifest.json)
[![Live Site](https://img.shields.io/badge/Live_HTTPS-redbridgestudio.com-e5484d)](https://redbridgestudio.com/)
[![Tests](https://img.shields.io/badge/Tests-7%2F7_Passing-2563eb)](#verification--conformance)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b)](./LICENSE)

> **Live Open Agentic Website:** https://redbridgestudio.com/  
> **Published Agent Network:** https://redbridgestudio.com/redbridge_gtm_network  
> **Companion Chrome Extension (RedNote Pulse):** https://redbridgestudio.com/pulse/

**RedBridge Studio** is a production, static-hosted **Open Agentic Web** site built for overseas DTC brands exploring cross-border growth on **Xiaohongshu (RedNote)** and China social commerce. Built with a 4-agent **Neuro SAN HOCON** agent network (`redbridge_gtm_network`), the official browser runtime, **6 grounded DOM-mutating website actions**, explicit `<dialog>` user confirmation for irreversible actions, and a cross-origin read bridge (`bridge/action-bridge.html`).

---

## Architecture: 4-Agent Neuro SAN Network + 6 Live Site Actions

```mermaid
flowchart LR
    U[Visitor / External Agent] --> C[redbridge_concierge<br/>Front-Man Orchestrator]
    C --> M[mandarin_demand_analyst<br/>Search & Daigou Signal Audit]
    C --> S[rednote_ces_strategist<br/>CES & KOC Seeding Strategy]
    C --> P[gtm_pilot_planner<br/>ROI Calculator & Pilot Booking]

    M & S --> A1[generate_rednote_audit]
    P --> A2[calculate_gtm_roi]
    P --> A3[select_pilot_package]
    P --> A4["submit_audit_request<br/>(Native dialog confirmation)"]
    C & M & S & P --> R1[get_studio_catalog<br/>Public Bridge Read]
    C & M & S & P --> R2[list_sample_audits<br/>Public Bridge Read]
```

### Registered Website Actions (`site-actions.js`)
| Action | Effect | Bridge Shared | Description |
| --- | --- | --- | --- |
| `get_studio_catalog` | `read` | Public (`*`) | Returns verified service tiers, timelines, and deliverables |
| `list_sample_audits` | `read` | Public (`*`) | Filters and returns real 3-slide brand audit PDFs |
| `generate_rednote_audit` | `mutate` | Local only | Generates a category-specific RedNote demand brief in the live DOM |
| `calculate_gtm_roi` | `mutate` | Local only | Runs the interactive cross-border payback & ROI model in the live DOM |
| `select_pilot_package` | `mutate` | Local only | Highlights and selects a GTM pilot package in the pricing grid |
| `submit_audit_request` | `irreversible` | Local only | Requires explicit user confirmation via native `<dialog>` before submitting |

---

## Live Protocol Endpoints (HTTPS + CORS `*`)

- **Website Entry:** `https://redbridgestudio.com/`
- **Agent Manifest:** `https://redbridgestudio.com/agent-manifest.json`
- **Compiled Network:** `https://redbridgestudio.com/redbridge_gtm_network.network.json`
- **MCP Tool Descriptor:** `https://redbridgestudio.com/agent-mcp.json`
- **Discovery Well-Known:** `https://redbridgestudio.com/.well-known/nsdeploy.json`
- **Cross-Origin Action Bridge:** `https://redbridgestudio.com/bridge/action-bridge.html`

---

## Verification & Conformance

Requires Node.js v22+:

```bash
# Run automated unit & safety tests (7/7 passing)
node --test "tests/*.test.mjs"
```

Verified against the official Cognizant AI Lab `agentic-web` conformance suite:
- `build_network.mjs --check`: **0 errors, 0 warnings**
- `tests/*.test.mjs`: **7/7 passing** (Front-agent prompt payload: `9,479 chars <= 16,000` budget)
- Conformance Stage 1: **PASS** (`S1, M1–M5, L1, N1–N12, F1, R1, P1, P3, P4, P5, P6`)
- Live HTTPS + CORS headers: **HTTP/2 200** with `Access-Control-Allow-Origin: *` across all JSON, `.well-known/*`, `bridge/*`, and `runtime/*` routes.

---

## Author & Contact

Built by **Steven Fung** — [RedBridge Studio](https://redbridgestudio.com/)  
Contact: `hello@redbridgestudio.com` · `stevenfung23@gmail.com`
