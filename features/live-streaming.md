# Live Streaming

5Stack can broadcast a live match straight from the panel, rendered on a
[GPU node](/servers/gpu-nodes/), with observer control, broadcast HUDs, and a
public watch page. No OBS or third-party capture required.

## The Watch page

**Watch** is where viewers find the action. While matches are on, its nav item
carries a red count of matches that are live, in veto, or waiting for check-in
or a server. From the top:

1. **Match ticker**: every match as a strip of cells, filtered by **Show
   matches** (**All**, **Live**, **Upcoming**, **Results**). Live cells show the
   round and map; a match that's checking in, vetoing, or waiting for its server
   shows **About to go live** with its step and a progress bar; finished matches
   show the final score. A **You** badge marks your own matches. Click a cell
   with a stream to put it on the stage, or any other cell to open the match.
2. **Live streams**: a stage with one main screen and up to two **Other live
   streams** beside it, covering up to six live matches. A match that just ended
   keeps playing until its TV delay runs out. Under the screen: the match,
   **+N streams** to cycle through its other streams, **Watch** to keep it
   playing in the floating player, and **Open match**. The stage has
   **Full screen** and, for the game stream and Twitch, a volume slider.
3. **Highlights**: the top [plays](/features/highlights) of the day, week, or all
   time.
4. **Events**: a featured [event](/features/events) and up to two more, when
   events are enabled.
5. **Tournaments**: live, upcoming, and recently finished
   [tournaments](/features/tournaments), with registration right on the card.

Matches you're playing in or coaching never appear on the stage.

## Match streams

Each match can surface multiple streams. Besides 5Stack's own game stream, which
always comes first, organizers can add **Twitch**, **YouTube**, or **Kick**
channels, or any embeddable page, in the order they choose, from the match's
**Match Live Streams** tab.

On the match page, the stream sits beside the match while it's being played and
for ten minutes after. Hover it for:

- **Pin as floating overlay**: detach the stream into a floating, resizable
  player that follows you through the app, so a match keeps playing while you
  dig into stats, check another match, or sit on the Watch page.
- **Open in new window**: pop the match out into its own chromeless window to
  drag onto a second monitor (not on touch devices).
- **Stop stream**: stop watching. The player folds into a **Stream stopped** bar
  with a **Watch** button to start it again. This only affects you; the
  broadcast keeps running for everyone else.
- Volume, and full screen (`F`; `M` mutes).

### Players' Twitch POVs

