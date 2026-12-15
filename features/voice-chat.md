# Voice Chat

Talk to the people you're about to queue with, or the team you're playing with,
without leaving the panel. There's no Discord server or third-party service to
set up.

## Where you can talk

- **Lobby voice**: the voice row in a matchmaking lobby or party. Everyone who
  has accepted the lobby invite is in the channel.
- **Team voice**: on the match page and in a [draft lobby](/features/draft-lobbies),
  scoped to your **lineup**. A channel is one team's and never spans both sides.

You're in **one channel at a time**. Joining a second asks first, then moves you.

## Controls

Join, mute, and leave sit in the panel itself, with a status dot, a
speaking indicator, and a count of how many people are talking out of how many
are connected.

Each person in the call has their own **Player volume** fader, and **Silence
this player for you only** mutes them for you alone; nobody else's call
changes.

## Recorded team calls

A match can record each team's 5Stack call, so the team can listen back to it in
the [2D replay](#listening-back). An organizer turns on **Record Team Calls**
under the match's **Advanced Settings**. It is off by default.

- **The call says so.** While a map is played, everyone in the call sees **This
  call is being recorded** beside the people in it, and a red dot with
  **Recorded** at the top of every page and on a phone that carries the call.
- **Only that team and match staff can listen**, never the other team.
- **You can leave the recording and stay in the call.** **Don't record my calls**
  leaves you out of it, also for what was already said on this map. Your choice
  is saved to your account and holds for every match; change it any time in the
  call, or with **Keep recordings of my voice** under **Settings → Voice &
  Audio**.
- **Recordings are deleted after 30 days.** To delete your own earlier, open
  **Team Voice** on the map's card on the match page and pick **Delete my
  calls**.

Cameras in a call are never recorded.

### Listening back

Open a map's [2D or 3D replay](/features/match-replay). When there is voice you
may hear, a voice bar sits above the timeline:

- The **speaker button** and slider turn the team's voice off or down. It plays
  up to **2×**; faster than that, and in slow motion below 0.25×, it is silent.
- The **speaker by a player's name** mutes just that player.
- The player who is talking is marked on the map, and a lane on the seek bar
  shows where people talk.
- Match staff can switch between the two teams.

### Adding a recording of your own

Did your team talk somewhere else, such as Discord? Open **Team Voice** on the
map's card and pick **Add a recording**: one file for the whole team, as mp3,
m4a, ogg, wav or webm, up to 200 MB. This works for matches played on 5Stack.

**Line up** then opens the replay with that recording. Play a round, drag until
the voices match what you see, and save. Anyone on the team can line it up or
delete it, and it is kept for 30 days like a recorded call.

### Voice from FACEIT demos

A FACEIT demo has its players' voice in it. When one is imported, that voice is
kept too, and plays in the [2D or 3D replay](/features/match-replay) the same
way.

- **Only that team and match staff can listen.**
- **It is kept as long as the site stores the demo**, or for 30 days if the site
  only links to it.
- **To delete yours**, open **Team Voice** on the map's card and pick **Delete my
  voice**. Importing the demo again doesn't bring it back.
- **To stay out of later demos**, turn off **Keep recordings of my voice** under
  **Settings → Voice & Audio**. This is the same choice as **Don't record my
  calls**, so it covers your 5Stack calls too.

### In-game voice

A site can also record what players say over CS2's own voice chat in matches on
its servers, so a team can listen back without a 5Stack call. An administrator
turns it on with
[Record voice in matches on our servers](#voice-in-replays). It is off by
default.

- **It covers matches on the site's own servers that can record voice**, from
  the next match that starts. A server can record voice when its game plugin
  can; a match on any other server isn't recorded. A match already under way
  keeps what it started with. A recorded match lists **Record In-Game Voice:
  Yes** under its settings on the match page.
- **Only while a map is played**, and only the players of the two teams. The
  game tells each player in chat before anything they say is kept.
- **Nobody can opt out of it.** **Keep recordings of my voice** and **Don't
  record my calls** cover 5Stack calls and FACEIT demos, not in-game voice.
- **Everyone can delete their own.** Open **Team Voice** on the map's card and
  pick **Delete my voice** under **Your in-game voice**. Deleting your calls on a
  map deletes your in-game voice on it too, also any still on its way.
- **It is deleted after 30 days.**
- It plays in the [2D or 3D replay](/features/match-replay) once the map's demo
  is processed, like a recorded call.

### Who can listen

Recorded calls, added recordings and in-game voice belong to the people who were
on the team while the map was played, and to match staff. Nobody hears the other
team's.

- **Someone added to a team during a map** hears that map only once its demo
  shows them playing for the team. A coach is never in a demo, so a coach added
  during a map hears from the next map on.
- **Someone moved to the other team during a map** hears the team the demo shows
  them playing for.
- **A FACEIT demo's voice** is for the players that demo has on each team.

The [voice check](/features/moderation#voice-flags) is the one exception:
moderators who may act on a player hear the few seconds Rokkan flagged.

## The Voice app

The call lives on in the **Voice** app on the [hub dock](/features/social#the-hub)
after you leave the page you joined from, so you can browse the rest of 5Stack
while you talk. The dock icon turns green while you're in a call and shows how
many people are in it; with no call and nothing to join, it's greyed out.

- **In a call**, the app shows everyone in the channel, and lists the other
  channels you could be in under **Switch to**. Switching moves you without
  hanging up first.
- **Not in a call**, it lists **Where you can talk**: your party, and your team
  in a match you're playing, ready to join.
- While you're in a call, a bar with your status, **Mute** and **Leave call**
  sits under every other app in the hub.

If the call is running in another browser tab, the app says so, and mute and
leave still work from where you are.

## Voice settings

The **gear on every place you can join a channel** (the Party app, the match
panel, a draft room) opens the same settings each time. Pick your devices once
and they apply to whatever channel you're in next. The same settings have their
own page under **Settings → Voice & Audio**.

They also open **before** you join, so you can get your setup right while nobody
can hear you.

What's in there:

- **Input and output device** pickers, remembered across sessions. Unplug a
  remembered device and 5Stack falls back to the system default. You can change
  device mid-call without dropping out.
- **Mic Check**: hear your own microphone the way everyone else hears it,
  including being cut off when your sensitivity is too high. Use headphones for
  this one.
- **Input level meter** with your threshold drawn on it, and a **test tone** for
  the output device.
- **Input mode**: **Voice Activity** with an adjustable sensitivity, or
  **Always Transmit**.
- **Noise suppression**, which you can toggle without interrupting the call.

### Settings → Voice & Audio

The settings page adds three things the gear doesn't:

- **Voice recording**: turn off **Keep recordings of my voice** to be left out
  of every [recorded team call](#recorded-team-calls) and of
  [FACEIT demos](#voice-from-faceit-demos) imported from then on.
- **Player Levels**: everyone you've turned down or silenced, from every channel
  you've been in, with **Reset** for one and **Reset all**.
- **Reset to defaults** puts the microphone, output, input mode, sensitivity and
  noise suppression back. Player levels are left alone.

Voice settings are **saved on this device**, not on your 5Stack account: every
computer you play from keeps its own microphone, output, sensitivity and player
levels. **Voice recording** is the exception, and follows your account. The
microphone on your [camera feed](/features/player-cameras) uses the same
settings.

## Video calls

Any voice channel can also carry a camera. It is always **opt-in and off by
default**: joining a channel never turns your camera on. Turning a camera on or
off doesn't interrupt anyone's audio.

- **You only see other people's cameras once yours is on.** Opening the call and
  sitting there does not show you the room.
- **Tiles show everyone in the channel**, with an avatar for anyone who has not
  turned a camera on.
- **Pop the video out** into a floating always-on-top window, and keep it in
  view while you use the rest of the panel or watch a stream. The call keeps
  running as you pop in and out. The floating window needs a Chromium-based
  browser; elsewhere the grid stays in the panel.

## Admin controls

Under **Settings → Application → Cameras & Microphones**:

- **Lobby Voice Chat**: turn voice on or off instance-wide. It's on by default.
- **Video Calls**: allow cameras in voice channels, on by default wherever
  voice is. This only decides whether the control is _offered_: players still
  turn their own camera on. Split into **party lobbies** and **matches and draft
  rooms**, so you can drop the match one if your players run tight on CPU.
- **Match Defaults → Record team calls by default**: new matches start with
  [Record Team Calls](#recorded-team-calls) turned on. It's off by default, and
  each match can still change it.

### Voice in replays

Also under **Settings → Application → Cameras & Microphones**, each off by
default and independent of the other:

- **Record voice in matches on our servers** records
  [in-game voice](#in-game-voice) in every match on the site's own servers. It
  needs match servers on the SwiftlyS2 plugin; the CounterStrikeSharp plugin
  can't record voice, and a match on one of those isn't recorded. While no
  server can, the switch says so: turning it on records nothing until a server
  has the newest game server plugin.
- **Turn voice into text** writes down what was said, for **Captions** and **On
  the map** in the replay and for the [voice check](#checking-voice-for-abuse).
  It runs on the panel's own speech server, so nothing is sent anywhere to do
  it. Panels without the speech server don't show the switch.
  - **Turning it on asks which model.** **Large v3 Turbo** makes fewer
    mistakes and needs about 2.75 GB of memory. **Small** needs about 1.75 GB
    and makes more mistakes outside English. Each shows how much memory the
    server it runs on has free right now. A model that needs more than that
    server has in total can't be picked. You can change the model later.
  - **It only runs while there's something to write down.** Recordings wait in
    line; the speech server starts for them and stops when they're done, so it
    holds no memory the rest of the time.
  - **It starts only when the memory is free.** Otherwise the recordings wait,
    and it starts once a server reports enough free memory, for example when a
    match ends. If memory runs short while it works, it is stopped before any
    game server and the recording is tried again later.
  - **Where it runs.** On the server labelled `5stack-transcribe`, which is the
    one running the api unless you label another. On a panel with NVIDIA
    graphics cards it uses a free card instead, one with no stream, render or
    match on it, and moves off as soon as one needs it. 90 minutes of speech
    takes about 36 minutes on the processor with Large v3 Turbo, about 15
    with Small, and a few minutes on a graphics card.
  - **The switch says what it's doing:** **Off**, **On, nothing to do**,
    **Waiting for memory** with how many recordings wait, **Starting** (it
    downloads its image the first time), **Ready** or **Couldn't start** with
    the reason.

### Checking voice for abuse

**Check voice for abuse**, under **Settings → Application → AI**, has Rokkan
read what players said in recorded team calls and in-game voice, and open a
report for moderators when something looks like abuse. It is off by default.

- **It needs Rokkan** and **Turn voice into text**. With text off, it says so,
  and links to **Turn voice into text** where the panel has the speech server.
- **A recorded call says so.** While it is on, the notice in a recorded call
  adds **What is recorded may be checked for abuse.**
- **Only maps that end after it is on** are checked, each team on its own, once
  the map is over. FACEIT demos and added recordings are never
  checked.
- **Nobody is punished by it.** A flag lands on the Moderation page, see
  [Voice flags](/features/moderation#voice-flags).
- Rokkan only gets what was said as text, never the sound. Each check has its own
  line, **Voice Scans**, in AI spend.

Voice uses the same relay as [player cameras](/features/player-cameras) and
[live streaming](/features/live-streaming), so there's nothing extra to install.

## Requirements

**HTTPS is required.** Browsers only allow a microphone over HTTPS; on plain HTTP
the join button is disabled and says so. A blocked permission, a missing
microphone, and a microphone already in use each show their own error.

Cameras additionally need permission for the camera itself, asked for only when
you first turn one on.

**A [TURN relay](/advanced/turn-server) is optional.** Calls connect directly for
most players. Add one only if some players can never connect, usually on mobile
networks or networks that block UDP.

::: tip Discord still works
Voice chat is an alternative to hopping into a Discord call, not a replacement
for the [Discord bot](/advanced/discord-bot/): per-tournament voice channels,
match creation, and role sync are unaffected.
:::
