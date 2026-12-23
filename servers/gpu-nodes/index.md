# GPU Nodes

A **GPU node** is a [game server node](/servers/game-server-nodes/) that has a GPU
and is enabled for rendering work. GPU nodes power everything in 5Stack that
produces video:

- [In-browser demo playback](/features/demo-playback)
- [Live streaming](/features/live-streaming)
- [Highlights and clip rendering](/features/highlights)
- [Utility lineup preview clips and stills](#utility-lineup-previews)

Without a GPU node, the panel still works, matches, stats, and 2D/3D replay all
run fine, but those video features are unavailable.

::: warning WSL is not supported
GPU nodes will not work under **WSL** (Windows Subsystem for Linux). They need
a native Linux host with direct GPU access. Use a bare-metal or virtualized
Linux install instead.
:::

## Adding a GPU node

1. [Create a game server node](#create-the-node) on the machine with the GPU.
2. [Install the GPU driver](#install-the-gpu-driver) on that node.
3. [Turn it on](#turn-it-on) on the panel's **GPU Nodes** page.
4. [Add Steam accounts](#steam-account-pool) to the pool on the **GPU Nodes**
   page.

### Create the node

A GPU node starts out as an ordinary
[game server node](/servers/game-server-nodes/create-game-server-node). Create
it the same way, on a native Linux host with the GPU installed.

To share the GPU of a Proxmox host, see
[Proxmox LXC Containers](/servers/game-server-nodes/proxmox-lxc).

### Install the GPU driver

Every GPU node needs its vendor's driver. NVIDIA also needs its container
runtime. Follow the guide for your GPU:

| Vendor                              | Status                                                                                        |
| ----------------------------------- | --------------------------------------------------------------------------------------------- |
| [NVIDIA](/servers/gpu-nodes/nvidia) | Supported                                                                                     |
| [AMD](/servers/gpu-nodes/amd)       | Supported on Strix Halo, experimental on other Radeon GPUs                                    |
| [Intel](/servers/gpu-nodes/intel)   | Not yet supported, [tracking issue #468](https://github.com/5stackgg/5stack-panel/issues/468) |

To pick a card, see [Supported GPUs](/servers/gpu-nodes/supported-gpus) for
how fast each one runs CS2.

### Turn it on

On a panel that runs the [5Stack service](/service/), open **GPU Nodes**.
**Found on your nodes** lists every NVIDIA or AMD graphics card the 5Stack
service sees on a ready node that isn't a GPU node yet, and the control row
shows how many it found.

1. Pick **Use for Streaming and Clips** on the card's row, then **Use It** in the
   confirm.
   - On an AMD node whose GPU is built into its CPU (an APU), tick **Built into
     the processor** in the confirm. See [Integrated GPUs](/servers/gpu-nodes/amd#integrated-gpus).
2. The panel updates to use the node. If that restarts something, new matches
   wait and live matches finish first, as in an update. The row shows each step.
3. When the row says it's ready, the card moves to the GPUs list.

What the page tells you:

- **Its driver isn't loaded yet**: the button stays off until the
  [driver is installed](#install-the-gpu-driver) on that node.
- **Hasn't reported its cards yet**: the node doesn't run the 5Stack service yet,
  or hasn't reported since it started. Nodes added with the old install script
  get the service with `5stack nodes adopt` on the panel server.
- A panel can have NVIDIA and AMD GPU nodes together; each node keeps its own
  brand. Live streams, to the panel or straight to Twitch, and Studio run on
  both. Until the latest 5Stack service and panel release are both
  installed, the confirm says which brand the panel uses and won't add a card
  of the other brand.
- If setting a node up doesn't finish, its row under **Found on your nodes** says
  why, with **Try Again**, and the GPUs list shows **Setup didn't finish**.

To stop using a GPU node, open its **⋯** menu in the GPUs list and pick **Stop
Using This GPU**. A stream or render already running on it finishes; nothing new
starts there.

The [5Stack console](/service/console)'s **GPU nodes** page has the same list,
**Found on Your Nodes**.

### From the terminal

On the panel server:

```bash
sudo 5stack gpu use <node>                # add a GPU node
sudo 5stack gpu use <node> --integrated   # an AMD node that renders on its APU
sudo 5stack gpu stop <node>               # stop using a GPU node
```

These follow the same rules as the GPU Nodes page.

### Run the setup script

To pick everything at once, including the playback domain, run this on the panel
server:

```bash
sudo 5stack run setup-gpu-nodes
```

Or pick **GPU node setup** in the [`5stack` menu](/service/command#the-menu).

The script will walk you through:

1. **GPU vendor selection**, NVIDIA, AMD, both, or Intel. Intel exits early with a link to the tracking issue.
2. **GPU node selection**, pick which nodes have GPUs. With **Both NVIDIA and AMD**, it then asks which of them have an AMD card. Run the script again to change the selection.
3. **Integrated GPUs** (AMD only), pick which of those nodes should render on the GPU integrated into their CPU. Leave nodes with a discrete Radeon card unticked. See [Integrated GPUs](/servers/gpu-nodes/amd#integrated-gpus).
4. **Steam credentials**, username and password for a dedicated account GPU nodes use to download CS2. Asked only when they aren't saved yet.
5. **Playback domain**, the domain viewers' browsers load [game streams](/advanced/game-streaming/) from (default `hls.<your web domain>`).

If the panel has to restart something to apply your choices, new matches are
held and live ones finish first.

::: danger A panel on the 5Stack service never runs a checkout's scripts
Only a panel installed from a git checkout without the 5Stack service runs
`./setup-gpu-nodes.sh`, from an up-to-date checkout (`git pull` first). On a panel
the 5Stack service manages, an old checkout's scripts put back older versions of
the panel's services, such as the database, and can take the panel down. Use the
GPU Nodes page or `sudo 5stack run setup-gpu-nodes` instead.
:::

::: warning Steam account must NOT have 2FA / Steam Guard
With Steam Guard or the Steam Mobile Authenticator on, every render gets stuck waiting for a code that nobody can enter.

**Use a dedicated Steam account with 2FA disabled.** Do not reuse a personal account.
:::

### Steam account pool

To render a demo, observe a live match or film a lineup preview, a GPU node has
to log into CS2 with a Steam account. GPU nodes draw from a shared **Steam
account pool** that you manage from the GPU Nodes page. Add at least as many
accounts as you have GPU nodes so each node can claim one; the page shows how
many accounts are available versus how many nodes are registered.

::: warning
Use dedicated Steam accounts for the pool, not your personal account. An account
in use by a render job can't be used to play at the same time.
:::

### Shader baking

The first time a GPU node renders, CS2 compiles its shader cache, which can take a
while. 5Stack can **bake shaders** ahead of time from the GPU Nodes page so the
first real render isn't slowed down by compilation. Bake progress and logs are
shown inline per node.

If the image a bake runs in can't be downloaded, the node's panel shows the
registry's error while 5Stack tries again. The bake ends after three minutes of
failures.

### The game-streamer image

Streams, demos, renders and shader bakes run in the game-streamer image, about
1.2 GB. A GPU node downloads it ahead of time while the node is enabled and at
least one of its GPU jobs is on:

- The image comes before the node's first job, and the node looks for a new
  version each hour. The old copy is removed after an update.
- Downloads wait until no match and no stream has run anywhere on your panel for
  five minutes, since nodes in one place share an internet line. A match or a
  stream that starts stops the download.
- Players on an always-on server without a match hold downloads back for a day
  at most.
- A download has to leave the node's disk less than 80% full, with 8 GB counted
  for the image.
- A failed download is tried again, with waits growing from 1 to 30 minutes, and
  at most ten times a day.
- Jobs start from the copy on the node, so they still run when the registry
  can't be reached. While an update is pending, they look for the new version
  themselves.

The node's panel on the GPU Nodes page shows the image's state under **GPU**,
with the last download error.

### Registry mirror

If your nodes can't reach `ghcr.io` or `nvcr.io` well, enter your own registry
under **Settings → Application → Server settings → Registry mirror**. It applies to every
enabled GPU node with a GPU job on, including ones you add later.
Nothing changes in k3s and nothing restarts. Without a mirror, images come from
their usual registry.

Nodes put the mirror's address in front of the image's path:

| Image | Asked for on the mirror `mirror.example.com` |
| --- | --- |
| `ghcr.io/5stackgg/game-streamer:latest` | `mirror.example.com/5stackgg/game-streamer:latest` |
| `nvcr.io/nvidia/k8s-device-plugin` | `mirror.example.com/nvidia/k8s-device-plugin` |

- The mirror can have a path, such as `mirror.example.com/cache`.
- It has to use HTTPS with a certificate the nodes trust, and allow downloads
  without a login.
- If the mirror fails, or doesn't have an image, the node uses the original
  registry.

**The licensed image** needs the login 5Stack made for your panel. That login is
only sent to `images.5stack.gg`, so the licensed image always comes from there
and never from the mirror.

### Use another image

Two settings on the panel server change which game-streamer image is used:

| Setting | What it does |
| --- | --- |
| `GAME_STREAMER_IMAGE` | The full name of the image, `ghcr.io/5stackgg/game-streamer:latest` by default. With your own image, the licensed one is not used. |
| `GAME_STREAMER_REGISTRY` | The registry the licensed image comes from, `images.5stack.gg` by default. 5Stack's login is for the default only, so another registry has to work without one. |

```bash
sudo 5stack config set GAME_STREAMER_IMAGE=registry.example.com/my-org/game-streamer:latest \
  --force --file overlays/config/api-config.env
```

## Utility lineup previews

A lineup's [preview clip and stills](/features/utility-library#preview-clips-and-stills)
are filmed on a [practice server](/features/practice-servers) on a GPU node:

- Filming only runs on a GPU node that is enabled, has the **Rendering**
  workload turned on, and has a free GPU. Until one is free, the queue waits.
- It needs an account from the [Steam account pool](#steam-account-pool), and
  waits if none is free.
- The practice server respects **Reserved on-demand slots**, like any practice
  server, so previews cannot take the last slot from a scheduled match.
- **Pause Highlight Renders During Active Match** keeps lineup renders off a
  node while a match is live on it too.

Track the queue under **Media → Render Queue** in the admin navigation, on the
**Utility Lineups** tab.

::: tip Discover needs no GPU
[Discover](/features/utility-library#discover) also throws on a practice
server, but nothing is filmed, so its server is not tied to a GPU node.
:::

## Workloads

Each GPU runs one job at a time, and each GPU node has four workload switches,
under **GPU workloads** in its node control menu on **GPU Nodes** or **Game
Server Nodes**:

| Workload           | What it takes                                                               |
| ------------------ | --------------------------------------------------------------------------- |
| **Live streaming** | Live spectator [streams](/features/live-streaming)                          |
| **Demo playback**  | On-demand [demo replay](/features/demo-playback)                            |
| **Highlights**     | Match [highlight](/features/highlights) clips                               |
| **Rendering**      | [Utility lineup previews](#utility-lineup-previews)                         |

A node that is switched off (**Enabled** off) takes no GPU work at all. While
any workload is off, the node's inspector on **Game Server Nodes** says so
(**Some GPU workloads are off**).

The **GPU Nodes** page can filter by **Node type**:

- **GPU only**: a node with a GPU that hosts no matches and has no ports. It
  runs CS2 only to film lineup previews, so it needs **Rendering** on to
  install CS2 at all.
- **Match + GPU**: a node that hosts matches and does GPU work as well.
  **Pause Highlight Renders During Active Match** keeps renders off it while a
  match is live there.

Each GPU node also has **Video settings**: the CS2 graphics quality its jobs
render with, as a preset or **Custom**. Left on its default, CS2 tunes its video
settings to the card on first launch. We recommend **1080p** on **High**; see
[Recommended settings](/servers/gpu-nodes/supported-gpus#recommended-settings).

## Video encoding

**Settings → Application → Video Encoding** decides how every GPU job encodes.
NVIDIA nodes encode with NVENC and AMD nodes with VA-API, detected per node.
Saved settings apply to new jobs; running jobs and existing videos keep theirs.

- **Video Encoder**: **Auto (recommended)** encodes on the GPU and switches a
  job to the CPU if the GPU encoder fails. **GPU only** fails the job instead.
  **CPU only** always encodes on the CPU, in H.264, using more CPU cores. Every
  job still needs a GPU node to run CS2.
- **Live streams & demo playback**: **Live stream codec**, **H.264
  (recommended)** or **H.265 / HEVC**. HEVC is smaller at the same quality,
  but only Safari 17 and newer play it over WebRTC, so other browsers fall back
  to HLS. It falls back to H.264 on a GPU that can't encode HEVC.
- **Highlights & utility videos**: **Highlight codec**, **Highlight FPS** (60
  or 30) and **Highlight resolution** (1080p or 720p), for highlights, edited
  clips and utility videos.

See [AMD](/servers/gpu-nodes/amd#video-encoding) for what Auto does on AMD
cards.

## Monitoring

The GPU Nodes page shows each node's status, GPU, live usage, current task and
shader-bake state, with counts of free GPUs and Steam pool accounts at the top.
