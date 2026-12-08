# Corporate Doublespeak: Modern Peer Review Generator

**[Open the generator](https://deechilly.github.io/perf-review/)**

A standalone satire generator for the remote, hybrid, and allegedly AI-powered workplace. Choose a name, pronouns, and a role, then select two to five flaws and set the ambiguity level. The first traits selected appear in the executive summary, and every selected trait appears in the competency breakdown.

Use the hosted page, or download [index.html](index.html) and open it directly in your browser. GitHub Pages serves the file from the root of `main`. The sample is interactive on load. Generate a new appraisal, select any sentence or bullet to reroll that line, or use the controls to copy a link, copy as plain text, copy for Slack or Teams, or print and save as PDF.

Every generated review has a shareable URL. The query string records the settings and each random choice, so the link reproduces the review exactly, including rerolled lines. The address bar always shows the current review, and Back and Forward step through earlier ones. Links contain the employee name you entered.

The app runs entirely in one HTML file with embedded CSS, JavaScript, and original phrases. It requires no build step, server, external assets, or network connection. Employee information stays in your browser unless you share a review's link.

Instead of a framework, the page uses recent web-platform features, each as a progressive enhancement:

- The [View Transitions API](https://developer.mozilla.org/docs/Web/API/View_Transition_API) cascades a new review into place, block by block, and rolls a rerolled bullet like a slot-machine reel. Browsers without the API, and visitors who prefer reduced motion, see the update instantly.
- The [Popover API](https://developer.mozilla.org/docs/Web/API/Popover_API) and [CSS anchor positioning](https://developer.mozilla.org/docs/Web/CSS/CSS_anchor_positioning) attach the Slack and Teams menu to its button, with light dismiss and Escape handling built in. Without anchor positioning, the menu opens in the center of the screen.
- [`@starting-style`](https://developer.mozilla.org/docs/Web/CSS/@starting-style) animates the menu and status toast in with CSS alone.

The project takes inspiration from the classic Dilbert-era review generator. [Contemporary examples from September 2000](https://forums.beyondunreal.com/threads/have-a-review-on-yourself.25371/) and [a 2005 discussion](https://jeremy.zawodny.com/blog/archives/005609.html) document the original.