When [Twitch is set up](/features/admin/integrations#twitch), players can link
their channel (see [Linked accounts](/features/social#linked-accounts)). While a
match is live and its server is online, any of its players streaming on a
linked channel in the Counter-Strike category show up in the match's stream
picker as **{name} POV**, after the organizer's streams, with their avatar and a
red dot. A POV plays in the match's player like any other Twitch stream, can be
pinned as the floating overlay, and drops out when the player stops streaming.

POVs keep the same rule as the game stream: nobody playing or coaching a live
match sees anyone's POV from it, and with **Require Sign-In to View Live
Streams** on, signed-out visitors see none. Practice sessions never show POVs.

### Match caption

When there's no picture yet, or the stream has ended, the player shows the match
instead of a black box: the tournament or match type, both teams and their
scores, and where the match is, the current map and round, **Map veto**,
**Waiting for check-in**, when it starts, or the final result. Under it, a
status line says what the player is doing: **Connecting to the stream**,
**Waiting for the stream**, **Reconnecting**, **Stream ended**, or **The stream
can't be reached** with **Try again**.

Players and coaches of the match see **Stream unavailable** instead: players
can't watch a match they're in.

### Scoreboard overlay

A scoreboard overlay shows the current map score plus per-player K/D/A, HS%,
damage, and ADR, and the results of every map in the series. It's always there
in the floating player and the pop-out window, and on the match page in full
screen. It has a compact mode for small windows.

### Face cams

If a match [requires player cameras](/features/player-cameras), the camera of the
player currently being spectated shows on the stream, with nothing for the
broadcaster to set up.

## Control Room

The **Control Room** is in **Studio** (left navigation → **Streaming**). It's the
broadcaster's control panel, for the **Streamer** role and above. It's laid out like a TV gallery:

- **Program** is what's on air, with its on-air clock. **Preview** has a
  monitor for every live, in-veto and waiting match; a match that can't go on
  air yet says why (veto in progress, players checking in, no free GPU).
- **Take** puts the picked preview on air: **Go live with {match}** starts a
  stream on a free GPU (about a minute), and **Switch to {match}** moves the
  running stream over in a few seconds. **More ways to start** holds **Start as
  TV (delayed)**.
- **Stop** asks first (**Stop broadcast** or **Keep streaming**), so a stray
  click can't kill a live broadcast. **Reconnect** reconnects the stream to the
  game server.
- **Spectator grid**: CT/T player slots; click a slot to spectate that player.
- **Auto-director** toggle for automatic spectator camera work, plus X-ray.
- **HUD**: pick the [broadcast HUD](#broadcast-huds) for this stream, hide or
  show it, **Swap sides (manual override)**, or **Refresh HUD (reload player
  images)**. It also shows how the HUD is doing: when a custom HUD failed and
  the built-in one took over, it says why, and it says when no HUD is showing on
  the stream, or when the HUD is drawn in software because the node has no GPU
  it can use.
- **Player webcams inside the spectator slots**, when the match requires them, so
  the box you read to pick a target is the box you click. See
  [Player Cameras](/features/player-cameras).
- **Capacity**: free GPUs and active streams, so you know what you can start.

### Instant replays for a live audience

For a show in front of a crowd, keep the match's **TV Delay** at 1 second or
more. At 0 the replay camera doesn't start. Replays play between rounds, so a
longer [**Freeze Time**](/features/matches#match-rules) leaves more room for
them.

## Broadcast HUDs

Live streams and [demo playback](/features/demo-playback) draw the same
broadcast HUD, picked from a library under **Settings → Application → Broadcast
HUDs**. Automatic and queued [highlights](/features/highlights) never have it,
and a clip you cut during playback doesn't either, except on a node that
can't capture the game directly and records the screen instead: there, the HUD
on screen is in the clip. 5Stack ships its own
HUD, the **5Stack HUD**, in two layouts: player cards down the sides, which is
the default, and player cards along the bottom. The game streamer draws it on
the GPU itself, with no browser. Admins can add more:

- **Import HUD**: drop in the `.zip` of a **5Stack HUD** file you made; see
  [Make a HUD](/advanced/game-streaming/make-a-hud). If it has a problem, the
  import says which file, line and column.
- **Web HUDs** from JTs Hud Manager, Lexogrine and OpenHud aren't supported yet.
  One with `hud.json` and `index.html` at its root or in one top-level folder
  still imports (up to 64 MB, with a name, author and version of up to 100
  letters and a description of up to 1,000) and stays in the library, marked
  **Not supported yet**, but it can't be made the default or picked for a
  stream, and the demo controls leave it out. Where one already is the default,
  streams and demo playback draw the built-in HUD in its place, and the Control
  Room says so.
- **HUD language**: the language the 5Stack HUD's words are in, on new streams
  and demos.
- **Set HUD page**: link the HUD's page, and its
  preview image becomes the HUD's preview.
- **Make default** picks the HUD every new stream and demo playback starts
  with. Streamers can still switch per stream from the Control Room.

### Themes, your logo and sponsors

The 5Stack HUD and every [Studio](#control-room) scene share one look. Set the
panel's under **Settings → Application → Broadcast HUDs**:

- **Overlay themes**: six are built in (**5Stack**, **Classic**, **Graphite**,
  **Paper**, **Arena** and **Ice**). **New Theme** makes your own: seven colors,
  a font, how round the corners are and how see-through the panels are, with the
  in-game HUD and the Studio scoreboard drawn beside it as you change them.
  **Make default** picks the one the whole panel uses. A built-in theme stays as
  it is: saving a changed one makes a new theme.
- **Logo & sponsors**: your own logo, and up to 12 sponsors next to 5Stack. Each
  has its own wording, such as "Presented by" or "Powered by", or none. Left
  alone, the wording follows the HUD's language.

Sponsors show in one of three layouts:

| Layout           | What viewers see                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------- |
| **Main sponsor** | The first sponsor always shows. The others are partners: they take turns beside it, or stand side by side in a row. |
| **Take turns**   | Your logo and every sponsor, one at a time.                                                                         |
| **Side by side** | Your logo stays, with the sponsors beside it. Warmup and the Studio scenes show up to five in a row.                |

**More options** has how long each one stays and which screens show sponsors.
5Stack is a sponsor until you turn it off with the switch in its row.

A tournament can have a look of its own under **Manage tournament → Broadcast
look**: it starts from the panel's and can change the theme, the name on the
HUD, the logo, the accent and the sponsors, and show the score in each team's
color, taken from its logo. **Use Panel Default** goes back. Organizers set
their own tournament's, admins any.

Studio scenes change at once. A stream that is running takes a new look when the
next round starts. An imported HUD keeps its own colors and font; a 5Stack HUD
file can show the sponsors itself, see
[Make a HUD](/advanced/game-streaming/make-a-hud#the-data).

### When a HUD can't draw

- A 5Stack HUD file that leaves out a part, such as the scoreboard, the player
  cards, the radar or the bomb timer, gets the built-in one in its place. Name
  the part under `hide` in its `hud.json` to keep it off the screen.
- A custom HUD that fails is replaced by the built-in HUD on the next frame,
  and tried again once. The Control Room says why. It fails when it doesn't load
  within 15 seconds or can't be read, when drawing it goes wrong, or when a
  frame takes it too long.
- If the HUD stops or hangs, the stream keeps going: the HUD clears after 2
  seconds and comes back with its scores, damage and swapped sides.
- On a map with no radar image, the radar shows the players' dots only. A
  player with no roster photo shows their profile picture (the one they set on
  5Stack, or else their Steam avatar), and one with neither shows their team's
  logo. A missing logo shows initials.
- On a node with no GPU the HUD can use, it is drawn in software at 10 frames
  a second, and the Control Room says so.
- The kill feed is CS2's own.

## How streams reach viewers

Streams play over WebRTC for very low latency. If a browser can't connect that
way, the player falls back to HLS, a few seconds behind.

## Admin controls

Under **Settings → Application → Streaming**:

- **Minimum Role Allowed to Connect to TV (Delayed)**: who can connect to the
  delayed TV broadcast. The broadcast delay applies, so it's safe for casters
  and audiences.
- **Minimum Role Allowed to Spectate (No Delay)**: real-time spectating connects
  directly to the game server with no delay. Restrict this to trusted roles to
  prevent ghosting.
- **Require Sign-In to View Live Streams** (on by default): hide live game
  streams from signed-out visitors, so every viewer is an identifiable account.
  With it on, players and coaches of a live match are also refused its stream,
  which closes the most obvious ghosting route.
- **Live Stream Codec**, now under **Settings → Application → Video Encoding**:
  **H.264 (recommended)** plays with the lowest latency in every browser.
  **H.265 / HEVC** is about 30% smaller at the same quality, but only Safari 17+
  plays it at low latency; other browsers fall back to HLS. If the GPU can't
  encode H.265, the stream uses H.264.
- **Playcast**: spectators connect through a relay instead of the game server,
  so more people can watch with less load on the match server. With Playcast
  on, an **Edge relay (Cloudflare)** status shows whether the relay is working.
  See [Playcast Edge Relay](/advanced/playcast-edge-relay).

Live streaming renders on a [GPU node](/servers/gpu-nodes/); make sure at least one
node has streaming enabled and a Steam account available in the pool. To add
one, see [Adding a GPU node](/servers/gpu-nodes/#adding-a-gpu-node). For the
playback domain and ports, see [Game Streaming](/advanced/game-streaming/).
