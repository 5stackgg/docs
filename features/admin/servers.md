# Servers & Regions

5Stack can host matches several ways and keeps your servers up to date for you,
all managed from the panel. For first-time setup of a node, see the
[Servers](/servers/) section; this page covers what admins do with servers
day to day.

## Server types

- **Game Server Nodes**: machines 5Stack manages directly to spin up **on-demand**
  game servers. The node list shows each node's load, CS2 build, capacity and
  region, and its inspector the hardware and status. See
  [Game Server Nodes](/servers/game-server-nodes/).
- **Dedicated Servers**: servers that stay up, either run by 5Stack on one of
  your nodes or external servers you connect with host/port and RCON
  credentials. Each is a **Ranked Server**, a **Practice Server**, a Valve preset
  (**Valve Modes**) or one of your game modes (**Custom Presets**). A
  [plain server](/servers/dedicated-servers/plain-servers) (**RCON only**) needs
  no plugin and can run CS:GO as well, but it is only ever a Ranked Server. See
  [Dedicated Servers on Game Server Nodes](/servers/game-server-nodes/dedicated-servers)
  and [Third-Party Dedicated Servers](/servers/dedicated-servers/).
- **Public Servers**: the page players use to find your community servers. See
  [below](#public-servers).

When a match is created, it can use a dedicated server or an on-demand server
in a chosen region.

## Community servers

Every dedicated server that is not Ranked or Practice is a
[community server](/servers/dedicated-servers/community-servers): it stays up
for open play instead of hosting matches. Each one gets:

- **One page for everyone.** Players see its address, a join button, its stats
  and its leaderboard. Staff get tabs for **Overview**, **Players** and
  **Console** (moderators and above), **Logs** (match organizers and above) and
  **Settings** (administrators).
- **A live roster** with kick and sanction actions, IPs, and the players seen in
  the last 24 hours or 7 days.
- **[Player Management](/servers/dedicated-servers/player-management)**: bans,
  mutes and gags enforced live in game by a 5Stack plugin. Built into servers on
  a node; one zip and one config file on an external server.
- **[Access lists](/servers/dedicated-servers/access)**: restrict a server to
  hand-picked players, a minimum role, or the members of an event while it is
  live. Everyone else does not see the server, and the plugin keeps them out if
  they connect anyway.
- **[Map rotation](/servers/dedicated-servers/map-rotation)**: an ordered or
  shuffled list of maps, with Steam Workshop collection import.
- **Per-server plugins**: switch any installed game plugin on or off for one
  server, and give it its own settings.
- **Stats and leaderboards**: players online, weekly players and hours, a
  seven-day activity chart, and a leaderboard by time or kills. Player profiles
  get a **Community** tab.

The settings are on the server's **Settings** tab, for administrators and the
server's [managers](#server-managers).

## Server managers

Let a player run one dedicated server without giving them a staff role, for
example a team's practice server. Open **Dedicated Servers**, pick the server,
then **Settings → Managers**, and add them by name. Only administrators can add
or remove managers.

The player gets a notice that opens the server. Managers get a **My Servers**
page in the navigation, under **Practice**, with the servers they manage and
nothing else.

| On a server they manage                                                                       | Manager                                                                |
| --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Turn it on and off                                                                            | Yes, except during a match or a move to another node                   |
| Name, type, game mode, max players, connect password, **GOTV**, **VAC Off**, **Load Metamod** | Yes, except during a match or a move. Never **Ranked Server**          |
| Map rotation and plugins                                                                      | Yes, except during a match                                             |
| Access list                                                                                   | Yes                                                                    |
| Files: edit, upload, download, delete                                                         | Yes, in that server's folder only                                      |
| Logs                                                                                          | Yes                                                                    |
| Console                                                                                       | Yes, except during someone else's practice session or tournament match |
| Kick a player                                                                                 | Yes, anyone below **Moderator**                                        |
| Join it while it is restricted                                                                | Always                                                                 |
| Ban, mute or gag, and see players' IPs                                                        | No                                                                     |
| RCON password, game, region, host and ports, logo                                             | No                                                                     |
| See who else manages it                                                                       | Yes                                                                    |
| Move or delete it, or change its managers                                                     | No                                                                     |

Changing a server to **Ranked Server** locks its managers out. The list is kept,
and they get back in when you pick another type. A manager you remove, or lock
out this way, loses the server at once, logs they have open included.

::: warning Only add people you trust
A plugin is code that runs on your game server node, next to your other servers.
Anyone who manages a server can upload one.
:::

A dedicated server reads the node's game files and node-wide plugins but can't
change them, and records demos into a folder of its own, so a plugin on it
can't reach another server's demos.

## Public Servers

**Public Servers** lists every enabled, connected community server, with its
map, game mode, player count and the viewer's ping to its region.

- The two top servers are featured in a large showcase. Administrators can pin
  a server there with **Feature on this page**; otherwise the busiest servers
  are featured.
- Up to 10 servers show as tiles. Past that they become a list with a mode
  filter and **Most players** / **Best ping** sorting.
- LAN servers get their own section, shown first (**On this LAN**) to players on
  the LAN.
- A restricted server is only listed for players it lets in.

Moderators get a **Manage** link on each server.

## Moving dedicated servers between nodes

A dedicated server on a node can be moved to another node with its files.
Progress shows on the server's page, the move can be canceled until it switches
over, and a failed move restores the server where it was. A server on a dead
node can be moved without its files. See
[Moving a server to another node](/servers/game-server-nodes/dedicated-servers#moving-a-server-to-another-node).

## Automatic CS2 updates & version pinning

By default, nodes **auto-update to the latest CS2 build** and the latest 5Stack
game-server plugin, there's nothing to babysit. When you need stability instead:

- **Pin a CS2 build** on a node to freeze it on a specific version; **unpin** to
  go back to always-latest.
- **Pin the plugin version** separately, so an older build keeps a plugin that
  supports it.
- A node whose build differs from its target is marked **Behind**, with an
  update button to bring it in line; **Install CS2** appears if CS2 isn't on
  the node yet.
- A failed update is marked **Update failed**, with its logs, and
  administrators are notified.
- **RCON only**: when a CS2 update breaks the plugin, a node's Ranked matches
  run without it, over RCON. Set it for every node, one node or one dedicated
  server. See [Running Without the Plugin](/servers/game-server-nodes/rcon-only).

Both pins are set in the **CS2** section of the node's inspector on the Game
Server Nodes page, whose table shows each node's build in its **CS2** column.
The **CS2 build** card at the top of the page shows the current version. See
[Managing Nodes](/servers/game-server-nodes/managing#cs2-on-a-node).

See [Version Pinning](/servers/game-server-nodes/version-pinning) for details.

## Match server controls

From a match's server tab, organizers and admins get hands-on control of the
match server:

- **RCON console**: send commands to the live server from the browser.
- **Live server logs**: watch the match server's console output.
- **Round restore**: the [Rounds tab](/features/matches#restoring-a-round)
  and **Restore Round**, also reached from
  [Fix a Problem](/features/matches#fix-a-problem).
- **Reboot** the server.

## File browser & plugins

Both game server nodes and dedicated servers have an **in-browser file manager**,
browse the file tree and **edit, rename, delete, upload, or download** files
(server configs, plugin files, and more) right from the panel, no SFTP needed.
**Download** is in a file's menu.

Game server nodes also support **custom plugins** dropped into a special folder, for
both the SwiftlyS2 and CounterStrikeSharp runtimes. See
[Game Plugin Runtimes](/servers/game-server-nodes/plugin-runtimes) and
[Custom Game Plugins](/servers/game-server-nodes/custom-plugins).

For plugins from the directory, you choose what should be installed and every
node installs it on its own. Each plugin's page has a settings form, a config
file editor and a list of the cvars it overrides. See
[Game Plugins](/servers/game-server-nodes/game-plugins), and
[Game Modes](/features/admin/game-modes) for choosing which ones a given match
or community server actually loads.

## Node operations

The node inspector, its warnings and one-click tuning, which match types each
node takes, removing CS2, and Kubernetes updates are covered in
[Managing Nodes](/servers/game-server-nodes/managing).

- **Accepting new servers**, in a node's controls: turned off, the node takes no
  new matches or practice servers, and the ones it is running keep going. The
  setting is kept while the node is offline, and applies when it reconnects.
- **Remove node** deletes the node and every server on it, dedicated servers
  included, after a confirm: "Remove this node? … This can't be undone." Shut
  the host down first: a host that is still running registers itself again.
  Files on its disk are left alone.

::: warning Remove node takes its dedicated servers with it
Move them to another node first.
:::

## Status notifications

Administrators are notified, in the panel and on the Discord support webhook,
when:

| Notification                           | When                                                                                                                                           |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Game Server Node Offline**           | A node has not checked in for 90 seconds, and was enabled for matches, GPU work or an enabled dedicated server                                 |
| **Game Server Node Online**            | It comes back, with how long it was down. Only after an Offline alert                                                                          |
| **Region Offline** / **Region Online** | Every node in a region is down, and when one comes back                                                                                        |
| **Dedicated Server Offline**           | A dedicated server running the match or practice plugin stops checking in                                                                      |
| **Dedicated Server RCON Error**        | A dedicated server's RCON can't be reached                                                                                                     |
| **Dedicated Server Failed to Boot**    | A dedicated server switched to or from [RCON only](/servers/game-server-nodes/rcon-only) failed to boot 3 times in a row. Clears once it boots |

Disabled servers are never reported, and a server that is restarting or being
rebuilt gets 5 minutes before it counts as down.

## Server tuning

- **CPU pinning**: give each server a full CPU core, and see how many servers
  each node fits with and without it ([CPU Pinning](/servers/cpu-pinning)).
- **Reserved disk space**: separate reservations (GB) for fresh and existing
  instances.

See also [CPU Governance](/servers/cpu-governance) and
[Low Latency Kernel](/servers/low-latency-kernel). On Ubuntu nodes the node
inspector can apply both for you; see
[Tuning a node](/servers/game-server-nodes/managing#tuning-a-node).

## Regions

Manage where servers run:

- Create, edit, and delete regions.
- Per region: **Use Steam Relay** (hide your real server IP, see
  [Steam Datagram Relay](/servers/steam-relay); CS:GO servers still show theirs) and
  **LAN** mode.
- A LAN region can run a [TeamSpeak server](/features/teamspeak) for its
  matches.
- See available vs. total servers per region at a glance.

A dedicated server on a node follows its node's region and address when they
change.

## Map pools

Curate the maps matches can use, auto-update pools to the official list, or
create and edit custom pools per format. See
[Matchmaking & Ranks](/features/admin/matchmaking#map-pools).
