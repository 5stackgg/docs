# CPU Pinning

CPU pinning gives each Counter-Strike server a full CPU core of its own. Frames stay steadier when the node is busy. The price is room: a node fits fewer servers, as few as half.

It's an extra, not a must. Without it, servers already run well as long as the node isn't overfull ([see what we measured](#what-we-measured)). Turn it on when your nodes have cores to spare, and leave it off when you need the room.

Turn it on in **Settings → Application → Server settings**. The same page shows how many servers each of your nodes fits with and without it.

## How many servers fit

Each pinned server takes one full core and 3 GB of memory, or whatever you [set](#memory). One core and 1 GB stay with the system, and a [GPU node](/servers/gpu-nodes/) keeps another 8 GB free for streams. A node that also runs the panel fits a few less.

| CPU                  | Memory | Pinning off | Pinning on |
| -------------------- | ------ | ----------- | ---------- |
| 4 cores, 8 threads   | 16 GB  | 4           | 3          |
| 6 cores, 12 threads  | 32 GB  | 9           | 5          |
| 8 cores, 16 threads  | 64 GB  | 14          | 7          |
| 16 cores, 32 threads | 64 GB  | 20          | 15         |

The table uses 3 GB for each server.

Dedicated servers take a core too. When every core is taken, the next match waits for a server to free up. A dedicated server still starts, but without a core of its own.

## Memory

Every game server starts with 3 GB of memory. Change it for match servers in **Settings → Application → Server settings**, and for a public server on its own settings page, for example a 32-player server with plugins. Leave the field empty to keep 3 GB. Only administrators can change it. A public server restarts when you save a new amount.

With pinning on, that amount is also the server's limit. If a server gets close to it, 5Stack raises it 1 GB at a time while the server runs, up to double what it started with, as long as the node has memory left. This needs Kubernetes 1.34 or newer on the node. A server that's already running keeps the amount it started with until it restarts. With pinning off, servers have no memory limit, and the memory fields are hidden.

The bell tells administrators when:

- a server came close to its memory, so 5Stack raised it. Raise the amount it starts with so it doesn't happen again.
- a server is close to its limit and can't be given more.
- a server ran out of memory and was stopped.

## Why a full core

Most CPUs run two threads on each core, and Linux and Kubernetes count each thread as a CPU. A 6-core CPU shows up as 12 CPUs. Give a server one of those and it only has half a core. Whatever runs on the other half slows it down.

A Counter-Strike server also isn't one thread. The game itself is, but GOTV, the demo recording and the live broadcast each run beside it. On half a core they all wait for each other.

So 5Stack reserves every thread of the core: 2 CPUs on most processors, or 1 on a processor with one thread per core.

::: warning Virtual machines
A virtual machine often hides that its CPUs are two threads of the same core. Set its CPU topology to match the host (threads: 2), or each server gets half a core.
:::

## What we measured

We ran two Counter-Strike servers with live broadcast on a 6-core, 12-thread node, one with 10 bots and one with 20, next to other work that kept the CPU busy. The table shows how many times a minute a server froze for longer than 31 ms (two ticks), on average.

| Setup                                 | 10 players, CPU half busy | 10 players, CPU full | 20 players, CPU half busy | 20 players, CPU full |
| ------------------------------------- | ------------------------- | -------------------- | ------------------------- | -------------------- |
| Nothing reserved (5Stack before this) | 3                         | nearly stopped       | 3                         | nearly stopped       |
| One thread pinned (half a core)       | 4                         | 5                    | 13                        | 11                   |
| **Pinning off**: one thread reserved  | 3                         | 5                    | 2                         | 10                   |
| **Pinning on**: a full core           | 2                         | 2                    | 3                         | 6                    |

- **Reserving CPU matters most.** With nothing reserved, a full node brought servers to a near stop. With one thread reserved they kept running at 64 ticks. Every server gets that now, pinned or not.
- **A full core about halves the freezes on a full node.** When the node has CPU to spare, you won't notice a difference.
- **Pinning one thread is worse than not pinning.** With 20 players it froze more often than a server that could use any free CPU. That's why there is no option for it.

These are bots and made-up load on one machine, with 4 to 8 one-minute runs for each number. Read them as a direction, not as a promise for your hardware.

## Without pinning

Every server still reserves one CPU thread while the node has one free. It can use more when the node is quiet, and other work can't push it aside when the node is busy. Once the threads run out, servers still start but with nothing reserved, so don't run more servers than the node has room for.

## Set up a node

On the node, add the following configuration:

::: code-group

```[/etc/rancher/k3s/config.yaml]
kubelet-arg:
  - "cpu-manager-policy=static"
  - "cpu-manager-reconcile-period=5s"
  - "system-reserved=cpu=1"
```

:::

### Applying the changes

After making the configuration changes, follow these steps to apply them:

1. Remove the existing CPU manager state:

   ```bash
   rm /var/lib/kubelet/cpu_manager_state
   ```

2. Restart the K3s agent service:
   ```bash
   systemctl restart k3s-agent
   ```

## Nodes that reserve two cores

Nodes set up before this change also reserve `kube-reserved=cpu=1`, so they fit one server fewer, and the panel warns about it on the node. To free the extra core, run this as root on the node while it has no matches:

```bash
sed -i '/kube-reserved/d' /etc/rancher/k3s/config.yaml && rm -f /var/lib/kubelet/cpu_manager_state && systemctl restart k3s-agent
```
