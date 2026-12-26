# Play & Matchmaking

::: warning LAN only in Community Edition
On a [Community Edition](/community-edition#matchmaking-on-a-lan) panel,
matchmaking is for LANs only: players can queue when they're on the same network
as a game server in one of its LAN regions. Online, they play through
[the 5Stack queue](#the-5stack-queue-on-other-panels) or
[draft rooms](/features/draft-lobbies).
:::

## The 5Stack queue on other panels

On a panel that isn't 5stack.gg, the Play page can have a **5Stack** tab: the
5stack.gg queue, with everyone who plays there. A panel with its own queue has a
second tab for it.

1. Press **Sign in with 5Stack**. A small 5stack.gg window opens. Sign in through
   Steam if it asks, then press **Continue**. The panel never gets your sign-in.
2. Pick a mode and press **Find Match**. You can open the panel's other pages
   while it searches.
3. Accept the ready check. The match opens on 5stack.gg.

**In a party?** The leader presses **Bring your party**. Everyone else opens the
Play page, signs in, and presses **Join**. The leader sees who is still missing.

You're in one search at a time, so starting a 5Stack search ends one in the
panel's own queue.

If the browser blocks the window, allow pop-ups for the panel, or play on
[5stack.gg](https://5stack.gg/play).

## The Play page

**Play** is the one page for getting into a game. It is built around a single
mode picker and a **Find Match** button, with everything else you can join
underneath it:

| Section               | What it holds                                                                                                                                                  |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Matchmaking**       | The mode picker, where you'll play, your party, and **Find Match**.                                                                                            |
| **Your Schedule**     | Your live and upcoming matches and the tournaments you're registered for.                                                                                      |
| **More ways to play** | CS:GO 5v5 when an admin has turned it on, draft rooms, an open tournament, public servers, and a practice server. On 5stack.gg, league signups and scrims too. |

A section with nothing to show is left out.

## Matchmaking

### Pick a mode

Every mode an admin has enabled appears as a tile. Each tile shows the format,
how many players are already searching for it, and how many seats your party
takes. Its info icon shows the mode's matchmaking map pool on hover or tap,
without picking the mode.

| Mode            | Format | Notes                                                               |
| --------------- | ------ | ------------------------------------------------------------------- |
| **Competitive** | 5v5    | The standard match.                                                 |
| **Wingman**     | 2v2    |                                                                     |
| **Duel**        | 1v1    |                                                                     |
| **Rush**        | 3v3    | CS2's Rush mode, room by room, on its own map pool and its own ELO. |

Nothing is picked for you unless only one mode fits your party. Pick a tile and
press **Find Match**. The in-queue count is people, not parties.

::: tip Queue from anywhere
The **Play** button in the top bar queues the mode you played last in one
click. Its arrow opens **Pick a mode** with every mode and its queue count, and
**All modes and settings** takes you to the full page. While a search runs the
same button shows the mode and the time in queue, with **Cancel search** beside
it.
:::

### Party size

You can queue solo or as a party. A party can queue a mode when it fits on one
side, with matchmaking filling the other, or when it fills the whole match on
its own:

| Mode        | Party sizes that can queue |
| ----------- | -------------------------- |
| Duel        | 1 or 2                     |
| Wingman     | 1–2 or 4                   |
| Rush        | 1–3 or 6                   |
| Competitive | 1–5 or 10                  |

Only the party leader picks the mode and starts or cancels the search; for
everyone else the button reads _Waiting for_ and the leader's name. **Invite
friends** (or **Open party** once you're in one) brings up the party in the
[hub](/features/social#parties-lobbies).

### Where you'll play

Under the tiles, the region line lists the regions a search would use with
your ping to each, plus any it skips because they're over your latency limit or
unreachable. The gear beside it opens **Matchmaking settings**.

The same region list is in the **Server regions** menu (the globe in the top
bar), which shows each region's status, and with **Ping by region** your
measured latency to each:

- **Star** a region to prefer it. Matchmaking uses your starred regions; with
  none starred it uses every region under your limit.
- **Maximum Acceptable Latency** is a slider capped at the instance's own
  limit.
- **Refresh** measures every region again.

If every region is over your limit, the button becomes **Edit regions**.

### LAN or online

On a network with a LAN region, you play on the LAN or online, never both. The
first time you queue or host a draft room in a session you're asked **You're on
a LAN. Where do you want to play?**, and you can switch at any time from the
region line (**LAN** or **Online**). On the LAN the button reads **Find LAN
Match**. A queue or a match that mixes LAN and online regions is refused.

On a Community Edition panel the queue always plays on the LAN, so you're only
asked when you host a draft room. There's no **LAN** / **Online** switch, and
your answer is kept until you close the tab.

### The ready check

When a match is found, every player gets a **Match Found** ready check with 30
seconds to press **Ready**. If someone doesn't, the match is not created: any
party whose members all accepted goes straight back into the queue, and the
rest are dropped from it.

So you don't miss it:

- A **Match found** push notification is sent as
  [urgent](/features/notifications#urgent-alerts), which vibrates and stays on
  screen until it is answered or expires.
- A hidden browser tab flashes its title and icon until you look at it.

If everyone is ready but the match can't be created, parties go back into the
queue, or are told why and dropped from it.

Once everyone is ready, the Matchmaking section turns into the match: its
status, map, score, a link to the match page, and the connect details.

If you're in more than one match at once, the match-ready popup and the hub
follow the one that needs you first.

**Match & Draft Room Popup**, under **Matchmaking settings**, controls the popup
(and the redirect) when your match or draft room is ready. Turn it off and you
reach the match from the button in the top bar instead. It doesn't skip the
ready check.

### Who can queue

Banned players and players on a matchmaking cooldown see why, and until when,
above the mode tiles, and can't start a search. A tournament cooldown is shown
there too but doesn't block the queue.

## Your Schedule

**Your Schedule** collects what you're already committed to, live first and
then by start time:

- Matches you're in that are live, in veto, waiting for check-in or a server,
  and scheduled matches once they're within the hour.
- Tournaments you're on a roster for, until they finish.

Each row says where things stand, such as **Check-in open**, **Check-in 7/10**
with when it closes, **Map veto**, or **Live · Round 12**, and carries the one
button you need: **Check in**, **Connect**, **Open match**, or **Details**.

## Draft rooms

Draft rooms have their own page, **Draft Rooms** in the left navigation. It
lists the open [draft lobbies](/features/draft-lobbies) and has a **Host a
room** bar for opening your own in one click. See
[Draft Lobbies](/features/draft-lobbies#hosting-in-one-click).

## More ways to play

- Tournaments: the next tournament open for registration that you aren't
  already in, on the same card the watch page uses, with **All tournaments**.
- League (not in Community Edition): while a [league](/features/leagues) season
  is taking signups, how many teams are in and **Register a team**.
- Scrims (not in Community Edition): how many teams are looking for a
  [scrim](/features/scrim-finder) today, with **Find a scrim** and **Post
  availability**.
- Public servers: the instance's online public servers with their map,
  region, ping, and player count, a **Connect** button, and the connect command
  to copy.
- Practice server: when the utility library is enabled, **Start practice** on
  your own [practice server](/features/practice-servers) on any map.

## On-demand or your own servers

Matchmaking can provision an **on-demand server** in the chosen region
automatically, or run on your dedicated or third-party servers. See
[Matches](/features/matches) for how servers are selected.

::: tip Admins
Which modes can be queued, who can queue, and the instance's latency limit are
set under **Settings → Application → Matchmaking**. See
[Matchmaking & Ranks](/features/admin/matchmaking).
:::
