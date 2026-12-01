# Game Streaming

5Stack renders CS2 on a GPU to [stream live matches](/features/live-streaming),
play demos back in the browser ([demo playback](/features/demo-playback)), and
render [highlights](/features/highlights). Live streams and demo playback have
the 5Stack HUD laid over the game; highlights are recorded straight from the
game's own picture, without it. The streamer draws the HUD on the GPU itself,
with no browser and no window, and blends it into the picture before it is
encoded.

Under **Settings → Application → Broadcast HUDs** you can import other HUDs:
5Stack HUD files ([Make a HUD](/advanced/game-streaming/make-a-hud)), or web HUDs from JTs Hud
Manager, Lexogrine and OpenHud, which run in a sandboxed browser only while
they are on screen. See [Broadcast HUDs](/features/live-streaming#broadcast-huds)
for what happens when one fails.

## Requirements

Streaming needs a [GPU node](/servers/gpu-nodes/). Set one up first by
following [Adding a GPU node](/servers/gpu-nodes/#adding-a-gpu-node). The HUD
draws with Vulkan on the node's GPU; without one it falls back to software at
10 frames a second, and the Control Room says so.

## Playback domain

The playback domain is where viewers' browsers load streams from. It defaults to
`hls.<your web domain>`. To change it, run `sudo 5stack run setup-gpu-nodes`
on the panel server again; it asks for the domain on every run, with the current
value as the default.

## Networking

Streams reach viewers from the node labelled `5stack-mediamtx=true`:

- The playback domain must resolve to that node.
- Forward UDP port **8189** to that node so viewers outside your network connect directly. Without it, many viewers can still connect, but some networks won't.
