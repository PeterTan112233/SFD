# Structured Finance Agentic AI

An offline-capable, presentation-first interactive experience showing how an Agentic AI operating model can support Structured Finance workflows.

The experience connects:

- Structured Finance use cases: pool selection, deal modeling and rating analysis
- A lead agent and four specialized sub-agents
- A dedicated Large Language Model activation stage
- MCP-connected deal libraries and modeling engines
- Financial-engineer-authored Skills
- Governance Hooks and human-in-the-loop oversight
- Compliance, investor cash-flow and rating outputs

## Open the presentation

The self-contained deliverables are in [`outputs/`](outputs/):

- [`structured-finance-ai-experience.html`](outputs/structured-finance-ai-experience.html) — cinematic entrance page
- [`structured-finance-agentic-flow.html`](outputs/structured-finance-agentic-flow.html) — offline interactive workflow
- PNG versions of both pages for PowerPoint

Open the entrance HTML directly in a browser and select **Explore Agentic Workflow**. On the workflow page, click anywhere, use **Next**, or press Space / the arrow keys to advance through the reveal sequence.

## Local development

Requires Node.js 22.13 or later.

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Validation

```bash
npm test
```

The project uses embedded CSS and JavaScript for the presentation pages. The files in `outputs/` have no network, font, framework or runtime dependency.
