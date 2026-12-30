# Community Edition

**5Stack Community Edition** is the 5Stack you install and run on your own
servers. It's [free to run](/license). [5stack.gg](https://5stack.gg) is 5Stack's
own panel, and it has a few features that Community Edition doesn't.

## What's different from 5stack.gg

| Feature                                | Community Edition |
| -------------------------------------- | ----------------- |
| Matchmaking on a LAN                   | Included          |
| [The 5Stack queue](#the-5stack-queue)  | Included          |
| Your own online matchmaking            | Not included      |
| [Leagues](/features/leagues)           | Not included      |
| [Scrim Finder](/features/scrim-finder) | Not included      |
| [Coach (Rokkan)](/features/coach)      | Not included      |

Your panel has no League or Scrim Finder pages, and no settings pages for them.
The pages in these docs describe how they work on 5stack.gg.

## Matchmaking on a LAN

Players can queue when they're on the same network as a game server in one of
your LAN regions.

1. Have a [game server node](/servers/game-server-nodes/create-game-server-node)
   on that network, in a [region](/features/admin/servers#regions) with **LAN
   only** on. You pick the region when you approve the node.
2. Check **Settings → Application → Matchmaking**. The **Matchmaking** switch is
   greyed out until a LAN region has a game server. After that it's on by
   default, with every match type. Turn off any you don't want.

Players on that network see **Queue** in the left navigation and press **Find
LAN Match**. Nobody else sees it, and opening the Play page from anywhere else
takes them home. See [Play & Matchmaking](/features/quick-play).

## The 5Stack queue

Your players can queue with everyone on [5stack.gg](https://5stack.gg), right
from your Play page. 5Stack runs the servers, so it needs no game servers of
yours.

- **Players sign in to 5Stack once.** The first time, a small 5stack.gg window
  opens. Your panel never gets that sign-in.
- **Matches are 5stack.gg matches.** Elo, stats and bans there are 5stack.gg's,
  not your panel's, and the match opens on 5stack.gg.
- **Parties come along.** Each member joins with their own 5Stack sign-in.
- **A LAN queue stays.** It gets its own tab beside the 5Stack one.

Your panel has to be
[linked to 5stack.gg](/features/admin/matchmaking#_5stack-queue) and served over
HTTPS. If people can reach it from the internet, the queue is on by default. On
a private or LAN panel it's off until you turn it on under **Settings →
Application → Matchmaking**. See
[Play & Matchmaking](/features/quick-play#the-5stack-queue-on-other-panels) for
what players see.

## What to use instead

| For                | Use                                                                                                                                                                                    |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Online matchmaking | [The 5Stack queue](#the-5stack-queue), or [draft rooms](/features/draft-lobbies). Someone hosts a room, players join, and the teams are drafted, assigned or split automatically.      |
| Leagues            | A [tournament](/features/tournaments) with a Round Robin or Swiss stage. [Negotiated Scheduling](/features/tournaments#negotiated-match-times) lets teams agree their own match times. |
| The Scrim Finder   | [Schedule Match](/features/matches#creating-a-match) between two teams, or a draft room with [Pre-Made Teams](/features/draft-lobbies#draft-mode).                                     |

The [Discord bot](/advanced/discord-bot/) can also start a match from the players
in a voice channel.
