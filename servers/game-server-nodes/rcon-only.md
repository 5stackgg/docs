# Running Without the Plugin

When a CS2 update breaks the 5Stack plugin, matches don't have to stop. Switch a
node, or every node, to **RCON only**: its servers boot with no plugin, and
5Stack runs their matches over RCON and the server's log, the same way it runs
a [plain server](/servers/dedicated-servers/plain-servers). Switch back once a
plugin release supports the new build.

## What runs without it

Only Ranked matches on CS2:

- the on-demand servers a node starts for a match,
- **Ranked Server** dedicated servers on a node.

These keep the plugin, whatever the switches say:

- practice servers, including the ones players
  [boot themselves](/features/practice-servers),
- Rush matches,
- matches played on one of your [game modes](/features/admin/game-modes).

Community servers and CS:GO servers aren't affected.

No plugin loads at all on a server without it: not the node's
[game plugins](./game-plugins) or [custom plugins](./custom-plugins) either.

## Turning it on

There are three switches. Any one of them is enough.

| Where                                                                 | Pick                                     | Covers      |
| --------------------------------------------------------------------- | ---------------------------------------- | ----------- |
| **Settings → Application → Servers**                                  | **RCON only** under **Plugin Runtime**   | Every node  |
| The node's inspector on **Game Server Nodes**, in its **CS2** section | **RCON only** in the **Plugin** dropdown | That node   |
| A dedicated server's form, with **Game Server Node** picked           | **RCON only** under **Runs with**        | That server |

To switch back, pick **SwiftlyS2** or **CounterStrikeSharp** in Settings,
**Use latest plugin version** or a version in the node's **Plugin** dropdown,
or **5Stack plugin** on the server. A server set to **5Stack plugin** still runs
RCON only while its node or the panel is set to it.

- **Settings:** while it is on, the servers that keep the plugin run the
  runtime you had picked before.
- **Node:** a pinned plugin version is set aside while it is on, since an old
  release may load the plugin anyway. Its servers boot from the latest release
  of the runtime instead.
- **Server:** **RCON only** makes the server a **Ranked Server**, and it can't
  be changed while a match is on the server. CS:GO servers don't get the row.

## When it takes effect

- Free dedicated servers boot again in the new mode within a minute.
- A dedicated server holding a match keeps going as it is. It boots again once
  the match ends and its demo is sent.
- On-demand servers start in the new mode from their next match.

5Stack checks every minute for servers that still run the old way, and tries
again. If a server fails to boot 3 times in a row after a switch, administrators
get a **Dedicated Server Failed to Boot** alert, in the panel and on the Discord
support webhook, with a **View Server** link. The alert clears once the server
boots.

## What works

| Works without the plugin                                           | Needs the plugin                                                   |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| Map veto, ready-up and knife round                                 | Camera checks in game                                              |
| Technical pauses, tactical timeouts and round restore              | Player names set by 5Stack, and players put on their team for them |
| Roster check: anyone who isn't in the match is kicked              | Radar feed for Studio and the HUD, and instant replays             |
| Live score, kill feed and player stats                             | In-game voice mutes and recordings, and seats for coaches          |
| Demo recording and upload, so clips, highlights and reviews        | A Steam relay address                                              |
| Best-of series, Wingman and Duel, Discord feeds and the match page | Rush matches, practice servers and game modes                      |

Players use chat commands such as `.ready`, `.tech` and `.tac`, as on a plain
server. See [During a match](/servers/dedicated-servers/plain-servers#during-a-match).

### Demos

Unlike a plain server, a node server without the plugin still has demos. 5Stack
records each map with GOTV from the moment it goes live, keeps recording for the
match's GOTV delay after it ends, and the node uploads the demo. If the node
can't make the demo's folder, the map plays on without one.

### Round backups

Restoring a round while a map is live works from the
[Rounds tab](/features/matches#restoring-a-round). The round backups stay inside
the server, though, and aren't sent to the panel:

- If the server goes down mid-map, the rounds played go with it. The match
  doesn't wait for that server to come back.
- After the match, **The last round has to be played again** in
  **Fix a Problem** can't be used: it says the start of the last round wasn't
  saved.

### Steam relay

The plugin is what gets a server its relay address. In a region with
**Use Steam Relay** on, a server without it gets none, so players connect to
the node's own address and port. See
[Steam Datagram Relay](/servers/steam-relay).
