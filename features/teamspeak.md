# TeamSpeak on a LAN

Teams at a LAN often talk in TeamSpeak. 5Stack can run a TeamSpeak 3 server on
one of your game server nodes and give every match its own channel for each
team. Players can use the TeamSpeak 6 or the TeamSpeak 3 app. They join from
the match page with one button, coaches are muted outside tactical timeouts,
and a team's channel can be recorded for the
[2D and 3D replay](/features/match-replay), the same way as a
[5Stack call](/features/voice-chat#recorded-team-calls).

It's for [LAN regions](/features/admin/servers#regions) only. Matches in other
regions keep [5Stack voice chat](/features/voice-chat).

## Starting TeamSpeak

1. Open **Regions** and pick a LAN region. Searching for "teamspeak" with ⌘K
   gets you there too.
2. Turn on **TeamSpeak** and pick the node under **Run it on**. Any node in the
   region that is on can run it, also one taken out of matchmaking.
3. Press **Accept and Start**. This accepts
   [TeamSpeak's terms](https://www.teamspeak.com/en/terms-and-conditions/).

The node downloads TeamSpeak the first time, so start it while the node has
internet. The region then shows **Running on** the node, its address, and how
many people are online.

- **One TeamSpeak server per region.**
- **Players connect to the node on UDP port 9987.** On a LAN there's nothing to
  forward. If the node runs a firewall, allow that port from the LAN.
- **Turning it off asks first** and says how many people it will disconnect.

### How many people fit

TeamSpeak's free license covers **32 people at non-commercial events**. Each
recorded team channel takes one of those places too, so 32 is about two 5v5
matches at once with coaches and recording.

- **For more people, or for a paid event,** get a license from TeamSpeak. Press
  **Need more?**, paste it, say how many people it's for, and press **Use
  License**. Once a license is in, the same button reads **Change license**.
  Changing the license restarts TeamSpeak and disconnects everyone.
- **Players come first.** A recording only starts when two places stay free
  after it, and stops when TeamSpeak is full and a player of that match can't
  get back in.
- The free license built into the TeamSpeak version 5Stack runs (3.13.9) ends
  on 1 July 2027.

## Joining from the match page

On a match in a region with TeamSpeak running, the **TeamSpeak** card takes the
place of the 5Stack team call. It shows a seat for each player on your team,
green once they're in. In a LAN [draft room](/features/draft-lobbies) the same
card shows from check-in through the veto.

- **Join TeamSpeak** opens TeamSpeak straight into your team's channel. There
  is no address or password to type. The **Opens in** switch under it picks
  TeamSpeak 6 or TeamSpeak 3. It's TeamSpeak 6 until you switch it, and this
  browser remembers your choice. Another browser, or a PC that clears its
  browser data, starts at TeamSpeak 6 again.
- **Press it once per match.** When the match ends, TeamSpeak disconnects you
  ("Your match is over.") and no longer knows you as that player, so the next
  person at a shared PC isn't taken for you. For your next match, press **Join
  TeamSpeak** on that match's page.
- **Within a match you stay linked.** If you drop and come back, press **Join
  TeamSpeak** again and you're moved straight back to your channel, without a
  new window.
- **Not on this PC?** shows when your TeamSpeak is connected on another
  computer. It opens TeamSpeak on the one you're at, in the app the
  **Opens in** switch is on, and the other one is disconnected once this one
  is in. If you're already in your channel, the switch sits under
  **Not on this PC?**. When TeamSpeak is full, the other one is disconnected
  straight away to make room.
- **No TeamSpeak on this PC?** links to the
  [TeamSpeak 6 download](https://www.teamspeak.com/en/downloads/#dl-ts6).

### TeamSpeak 6 or TeamSpeak 3

The server takes both the **TeamSpeak 6** and the **TeamSpeak 3** app, so the
event PCs can have either one installed. On a PC with only TeamSpeak 3, set
**Opens in** to TeamSpeak 3.

### What players can do in TeamSpeak

- **Each team's channel is private.** Nobody can enter the other team's channel
  or whisper into it.
- **TeamSpeak's text chat, pokes and talk requests are off.** Players have the
  match's own [chat](/features/chat).
- **Organizers who aren't playing** can join either team's channel: **Join
  TeamSpeak** asks which team.
- **Administrators** who join a match's TeamSpeak without playing or coaching
  in one get full TeamSpeak admin rights.

## Coaches

A coach joins the team's channel like a player and can always hear the team. A
coach is **muted from the first map's warmup until the match is over**,
including half-time and between maps.

- **During a tactical timeout** the coach can talk. Either team's timeout opens
  both coaches. Technical pauses don't.
- **Before that**, during check-in and the veto, a coach can talk.
- **Coaches Can Always Talk**, in the match's options next to **Record Team
  Calls**, lets coaches talk the whole match. It's off by default.
- **Let Coach Talk**, on the card for whoever runs the match, lets one team's
  coach talk until **Mute Coach** is pressed or the match is over. It shows while
  that coach is in the channel and Coaches Can Always Talk is off. **Mute Coach**
  puts the coach back on the usual rule, so timeouts still open them.

The card tells a coach whether they're muted and when they're heard again.

## Recording

A team's TeamSpeak channel is recorded when the match has
[Record Team Calls](/features/voice-chat#recorded-team-calls) on. It is off by
default, and the same rules apply as for a 5Stack call:

- **It's only recorded while a map is played.** A client named **5Stack
  Recording** sits in the channel with TeamSpeak's recording sign, and the card
  says the channel is being recorded.
- **Only that team and match staff can listen**, never the other team.
- **You can stay out of it.** Turn off **Record me** on the card. It's the same
  choice as **Keep recordings of my voice** under **Settings → Voice & Audio**,
  so it holds for 5Stack calls too, and you're never written to the recording.
- **It's deleted after 30 days.**
- **It plays in the [2D and 3D replay](/features/voice-chat#listening-back)**
  with each player's voice on its own, like a recorded call.

The node keeps the recording and sends it to the panel. A recording that is
running when the internet goes down keeps going, and arrives once it's back.

## When the internet is down

TeamSpeak runs on the node, so people already in it keep talking when the
panel can't be reached. While it can't:

- Coaches stay as they were: a muted coach isn't opened by a timeout, and a
  coach whose timeout was open stays heard until the panel is back.
- New matches get no channels, and **Join TeamSpeak** doesn't work.
- If the node restarts, TeamSpeak doesn't come back until the panel is reachable
  again.

The free license works without internet. A license you bought may need it,
unless TeamSpeak sells you one for offline use.
