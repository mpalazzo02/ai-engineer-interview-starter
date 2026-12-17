# Candidate Brief

Candidate brief — mid-to-senior level

The session has a 20-minute practical and 40 minutes of system design for an AI-assisted marketing-page application. No Figma or framework knowledge is required.

For the system design discussion, see the [example marketing brief](EXAMPLE_BRIEF.md) for a concrete illustration of the input.

## Part 1: choose and build a small feature

**Time: 20 minutes. Use your own coding setup.** Your usual editor, AI assistants, coding agents, documentation, and other development tools are welcome. Share your working screen and explain the important decisions.

A marketing team uses this small working application to try different versions of product-page copy. Explore the starter app in [Practical Starter](README.md) and the ideas in [Feature Backlog](BACKLOG.md). Choose a feature that you think offers useful value within the time available.

Explain why you chose it, the scope you intend to deliver, and your definition of done. Implement a useful first version, demonstrate it, and show how you checked it. You can clarify the product need with the interviewer. Explain limitations or unfinished work.

The backlog contains ideas, without effort estimates or implementation guidance. There is no prescribed feature choice. We assess prioritisation, scope, implementation understanding, verification, and ownership of the result.

### Timing

- 3 minutes to inspect the app, choose an idea, and explain your plan.
- 12 minutes to implement a small useful version.
- 5 minutes to demonstrate, verify, and discuss the result.

The starter uses Next.js, TypeScript, shadcn/ui, and a simulated AI response. Install dependencies before the interview; no API keys are needed. Complete setup before the clock starts; agree an alternative stack beforehand if needed.

## Part 2: design the marketing-page application

**Time: 40 minutes.** Use a diagram, document, or other tools you are comfortable with, including AI. Explain your design and how it responds to follow-up scenarios; no implementation is required.

### The product

A marketing team creates landing pages for consumer electronics. Today, a marketer supplies a brief and approved product information, a designer creates a draft, and reviewers request changes.

Design a web application that lets the team:

- Submit a brief and choose approved product information and assets.
- Generate a first draft with headings, body text, images, and calls to action.
- Preview the draft and edit it manually.
- Request changes in natural language, such as “make the hero shorter and emphasise battery life.”
- Review proposed changes and approve an export into the existing publishing process.

### Starting assumptions

The pilot supports 50 marketers and approximately 200 generated drafts per day. Users need prompt feedback and should be able to leave and return while generation runs. Failures should preserve their saved work.

Use a structured page document and a preview renderer. A freeform graphics editor is outside scope. Users already have company accounts; explain how your application controls access to its own work. Public publishing is outside scope.

### The discussion

Start by clarifying the workflow and first-release scope. Trace a request from the browser through the backend and AI workflow to an editable result. Explain what is stored, how the user learns about progress and errors, and how natural-language revisions are handled.

The interviewer will introduce a failure scenario and discuss how you would evaluate generated content and operate the pilot. Explain your tradeoffs and what you would defer. You may change your design as new constraints emerge.

We assess the coherence of the full system, your handling of AI behaviour and application state, and your ability to justify decisions.
