# Project Pineapple site: working rules for Claude sessions

The README covers the stack, routes, design rules and deploy. This file is how sessions work here.

## Build with cheaper models, then review (Adam's standing instruction, 2026-12-10)

Where it makes sense, the session acts as the PM: it delegates the build to a cheaper model (a subagent
on Sonnet or Haiku), then reviews the result itself before anything is committed or shown to Adam.

- Delegate work that is well specified and checkable: image capture and cropping, wiring a component
  or section to a written spec, overflow and regression sweeps across pages and widths, copy consistency
  scans, README and table updates.
- Keep in the main session: copy and positioning, design decisions, anything touching tracking (GTM,
  Cal.com, the booking redirect) or what goes live, and edits small enough that writing the brief costs
  more than doing them.
- Brief like a peer: goal, files, exact copy when there is copy, house rules, how to verify, and what not
  to touch. Subagents do not commit, push, merge or open PRs.
- Review before shipping: read the diff, look at the screenshots, rerun `npx astro check` and the build.
  A subagent's report is a claim, not proof.

## Standing rules

- Nothing goes live (merge to `main`) without Adam's explicit go-ahead for that change.
- Google Tag Manager container is `GTM-TS5QXJ88`. Never create or switch containers or tracking properties.
- Product screenshots are demo data ("Example Home Co.") and every caption says so. Illustrative charts
  are captioned as not client data. Never invent client results.
- No em dashes in copy. No shadows. Adam's phone number stays off the site.
