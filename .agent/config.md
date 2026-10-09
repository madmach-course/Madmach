# Agent config

**Tracker:** none. Work is published as markdown under `.agent/plans/`.

## Triage labels

| Role | State in this repo |
|---|---|
| `needs-triage` | `needs-triage` |
| `needs-info` | `needs-info` |
| `ready-for-agent` | `ready-for-agent` |
| `ready-for-human` | `ready-for-human` |
| `wontfix` | `wontfix` |

There are no labels to apply, so a role is carried by the `Status:` line at the
top of the file, using the string in the right-hand column.

## Operations

- **Publish a spec** — `.agent/plans/<slug>.md`.
- **Publish tickets** — `.agent/plans/<slug>/NN-<slug>.md`, numbered from `01`,
  one ticket per file.
- **Fetch a ticket** — read the file at the path given. The user normally passes
  the path or the number.
- **Comment** — append under a `## Comments` heading at the bottom of the file.
- **State** — the `Status:` line near the top.

## Map operations

Used by `/wayfinder`, whose `MAP-FORMAT.md` defines what each operation means.

- **Map** — `.agent/plans/<effort-slug>/map.md`.
- **Ticket** — `.agent/plans/<effort-slug>/NN-<slug>.md`, numbered from `01`. A
  `Type:` line carries the ticket type; the `Status:` line carries `open`,
  `claimed` or `resolved`.
- **Blocked by** — a `Blocked by: NN, NN` line near the top, or
  `Blocked by: none`. A ticket is unblocked once every ticket it names reads
  `Status: resolved`.
- **Ready** — scan the directory for tickets that are open, unblocked and
  unclaimed. Lowest number wins.
- **Claim** — set `Status: claimed` and save, before any work.
- **Resolve** — append the `## Answer`, set `Status: resolved`, then append the
  gist and link to `map.md` under **Decisions so far**.
