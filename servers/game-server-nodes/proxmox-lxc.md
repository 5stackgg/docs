# Proxmox LXC Containers

A [game server node](/servers/game-server-nodes/) or a
[GPU node](/servers/gpu-nodes/) can run in a Proxmox LXC container. k3s and
Tailscale need more access than Proxmox gives a container by default, so you
change some settings on the Proxmox host first.

::: tip A virtual machine needs none of this
Pick a container when the Proxmox host or its other containers use the GPU too.
A virtual machine takes the whole card for itself.
:::

::: danger Root in this container is root on the Proxmox host
These settings turn off most of what keeps a container away from the host. Run
only 5Stack in it, and don't give anyone access to it that you wouldn't give
access to the host.
:::

Run the commands on this page as root on the Proxmox host, unless a step says
otherwise. `120` stands for your container's ID.

## 1. Create a privileged container

In Proxmox, click **Create CT**:

- **Unprivileged container**: untick it. k3s needs a privileged container.
- **Template**: Ubuntu LTS is recommended.
- **Disk size**: around 150 GB, for the game files and demo recordings.
- **Cores**: clear the field, so it says **unlimited**. See
  [CPU cores](#cpu-cores).

### If the container already exists

An unprivileged container can't be switched over. Back it up and restore it as
privileged:

```bash
pct stop 120 && vzdump 120
pct restore 120 <the backup file vzdump wrote> --unprivileged 0 --force --storage <the storage of its disk now, such as local-lvm>
```

## 2. Load the kernel modules on the host

A container can't load kernel modules itself. This loads the ones k3s and
Tailscale need, now and at every boot:

```bash
printf '%s\n' overlay br_netfilter nf_conntrack vxlan ip_tables iptable_nat iptable_filter iptable_mangle xt_conntrack xt_mark xt_comment nf_tables tun > /etc/modules-load.d/5stack-k3s.conf
modprobe -a $(cat /etc/modules-load.d/5stack-k3s.conf)
```

## 3. Change the container's settings

Add these lines to the container's config file on the Proxmox host:

::: code-group

```ini [/etc/pve/lxc/120.conf]
features: nesting=1
dev0: /dev/net/tun
dev1: /dev/kmsg
lxc.apparmor.profile: unconfined
lxc.cap.drop:
lxc.mount.auto: proc:rw sys:rw
```

:::

- If the file already has a `features:` line, add `nesting=1` to that line,
  separated by a comma. `keyctl=1` and `fuse=1`, which some Proxmox scripts add,
  aren't needed and can stay.
- If `dev0` or `dev1` is taken, use the next free number.
- If the file has snapshots, which start with a name in `[ ]`, add the lines
  above the first one.

Then restart the container:

```bash
pct reboot 120
```

Proxmox may warn that `lxc.apparmor.profile` overrides `features:nesting`. That
is expected.

### What each line does

#### For Tailscale

| Line                 | Why it's needed                                                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dev0: /dev/net/tun` | Tailscale creates its network interface, `tailscale0`, through this device. Without it Tailscale can't start, and the node can't reach the panel. |

#### For k3s

| Line                               | Why it's needed                                                                                                                                                         |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `features: nesting=1`              | Lets the container run containers of its own, which is how k3s runs every game server.                                                                                  |
| `dev1: /dev/kmsg`                  | The host's kernel log. k3s reads it to see when a process ran out of memory, and doesn't start without it.                                                              |
| `lxc.apparmor.profile: unconfined` | Turns AppArmor off for this container. With it on, k3s can't mount the file systems its containers run on.                                                              |
| `lxc.cap.drop:`                    | Proxmox takes a few root permissions away from every container. Leaving the value empty gives them back, because some 5Stack containers run with full root permissions. |
| `lxc.mount.auto: proc:rw sys:rw`   | Makes `/proc` and `/sys` writable. k3s changes kernel settings there when it starts.                                                                                    |

::: warning `proc:rw` changes the whole Proxmox host
k3s sets `vm.overcommit_memory=1`, `kernel.panic=10` and
`kernel.panic_on_oops=1`. They aren't per container: after a serious kernel
error (an oops), the Proxmox host reboots after 10 seconds, with every container
and virtual machine on it.
:::

### Proxmox 8.0 and older

The `dev0:` and `dev1:` lines need Proxmox 8.1 or newer. On an older version,
use these in their place:

::: code-group

```ini [/etc/pve/lxc/120.conf]
lxc.cgroup2.devices.allow: a
lxc.mount.entry: /dev/kmsg dev/kmsg none bind,optional,create=file
lxc.mount.entry: /dev/net/tun dev/net/tun none bind,optional,create=file
```

:::

They still work on newer versions, so a container that already has them needs no
change. Use one form or the other for a device, not both.

## 4. Pass the GPU to the container {#gpu}

Skip this step if the container won't be a [GPU node](/servers/gpu-nodes/).

The Proxmox host keeps the GPU's driver and shares the card with the container.
Don't pass the card to a virtual machine or bind it to `vfio-pci`.

### AMD

Proxmox comes with the AMD driver, so there is nothing to install.

1. On the Proxmox host, find the card's two devices, such as `card0` and
   `renderD128`:

   ```bash
   ls /dev/dri
   ```

   With more than one GPU, `ls -l /dev/dri/by-path` shows which devices belong
   to which card.

2. Inside the container, look up the numbers of the `render` and `video` groups:

   ```bash
   getent group render video
   ```

   In `render:x:992:`, the number is `992`.

3. Add both devices to `/etc/pve/lxc/120.conf`, with the next free `dev`
   numbers. `renderD128` gets the `render` number and `card0` the `video` one:

   ::: code-group

   ```ini [/etc/pve/lxc/120.conf]
   dev2: /dev/dri/renderD128,gid=992
   dev3: /dev/dri/card0,gid=44
   ```

   :::

4. Restart the container with `pct reboot 120`.

`/dev/kfd` isn't needed. It is for GPU computing, not for rendering.

### NVIDIA

NVIDIA has more to set up, so use our script. It also does
[step 2](#_2-load-the-kernel-modules-on-the-host) and
[step 3](#_3-change-the-container-s-settings) if you haven't yet.

1. On the Proxmox host, install the `proxmox-headers` package for your kernel,
   then the driver with NVIDIA's `.run` installer. Reboot, and check that
   `nvidia-smi` lists the card.
2. Still on the host, download the script and run it. The first run only
   checks, and `--apply` makes the changes:

   ```bash
   curl -fsSLO https://raw.githubusercontent.com/5stackgg/5stack-panel/main/gpu-node/proxmox-gpu-lxc.sh
   bash proxmox-gpu-lxc.sh 120
   bash proxmox-gpu-lxc.sh 120 --apply
   pct reboot 120
   ```

3. Inside the container, as root, install the matching NVIDIA libraries and
   container toolkit:

   ```bash
   curl -fsSLO https://raw.githubusercontent.com/5stackgg/5stack-panel/main/gpu-node/gpu-node-check.sh
   bash gpu-node-check.sh --apply
   ```

Run `gpu-node-check.sh --apply` inside the container again after you update the
driver on the host: both need the same version.

::: tip Passing the NVIDIA devices yourself
A container doesn't start while a device on one of its `dev` lines is missing
from the host, and the NVIDIA driver doesn't create all of its devices at boot.
The script adds a service to the host that does.
:::

### Check an AMD container

The same two scripts check an AMD container. `proxmox-gpu-lxc.sh` also asks for
`lxc.cgroup2.devices.allow: a`, which the `dev` lines make unnecessary. It is
safe to let `--apply` add it.

## 5. Join the node

Inside the container, run the command from
[Add a Game Server Node](./create-game-server-node#add-the-node). It checks the
container first. If something is missing, it says so and stops:

| Message                                          | Fix                                                                            |
| ------------------------------------------------ | ------------------------------------------------------------------------------ |
| **The container is unprivileged**                | [Restore it as privileged](#if-the-container-already-exists)                   |
| **AppArmor confines the container**              | Add `lxc.apparmor.profile: unconfined`                                         |
| **/dev/net/tun cannot be opened**                | Add the `/dev/net/tun` line                                                    |
| **/dev/kmsg cannot be opened**                   | Add the `/dev/kmsg` line                                                       |
| **/proc/sys is read-only**                       | Add `lxc.mount.auto: proc:rw sys:rw`                                           |
| **The overlay kernel module is not loaded**      | [Load the kernel modules](#_2-load-the-kernel-modules-on-the-host) on the host |
| **The br_netfilter kernel module is not loaded** | [Load the kernel modules](#_2-load-the-kernel-modules-on-the-host) on the host |

Restart the container after changing its settings, then run the command again.

For a GPU node, [turn it on](/servers/gpu-nodes/#turn-it-on) once it has joined.

## CPU cores

Leave the container's cores unlimited. 5Stack gives each game server
[its own CPU cores](/servers/cpu-pinning), and k3s counts every core of the
host, including ones the container isn't allowed to use. To remove a limit:

```bash
pct set 120 --delete cores
```

If you have to limit it, also name the cores. With only `cores`, Proxmox picks
them itself and can change them while the container runs. This keeps the
container on the first five:

::: code-group

```ini [/etc/pve/lxc/120.conf]
cores: 5
lxc.cgroup2.cpuset.cpus: 0-4
```

:::

Game servers can still end up sharing cores in a limited container.

## CPU governor and low latency

A container uses the host's kernel, so set the
[CPU governor](/servers/cpu-governance) and the
[low-latency boot option](/servers/low-latency-kernel) on the Proxmox host, not
in the container.
