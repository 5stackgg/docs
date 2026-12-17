# Administration Overview

Administrators get deep control over how a 5Stack instance behaves, from who can
do what, to matchmaking rules, branding, integrations, and the infrastructure
running underneath.

## Roles & access control

5Stack uses a role hierarchy. Each role includes the permissions of the ones
below it:

| Role | Typical use |
| --- | --- |
| **User** | Default for everyone who signs in |
| **Verified User** | Trusted players |
| **Streamer** | Can run broadcasts from the **Control Room** |
| **Moderator** | Can sanction players below their role, moderate chat and news comments, review a finished match's chat log, use RCON, and manage players on community servers |
| **Match Organizer** | Can run matches and access the organizers chat |
| **Tournament Organizer** | Can run tournaments |
| **Administrator** | Full access, including all settings |

Many features are gated by a **minimum role** rather than a hard admin-only
switch, for example a minimum role to stream, to spectate, to watch demos in
the browser (**Who can watch demos**, Verified User by default), to create
matches or tournaments, or to connect to password-protected dedicated servers. This lets
you open features up to trusted players without making them full admins. A few
areas are strictly **administrator-only**, such as branding, site-wide alerts,
the render queue, and GPU nodes.

Roles are assigned from a player's profile; see
[Roles & Players](/features/admin/roles-and-players).

## The Overview page

**Overview** (`/admin`), at the top of the admin pages, is an administrator's
home. It leads with a verdict, "{count} things need you" or **All clear**
("Nothing needs you right now."), and lists each problem worst first, such as
a node that's offline, a failed CS2 update, a Steam pool short of accounts for
the GPUs, a season that needs an ELO rebuild, or a plugin update. Under
**Everything else**, each area has a card with its one-line state and
**Open**: Seasons, Game Server Nodes, Dedicated Servers, GPU Nodes, Render
Queue, Metrics, Database, Alerts, Plugin Directory and App Settings.

The same count shows on the **Admin** side of the
[Play / Admin switch](/features/navigation#play-and-admin).

## Admin navigation

The **Admin** list in the [left navigation](/features/navigation#play-and-admin)
groups the admin pages. Each shows only to the roles that can open it.

| Group | Pages |
| --- | --- |
| _(top)_ | **Overview** |
| **Moderation** | **Matches**, **Players**, **[Bans](/features/moderation#recently-banned)**, **[Reports](/features/moderation#the-moderation-page)**, **Support Tickets** (all for moderators) |
| **Competition** | **Awards** (whoever can manage or grant awards), **[Seasons](/features/seasons)** (when seasons are on) |
| **Servers** | **Game Server Nodes**, **Dedicated Servers**, **[Practice Servers](/features/practice-servers#running-practice-servers)** (match organizers), **GPU Nodes**, **Regions** |
| **Media** | **[Studio](/features/live-streaming#control-room)** (streamers), **Media Server**, **Render Queue** |
| **Monitoring** | **Metrics**, **Logs**, **Audit Log**, **Database** |
| **Site** | **Alerts**, **Plugin Directory** (when game plugins are on), **App Settings** |

Pages without a role noted are for administrators. Two more admin pages are
reached from elsewhere: **CS2 builds** (`/game-server-nodes/builds`), the
history behind the CS2 build card on Game Server Nodes, and **Utility Drift**
(`/utility/drift`), what a map update did to the lineups already saved on it,
linked from its **Utility drift scans** notification. ⌘K
[search](/features/navigation#search) finds every page you can open.

## What admins can configure

- **[Roles & Players](/features/admin/roles-and-players)**: roles, the player
  directory, name approvals, and player maintenance jobs.
- **[Moderation & Sanctions](/features/moderation)**: sanctions, warnings, and
  the automatic sanctions for abandons, VAC bans and tournament no-shows.
- **[Matchmaking & Ranks](/features/admin/matchmaking)**: match types, Elo
  ranks, lineups, map pools, and per–game-type server configs.
- **[Branding & Theming](/features/admin/branding)**: name, logo, login page,
  and the color theme.
- **[Servers & Regions](/features/admin/servers)**: server types, automatic CS2
  updates and version pinning, match server controls, tuning, and regions.
- **[Game Modes](/features/admin/game-modes)**: the plugins, cvars and launch
  parameters that make a match play differently, and which modes are ranked.
- **[Integrations](/features/admin/integrations)**: Discord notifications,
  Twitch linking, match imports (Valve/FACEIT), Steam Presence, chat retention,
  attachments and GIFs, web push, and analytics.
- **[System & Monitoring](/features/admin/system)**: metrics, logs, database
  performance, backups, and the render queue.

The admin controls for [demo settings](/features/demos), [highlights](/features/highlights),
[streaming](/features/live-streaming), [player cameras](/features/player-cameras),
[voice chat](/features/voice-chat), and the
[utility library and practice servers](/features/utility-library) are covered on
those feature pages.

## Site-wide alerts

**Alerts** in the Administration menu posts temporary banners at the top of
every page for every visitor, for outages, maintenance and other notices. Each
alert has a **Severity** (**Info**, **Warning** or **Critical**), an optional
title and expiry, and can be made **Dismissible** or not. Messages can carry
links: write `[label](https://example.com)` or paste a bare URL.

::: tip Empty sections stay out of the navigation
On a fresh instance, **Tournaments**, **Events**, **News** and **Highlights**
don't appear in the navigation until there is something in them. Players who
can create tournaments, events or news posts still see those links, so the
first one can be added.
:::
