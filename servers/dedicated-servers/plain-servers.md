# Plain Servers

A plain server is a CS2 or CS:GO server with RCON on and **no 5Stack plugin**. There is
nothing to install on it: 5Stack runs the match over RCON and follows it through the
server's own log.

Use one when you can't install plugins, such as on a rented server, or when you need CS:GO.
If you can install the plugin, [do](./index.md#the-match-plugin): it does more.

Servers on your game server nodes can run the same way, for example when a CS2 update
breaks the plugin, and still record their demos. See
[Running Without the Plugin](/servers/game-server-nodes/rcon-only).

A plain server only plays 5Stack's matches, so it is always a **Ranked server**. Valve modes,
Practice servers and custom presets need the plugin.

## What works

| Works without the plugin | Needs the plugin |
| --- | --- |
| Map veto, ready-up and knife round | Demo upload, so no clips, highlights, replays or reviews |
| Technical pauses, tactical timeouts and round restore | Camera checks in game. Players can still share a camera on the match page |
| Roster check: anyone who isn't in the match is kicked | Player names set by 5Stack, and players put on their team for them |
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
  play, but no round can be restored, and a crash starts the map over. See
  [Round backups](./index.md#round-backups).

You don't set up the log yourself. 5Stack points it at the panel when a match starts and
stops it when the match ends.

## Adding it

1. Open **Dedicated Servers**, create a server and give it a **Server label**.
2. Under **Where it runs**, pick **External server**, then **RCON only** under **Runs with**.
3. Pick a **Region**, and enter the **Host**, **Game port**, **TV port** and the server's
   **RCON password**.
4. **What it plays** stays on **Ranked server**. Save.

The server's page shows **Connected** once 5Stack has reached it over RCON, which can take
a minute.

### CS:GO

Pick **CS:GO** under **Game**, at the top of the form. CS:GO matches use it by themselves,
while a CS2 match only goes on it when an organizer picks it on the match page. See
[CS:GO](./csgo) for matchmaking and for the Steam token it needs to take players over the
internet.

## During a match

Players use chat. Each command also works with `!` or `/` instead of the dot.

| Command | What it does |
| --- | --- |
| `.ready` / `.unready` | Ready up, or take it back |
| `.stay` / `.switch` | Pick a side after winning the knife round. The captain picks, or any player of the team if the captain isn't there |
| `.tech` | Pause at the end of the round. `.unpause` from both teams carries on |
| `.tac` | Tactical timeout |

Who can call a pause or a timeout follows the match's settings. If only coaches may, nobody
can on a plain server.

Players join their own team. During warmup, they can't start until each lineup is on its own
side. Once the map is live, a player who joins the other team is kicked with a message and
can come straight back.

If a match is set to be readied up by its coaches, the captains do it here, as a plain server
has no coach seats.

Organizers have the same controls on the match page as for any other server: pause, resume,
force ready, skip the knife round and restore a round. Restoring a round from before half
time also moves both teams back to the sides they played it on.

While a match is on, 5Stack clears the server's password so players can join, and kicks
anyone who isn't in the match, apart from staff and casters who come to watch. If a lineup has
an open seat, anyone can join and play for it. 5Stack puts your password back afterwards.

5Stack doesn't turn GOTV on or off, but it sets the GOTV delay to the match's. Keep your own
`tv_delay` in `server.cfg` so it comes back afterwards. If GOTV is on, it takes one of the
server's slots.

If the server crashes or restarts mid-map, 5Stack loads the map again and goes back to the
last round played. Both teams type `.unpause` to carry on. If the server has no backup of that
round, the map starts over. On CS2 that is always the case without `-allow_round_backup_files`.

The rounds already played stay on that server, as 5Stack can't copy them off it. A match that
loses its server waits for it to be free again, and tells its organizers so on the match page.
On any other server the map starts over. To let that happen, a match organizer can pick another
server, or an administrator can disable the old one.

## Moving to the plugin

This is for CS2 only, as there is no plugin for CS:GO. A plain server doesn't move onto the
plugin, so it is replaced by a new server:

1. Switch the plain server off with its **Enabled** switch, move any scheduled match that was
   put on it, and wait until no match is on it.
2. Create a new external server for the same machine and install the
   [match plugin](./index.md#the-match-plugin) with the config from its page (**Show config**).
   Once the plugin connects, everything in the right column turns on.
3. Delete the plain server.

## If a match doesn't start

| What you see | Check |
| --- | --- |
| The server never shows **Connected** | The RCON password, `-usercon`, and that the panel can reach the game port over TCP |
| Players join, but `.ready` does nothing | The server can't reach your panel's API address over HTTPS, so its log never arrives |
| A round can't be restored on CS2 | `-allow_round_backup_files` is missing from the launch options |
| A player is kicked as they join | They aren't in either lineup and aren't staff or a caster, or they are banned |
