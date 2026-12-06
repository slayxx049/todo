# Microsoft To Do — web replica checkpoint

This repository contains an initial browser-based replication checkpoint.

## Current implementation

- Three-column desktop workspace with navigation, task list, and task details.
- Smart-list navigation: My Day, Important, Planned, Assigned to me, Flagged email, and Tasks.
- Local custom lists.
- Create, complete, select, mark important, edit, and delete tasks.
- Task notes, due dates, and reminder date/time fields.
- Completed-task section, search, and basic sorting.
- Responsive navigation for smaller screens.
- Browser-local persistence using localStorage. No account or server-side sync.

## Run

Open index.html in a modern browser, or serve the repository root with any static web server.

## Hosting

A GitHub Actions workflow in .github/workflows/deploy.yml publishes the repository root to GitHub Pages on pushes to main.

In GitHub, open Settings → Pages → Build and deployment and set Source to GitHub Actions.

Expected site address: https://slayxx049.github.io/todo/

## Fidelity status

This is not yet a verified, exact copy of the Microsoft To Do web workspace. The public to-do.live.com entry page is visible without signing in, but its task workspace redirects to Microsoft sign-in. The existing screenshots in this repository document the installed desktop app (version 2.179.8901.0), not the authenticated web workspace. They remain as reference material; web-specific layout and behaviour must be verified before declaring the ditto-copy checkpoint complete.

No redesign/customisation phase has started.