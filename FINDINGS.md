# Findings: CopilotKit docs, AWS Strands (TypeScript) + React

Open doc defects for https://docs.copilotkit.ai/strands-typescript (React pages, TypeScript tab only), found by following each page verbatim in this harness. **No page has been probed yet (owner hold before OpenAI calls): every entry below is read from the docs and the built harness, unconfirmed by probe.**

Stack: `@copilotkit/react-core` / `@copilotkit/runtime` / `@copilotkit/react-ui` 1.92.0 (npm latest), `@ag-ui/client` 1.0.5 (npm latest; the quickstart's install line pins 1.0.5 since 2026-12-14), Next.js 16.4.5, React 19.3.0 · `@strands-agents/sdk` 1.27.0, `@ag-ui/aws-strands` 1.0.3, `express` 5.3.0, `@modelcontextprotocol/sdk` 1.32.2 · Node 24.21.0, npm 11 · Microsoft Windows 11 Pro · docs snapshot 2026-12-10. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers

None confirmed (no probe run yet).

### [Adopt from A2UI](https://docs.copilotkit.ai/generative-ui/components/from-a2ui)
**#13 The flight card is not rendered.**
- **Result (team status document, 2026-12-02 alignment):** ❌. Status set from the team's document (Flow A2); the page is not filmed.
- **Result (team status document, 2026-12-09):** ✅. Status set from the team's document; the page is filmed (not probed).

### [Governed Action Approval UI](https://docs.copilotkit.ai/strands-typescript/human-in-the-loop/governed-actions)
**#14 Only a LangGraph Python implementation of the governed actions is provided.**
- **Result (team status document, 2026-12-02 alignment):** ❌. Status set from the team's document (Flow A2); the page is not filmed.

## Minor notes

- **#1** Frontend Tools: the step-1 `agent.ts` uses `createModel()` and `SYSTEM_PROMPT` without importing them, and `createModel` is never shown; the step-2 prompt tells the model to call `render_bar_chart`, while the page's own tool is `change_background` (unconfirmed: whether the agent still calls `change_background`).
- **#2** Components as Tools: the same `agent.ts` (`createModel` never shown or imported).
- **#3** The Code-tab agent backend (`src/agent/agent.ts`, `tools.ts`, `state.ts`, `reasoning-agent.ts`, `interrupt-agent.ts`) imports modules no page shows: `./model-factory`, `./header-forwarding.js`, `./lib/tool-impls`, `./todo-state-sync`, `../../shared-tools/todos`, and the `src/agent/server.ts` that mounts `/interrupt/`, `/reasoning/`, `/declarative-gen-ui/`, `/a2ui-fixed-schema/`, `/byoc-hashbrown/`, `/byoc-json-render/`, `/voice/`; `tools.ts` imports `openai`, which no install step adds.
- **#4** Shared State: the steps use `BoardStateStrandsAgent`, `formatPreferencesBlock`, `parseToolInput`, `ToolCallContext` / `StatePayload` and a `set_notes` tool that the page never shows (`BoardStateStrandsAgent` is shown nowhere in the docs).
- **#5** Dead link: Shared State, Render agent state in your app, Agent Read-Only Context and Sub-agents link to "State streaming" (`/strands-typescript/shared-state/streaming`), which redirects back to Shared State (no streaming section).
- **#6** Wrong-framework snippets: Dynamic Schema A2UI's "hand it a model" block is LangGraph Python (`ag_ui_langgraph`, `ChatOpenAI`); Governed Action Approval's only agent is LangGraph Python (`langgraph.types.interrupt`); Programmatic Control's "Resolving a LangGraph interrupt from a button" describes the LangGraph adapter.
- **#7** Pausing the Agent for Input / Headless Interrupts / Programmatic Control: `../_shared/interrupt-fallback-slots`, the useInterrupt demo's `./suggestions` and `_components/{card,button,badge}` are imported but never shown.
- **#8** Headless Threads: `server.ts` uses `agent` and `verifyAppSession` without defining them and registers the agent as `default`, while the quickstart provider targets `strands_agent`.
- **#9** Open, close, and feedback: `analytics` is used but never defined.
- **#10** Headless UI logs `[langgraph-python:headless-simple]` (wrong framework label).
- **#11** Snippets lean on pieces the page never defines: Slots (placeholder components), Markdown Rendering (`.my-link` / `.my-heading` styles), Open Generative UI (`VISUALIZATION_DESIGN_SKILL`), Surfaces (`Product` / `ProductRow`), Adopt from A2UI (`Airport` / `Arrow` renderers), WebMCP (`searchOrders`, `deleteOrder`), State and actions (`Cart`, `shopUI` split over several blocks).
- **#12** Next.js dev logs `require('node:crypto').randomUUID()` "unstable value in a Client Component" from the quickstart's `<CopilotKit>` provider (`app/providers.tsx`) on every route (seen in the dev log, no prompt sent).
