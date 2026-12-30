# Hosting FAQ

Common questions about running 5Stack Community Edition. If you're a player
looking for how a 5Stack site works rather than how to host one, every instance
has an in-app **Help & FAQ** page that covers that side.

## Is 5Stack free?

Yes. [Community Edition](/community-edition) is free to run, and you host it
yourself, so there's no per-seat or per-match cost from the project. You pay for
whatever infrastructure you choose to run it on.

It's built and maintained by one developer.
[Sponsoring](https://github.com/sponsors/lukepolo) is what keeps the CS2 plugin
updates, GPU rendering work, and the roadmap moving.

## Does Community Edition have matchmaking, leagues and the Scrim Finder?

Your players can queue with everyone on 5stack.gg from your Play page, through
[the 5Stack queue](/community-edition#the-5stack-queue). Your own matchmaking
works on a LAN only: players can queue when they're on the same network as a game
server in one of your LAN regions. Your own online matchmaking, leagues and the
Scrim Finder aren't included. See
[Community Edition](/community-edition) for what to use instead.

## What license is 5Stack under?

The panel and the inventory plugin are open source under the AGPL, and the game
server plugins and their images under the GPL. The API, web app, demo parser,
node connector and game streamer are proprietary: you can run them for any
purpose, including events you charge for, but not copy, modify, resell or host
them as a service for others, and you must keep the "Powered by 5Stack" credit.
See [License](/license).

## Is there a hosted or managed version I can buy?

No. You run Community Edition yourself, and there's no SaaS tier or managed
offering.
[5stack.gg](https://5stack.gg) is the maintainer's own public instance, which is
the easiest way to see the software running before you install it.

## What am I actually installing?

One command brings up the whole stack:

```bash
curl -fsSL https://get.5stack.gg | sudo sh
```

That installs the [5Stack service](/service/), which installs
[K3s](https://docs.k3s.io) (a lightweight Kubernetes distribution), the
database, S3-compatible storage (RustFS by default), and the panel itself, and
keeps them updated. See [Install](/install/) for the setup questions,
[What is Installed?](/install/what-is-installed) for the full inventory, and
[Installer Options](/install/command-line-arguments) for the options the
installer accepts.

## What do I need to run the panel?

A Linux server with at least **2 CPU cores and 4 GB** of memory, and a domain
you control. See [Requirements](/install/requirements) for the details, but the
two things that catch people out are:

- **Ports.** Only `80` and `443` (TCP), `8189` (UDP) for game streams, voice
  and cameras, and the game server ports in `20000-26999` (UDP) on each
  game server node need to be open to the internet. Port `8585`, used by the game
  server node connector on every 5Stack server, is for your LAN and your other
  5Stack servers only, never the internet: offline mode opens
  `http://<lan-ip>:8585` from a browser on the LAN. If you can't use 80/443,
  you can [change them](/install/ports).
- **Subdomains.** The panel needs several records pointing at it — the root
  domain plus `api`, `ws`, `tv`, `demos`, and `hls`. Deeply nested
  domains like `api.deep.example.com` are fine.

## Why Kubernetes? That seems heavy.

The install uses K3s rather than a full distribution, so the footprint is much
smaller than "Kubernetes" usually implies. See
[Why Kubernetes?](/install/why-k8s).

## Can I run it on a cluster I already have?

Yes — see [Custom Kubernetes](/advanced/custom-k8s).

## Can I put it behind Cloudflare or an existing reverse proxy?

Both are supported. See [Reverse Proxy](/install/reverse-proxy) for the general
case, and the Cloudflare guides for
[DNS & SSL](/install/cloudflare/dns-and-ssl),
[the Cloudflare proxy](/install/cloudflare/proxy), and
[Cloudflare Tunnel](/install/cloudflare/tunnel) if you'd rather not expose the
host directly.

## Where do the matches actually run?

Not on the panel. You attach servers to it, in one of two ways:

- **[Game server nodes](/servers/game-server-nodes/)** — a machine that creates
  CS2 servers on demand. Budget around **150 GB of disk** per node for the game
  files and in-progress demo recordings, and note that how many servers a node
  can run depends on its hardware and available ports.
- **[Dedicated servers](/servers/dedicated-servers/)** — a standalone server you
  manage yourself, registered with the panel.

You can mix both, and point at a third-party host. CS2 updates are applied
automatically, and regions, [Steam Relay](/servers/steam-relay), and LAN setups
are all supported.

## Do I need a GPU?

Only for the features that produce video —
[in-browser demo playback](/features/demo-playback),
[live streaming](/features/live-streaming), and
[highlight and clip rendering](/features/highlights). Those run on a
[GPU node](/servers/gpu-nodes/), which needs an **NVIDIA** or **AMD** GPU on a
native Linux host (WSL will not work). See
[Supported GPUs](/servers/gpu-nodes/supported-gpus) for which cards to use.

Everything else — tournaments, draft rooms, stats, the 2D and 3D replays,
servers, chat — runs fine without one.

## Where do demos get stored, and can I use my own storage?

Demos and backups go to S3-compatible storage. The install ships RustFS running
inside the cluster, but you can point it at any S3 provider instead — see
[Bring Your Own S3](/advanced/s3/), including a
[Backblaze](/advanced/s3/backblaze) walkthrough.

## Can it run at a LAN with no internet?

Game server nodes support offline operation — see
[Offline Support](/servers/game-server-nodes/offline-support).

## How do updates work?

From the panel, no shell needed. You choose when releases install: when you
press **Update Now**, in a maintenance window, or in that window once no matches
are live. Most updates apply without interrupting anyone. See
[Updating](/updating).

A panel installed from the git checkout moves onto this once, with
`git pull && sudo ./service.sh`. See
[Upgrade an Existing Panel](/service/existing-install).

## Can I make it look like my organization?

Yes. Name, logo, favicon, login page, and the full color theme are configurable
from the admin settings — see [Branding & Theming](/features/admin/branding).
An instance should read as your platform, not as someone else's software with
your logo pasted on.

## Can I extend it with my own code?

In two places, and they're often confused:

- **[Panel plugins](/plugins/)** — your own web apps embedded as native panel
  pages. They inherit the panel session and design system, so there's no fork to
  maintain.
- **[Game plugins](/servers/game-server-nodes/plugin-runtimes)** — your own CS2
  server-side plugins running alongside 5Stack's, on either CounterStrikeSharp
  or SwiftlyS2.

There's also a [GraphQL API](/advanced/api) if you want to build against your
own data from outside.

## Something is broken. Where do I start?

Run `5stack status` on the panel server first, and check the
[5Stack service troubleshooting](/common-issues/5stack-service) page. Then run the
[debug script](/common-issues/debug-script) with `sudo 5stack run debug`: it
collects the state that any support conversation is going to ask for anyway. The
[Troubleshooting](/common-issues/debug-script) section covers the failures that
come up most: [login problems](/common-issues/unable-to-login),
[updates not applying](/common-issues/system-not-updating), and
[RCON commands failing](/common-issues/rcon-fails).

## Where do I get help?

[Discord](https://5stack.gg/discord-invite) is the fastest route to a human, and
the people running other 5Stack instances are in there. Bugs and feature
requests belong on
[GitHub](https://github.com/5stackgg/5stack-panel/issues).
