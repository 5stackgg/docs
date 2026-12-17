# Plain Servers

A plain server is a CS2 or CS:GO server with RCON on and **no 5Stack plugin**. There is
nothing to install on it: 5Stack runs the match over RCON and follows it through the
server's own log.

Use one when you can't install plugins, such as on a rented server, or when you need CS:GO.
If you can install the plugin, [do](./index.md#the-match-plugin): it does more.

## What works

| Works without the plugin | Needs the plugin |
| --- | --- |
| Map veto, ready-up and knife round | Demo upload, so no clips, highlights, replays or reviews |
| Technical pauses, tactical timeouts and round restore | Camera checks in game. Players can still share a camera on the match page |
| Roster check: anyone who isn't in the match is kicked | Names and team sides set by 5Stack in game |
| Live score, kill feed and player stats | Radar feed for Studio and the HUD, and instant replays |
| Best-of series, from the first map to the result | Money and economy stats |
| Wingman and Duel matches | In-game voice mutes and recordings, and seats for coaches |
| Discord feeds and the match page | Rush matches and Practice servers |

## Before you add it

The server needs:

- **RCON on**: start it with `-usercon` and `-ip 0.0.0.0`, and set an `rcon_password`.
- **Its game port open to your panel over TCP.** RCON uses the same port number as the game.
- **Outgoing HTTPS to your panel's API address**, such as `https://api.example.com`. The
  server sends its log there.
- **CS2 only:** `-allow_round_backup_files` in its launch options. Without it matches still
  play, but no round can be restored. See [Round backups](./index.md#round-backups).

You don't set up the log yourself. 5Stack points it at the panel when a match starts and
stops it when the match ends.

## Adding it

1. Open **Dedicated Servers** and create a server.
2. Under **Where it runs**, pick **Plain server, no plugin**.
3. Enter the host, **Game port**, **TV port** and the server's **RCON password**.
4. Under **What it plays**, keep **Ranked server** to use it for matches, then save.

The server's page shows **Connected** once 5Stack has reached it over RCON, which can take
a minute.

### CS:GO

Pick **CS:GO** under **What it plays**. A CS:GO server only gets a match when an organizer
picks it on the match page. It is never chosen automatically and matchmaking doesn't use it,
because players would need the other game installed.

## During a match

Players use chat. Each command also works with `!` or `/` in front.

| Command | What it does |
| --- | --- |
| `.ready` / `.unready` | Ready up, or take it back |
| `.stay` / `.switch` | Pick a side after winning the knife round |
| `.tech` | Pause at the end of the round. `.unpause` from both teams carries on |
| `.tac` | Tactical timeout |

Players join their own team. During warmup, they can't start until each lineup is on its own
side. Once the map is live, a player who joins the other team is kicked with a message and
can come straight back.

If a match is set to be readied up by its coaches, the captains do it here, as a plain server
has no coach seats.

Organizers have the same controls on the match page as for any other server: pause, resume,
force ready, skip the knife round and restore a round. Restoring a round from before half
time also moves both teams back to the sides they played it on.

While a match is on, 5Stack clears the server's password so players can join, and kicks
anyone who isn't in the match. If a lineup has an open seat, anyone can join and play for it.
5Stack puts your password back afterwards. GOTV stays as you set it. If it is on, it takes one
of the server's slots.

If the server crashes or restarts mid-map, 5Stack loads the map again and goes back to the
last round it has a backup of. Both teams type `.unpause` to carry on.

The rounds already played stay on that server, as 5Stack can't copy them off it. A match that
loses its server waits for it to be free again, and says so on the match page. On any other
server the map starts over. To let that happen, pick another server for the match, or disable
the old one.

## Moving to the plugin

Install the [match plugin](./index.md#the-match-plugin) with the config from the server's
page (**Show config**). Once the plugin connects, the server becomes a normal external server
by itself and everything in the right column turns on.

## If a match doesn't start

| What you see | Check |
| --- | --- |
| The server never shows **Connected** | The RCON password, `-usercon`, and that the panel can reach the game port over TCP |
| Players join, but `.ready` does nothing | The server can't reach your panel's API address over HTTPS, so its log never arrives |
| A round can't be restored on CS2 | `-allow_round_backup_files` is missing from the launch options |
| A player is kicked as they join | They aren't in either lineup of this match, or they are banned |
