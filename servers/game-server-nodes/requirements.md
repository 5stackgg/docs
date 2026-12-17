# Requirements

A game server node must have an x86_64 CPU and meet the [K3s requirements](https://docs.k3s.io/installation/requirements), plus the following. ARM servers aren't supported.

## Sizing

Count **1 CPU thread** and **3 GB of memory** for each Counter-Strike server.
With [CPU Pinning](/servers/cpu-pinning) on, count a **full CPU core** instead
of a thread. One core and 1 GB stay with the node itself, and a GPU node keeps
another 8 GB for streams. Each node also needs around 150 GB of disk for the
game files and demo recordings.

## Storage

Put CS2's server files and k3s on an SSD or NVMe disk. A hard drive is fine for demo recordings, but on a hard drive CS2 and streams start slower and matches can time out. See [Storage](/servers/game-server-nodes/storage).

## Panel Tailscale Setup

Before setting up a Game Server Node, make sure your panel has Tailscale set up. You paste a Tailscale access token on the setup page's Game Server Nodes step, as described in [Game server nodes](/install/#game-server-nodes). For a panel without Tailscale, see [Panel Upgrade](/servers/game-server-nodes/panel-upgrade).
