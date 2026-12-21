# CS:GO

5Stack runs CS:GO matches next to CS2: 5v5 Competitive, with matchmaking, draft rooms, a
map pool and an ELO ladder of its own. There is no 5Stack plugin for CS:GO, so every match
runs over RCON, as on any [plain server](./plain-servers).

Players need the standalone **Counter-Strike: Global Offensive** installed from Steam. The
join button on a CS:GO match opens it instead of CS2.

## Get a server

A CS:GO match can run on any of these:

| Server                                           | How to set it up                                                                                                                                                                                                                          |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **On demand**, on one of your nodes              | On **Game Server Nodes**, open the node's **⋮** menu and choose **Install CS:GO**. The node then starts a server for each match, as it does for CS2. If the node is limited to certain match types, **Competitive** has to be one of them |
| **A server that stays up**, on one of your nodes | Install CS:GO on the node, then create a [dedicated server](/servers/game-server-nodes/dedicated-servers) with **CS:GO** as its game and **Ranked server** as what it plays                                                               |
| **An external server**                           | [Add it as a plain server](./plain-servers#adding-it) and pick **CS:GO** under **Game**                                                                                                                                                   |

An external or dedicated server takes matches once its page shows **Connected**.

## Let players join over the internet

A CS:GO server only takes players over the internet when it logs in to Steam with a game
server login token. Without one it takes LAN players only.

- **On your nodes**, 5Stack makes a token for each server with the panel's
  [Steam Web API key](/install/#before-you-start), and deletes it with the server. Servers
  in a LAN region don't get one, as they don't need it.
- **On an external server**, make a token at
  [steamcommunity.com/dev/managegameservers](https://steamcommunity.com/dev/managegameservers)
  for app ID `4465480` and start the server with `+sv_setsteamaccount <token>`.

If the panel can't get a token, administrators get a notification with the reason. Steam only
gives them to an account with a phone number.

## Turn on matchmaking

Under **Settings → Application → Matchmaking**, switch on **CS:GO 5v5**. It is off until you
do. Players then find it on the Play page, under **More ways to play**, and can choose CS:GO
when they create a [draft room](/features/draft-lobbies).

While you have no server for it, the Play page says **No CS:GO servers here yet**.

The maps come from the **CS:GO** pool under **Settings → Application → Map Pools**, which
shows once **CS:GO 5v5** is on.

## Put a match on CS:GO by hand

To play a match you created on CS:GO, pick a CS:GO server for it on the match page. This works
without turning matchmaking on. It has to be a **Competitive** match without a custom game
mode, and once it has gone live it keeps its game.

## What's different from CS2

- CS:GO results only move the CS:GO ladder, never a player's CS2 ELO.
- CS:GO demos aren't analyzed, so there are no highlights, replays or reviews, and the match
  page leaves out the stats that come from them.
- Wingman, Duel, Rush, practice servers and custom game modes need CS2.
