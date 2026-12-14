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

In Proxmox, click **Create CT**. These are the settings to change:

- **Unprivileged container**: untick it. k3s needs a privileged container.
- **Template**: Ubuntu LTS is recommended. If the list is empty, download one
  first under your storage's **CT Templates**.
- **Disk size**: around 150 GB, for the game files and demo recordings.
- **Cores**: clear the field, so it says **unlimited**. See
  [CPU cores](#cpu-cores).
- **Memory**: the default of 512 MB is far too little. Each game server takes
  about 1 GB when empty and more with players, and each GPU render asks for
  8 GB. See [Sizing](./requirements#sizing).
- **Swap**: set it to `0`. Kubernetes doesn't let the containers it runs use
  swap by default.
- **Network**: pick **DHCP** for IPv4, or type an address and gateway. The
  default, **Static** with no address, leaves the container offline.

### If the container already exists

An unprivileged container can't be switched over. You back it up and restore it
as privileged instead.

::: danger Check for extra disks first
The restore deletes all of the container's disks and recreates them from the
backup. A backup leaves out extra disks unless you ask for them, so their data
would be gone for good. In `/etc/pve/lxc/120.conf`, look at each line that starts
with `mp0:`, `mp1:` and so on:

- If it has `backup=0`, change that to `backup=1`. Otherwise add `,backup=1` to
  the end of the line.
- If it starts with a folder on the host, such as `mp0: /srv/demos,…`, leave it
  alone. The restore keeps the line and doesn't touch the folder.

Copy anything you need off disks listed as `unused0:`, which are never backed up.
The container's snapshots are lost too.
:::

Stop the container and back it up:

```bash
pct stop 120
vzdump 120
```

For each extra disk, `vzdump` has to say `including mount point`. If it doesn't,
stop here: that disk isn't in the backup.

When the backup has finished successfully, restore it. `vzdump` shows the name
of the file it wrote, and the storage is the one the container's disk is on now,
such as `local-lvm`:

```bash
pct restore 120 <backup file> --unprivileged 0 --force --storage <storage>
```

## 2. Load the kernel modules on the host

A container can't load kernel modules itself. This loads the ones k3s and
Tailscale need, now and at every boot:

```bash
printf '%s\n' overlay br_netfilter nf_conntrack vxlan ip_tables iptable_nat iptable_filter iptable_mangle xt_conntrack xt_mark xt_comment nf_tables tun > /etc/modules-load.d/5stack-k3s.conf
modprobe -a $(cat /etc/modules-load.d/5stack-k3s.conf)
```

## 3. Change the container's settings

Open the container's config file on the Proxmox host with
`nano /etc/pve/lxc/120.conf` and add these lines:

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
- If the file already has a `dev` line for `/dev/net/tun` or `/dev/kmsg`, don't
  add a second one. If `dev0` or `dev1` is another device, use the next free
  number.
- Remove any `lxc.mount.entry` line for `/dev/net`, `/dev/net/tun` or
  `/dev/kmsg`.
- If the file has snapshots, which start with a name in `[ ]`, add the lines
  above the first one.

Then start the container, now and whenever the host boots. If it's already
running, use `pct reboot 120` in place of `pct start 120`:

```bash
pct set 120 --onboot 1
pct start 120
```

Proxmox may warn that `lxc.apparmor.profile` overrides `features:nesting`. That
is expected.

Last, install `curl` inside the container. Proxmox's Ubuntu templates leave it
out, and the next steps need it:

```bash
pct exec 120 -- sh -c 'apt update && apt install -y curl'
```

If it can't reach the internet, the container may still be getting its address.
Wait a few seconds and run it again.

### What each line does

#### For Tailscale

| Line                 | Why it's needed                                                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dev0: /dev/net/tun` | Tailscale creates its network interface, `tailscale0`, through this device. Without it Tailscale can't start, and the node can't reach the panel. |

#### For k3s

| Line                               | Why it's needed                                                                                                                                                                         |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `features: nesting=1`              | Marks the container as one that runs containers of its own, which is how k3s runs every game server. With AppArmor off it changes nothing by itself, but our check scripts look for it. |
| `dev1: /dev/kmsg`                  | The host's kernel log. k3s reads it to see when a process ran out of memory, and doesn't start without it.                                                                              |
| `lxc.apparmor.profile: unconfined` | Turns AppArmor off for this container. With it on, k3s can't mount the file systems its containers run on.                                                                              |
| `lxc.cap.drop:`                    | Proxmox takes a few root permissions away from every container. Leaving the value empty gives them back, because some 5Stack containers run with full root permissions.                 |
| `lxc.mount.auto: proc:rw sys:rw`   | Makes `/proc` and `/sys` writable. k3s changes kernel settings there when it starts.                                                                                                    |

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

For a GPU node with an AMD card, also add this line and skip the `dev` lines in
[step 4](#amd):

::: code-group

```ini [/etc/pve/lxc/120.conf]
lxc.mount.entry: /dev/dri dev/dri none bind,optional,create=dir
```

:::

These lines still work on newer versions, so a container that already has them
needs no change.

::: warning Pass each device only once
A container doesn't start with two `dev` lines for the same device, or with a
`dev` line and an `lxc.mount.entry` line for it.
:::

## 4. Pass the GPU to the container {#gpu}

Skip this step if the container won't be a [GPU node](/servers/gpu-nodes/).

The Proxmox host keeps the GPU's driver and shares the card with the container.
Don't pass the card to a virtual machine or bind it to `vfio-pci`.

::: tip If the container stops starting after the host reboots
A container doesn't start while a device on one of its `dev` lines is missing
from the host, and a card's numbers can change, for example from `card0` to
`card1`. Run `ls /dev/dri` on the host again and correct the lines.
:::

### AMD

Proxmox comes with the AMD driver, so there is nothing to install.

1. On the Proxmox host, find the card's two devices, such as `card0` and
   `renderD128`:

   ```bash
   ls /dev/dri
   ```

   With more than one GPU, `ls -l /dev/dri/by-path` shows which devices belong
   to which card.

2. Look up the numbers of the container's `render` and `video` groups, with the
   container running:

   ```bash
   pct exec 120 -- getent group render video
   ```

   In `render:x:992:`, the number is `992`. Yours can be different.

3. Add both devices to `/etc/pve/lxc/120.conf`, with the next free `dev`
   numbers. `renderD128` gets the `render` number and `card0` the `video` one. If
   the file already has an `lxc.mount.entry` line for `/dev/dri`, skip this step:

   ::: code-group

   ```ini [/etc/pve/lxc/120.conf]
   dev2: /dev/dri/renderD128,gid=992
   dev3: /dev/dri/card0,gid=44
   ```

   :::

4. Restart the container with `pct reboot 120`.

`/dev/kfd` isn't needed. It is for GPU computing, not for rendering.

To check the result, you can run the same two scripts as for
[NVIDIA](#nvidia). `proxmox-gpu-lxc.sh` also asks for
`lxc.cgroup2.devices.allow: a` and a line for `/dev/kfd`. This setup works
without them, and it's safe to let `--apply` add them.

### NVIDIA

NVIDIA has more to set up, so use our script after steps 1 to 3. It also makes
the host create the card's devices at every boot, and sets the host's
[CPU governor](#cpu-governor-and-low-latency) to `performance`.

1. On the Proxmox host, install what the driver's installer needs:

   ```bash
   apt update
   apt install -y build-essential dkms proxmox-default-headers proxmox-headers-$(uname -r)
   ```

   If `apt` can't find the headers and you have no Proxmox subscription, open the
   host's **Updates → Repositories**, click **Add** and pick **No-Subscription**.
   Then run both commands again.

2. Find the Linux driver for your card on
   [NVIDIA's site](https://www.nvidia.com/en-us/drivers/) and copy its download
   link. Download it on the host and install it with `--dkms`, so it keeps working
   after a Proxmox kernel update:

   ```bash
   wget <download link>
   sh NVIDIA-Linux-x86_64-<version>.run --dkms
   ```

   If it offers to turn off the `nouveau` driver, accept, reboot the host and run
   it again. Reboot once it's done, and check that `nvidia-smi` lists the card.

3. Still on the host, download the script and run it. The first run only
   checks, and `--apply` makes the changes:

   ```bash
   curl -fsSLO https://raw.githubusercontent.com/5stackgg/5stack-panel/main/gpu-node/proxmox-gpu-lxc.sh
   bash proxmox-gpu-lxc.sh 120
   bash proxmox-gpu-lxc.sh 120 --apply
   pct reboot 120 || pct start 120
   ```

4. Open a shell inside the container with `pct enter 120`, and install the
   matching NVIDIA libraries and container toolkit:

   ```bash
   curl -fsSLO https://raw.githubusercontent.com/5stackgg/5stack-panel/main/gpu-node/gpu-node-check.sh
   bash gpu-node-check.sh --apply
   ```

If the host also has an AMD GPU, such as the one built into many Ryzen
processors, add `--vendor nvidia` each time you run either script.

After you update the driver on the host, run `gpu-node-check.sh --apply` inside
the container again: both need the same version.

## 5. Join the node

Open a shell inside the container with `pct enter 120`, and run the command from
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

::: warning Use the fixes in this table, not the lines the command prints
The command suggests `lxc.mount.entry` lines for `/dev/net/tun` and `/dev/kmsg`.
With the `dev` lines from step 3 in place, adding those too
[stops the container from starting](#proxmox-8-0-and-older).
:::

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

A container uses the host's kernel, so set both of these on the Proxmox host, not
in the container.

### CPU governor

Game servers run best with the [CPU governor](/servers/cpu-governance) on
`performance`. The NVIDIA script already set it. Otherwise, this sets it now and
at every boot:

```bash
cat > /etc/systemd/system/5stack-cpu-governor.service <<'EOF'
[Unit]
Description=Set the CPU governor to performance for game servers

[Service]
Type=oneshot
RemainAfterExit=yes
ExecStart=/bin/sh -c 'echo performance | tee /sys/devices/system/cpu/cpu*/cpufreq/scaling_governor'

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable --now 5stack-cpu-governor.service
```

### Low latency

The [low-latency](/servers/low-latency-kernel) boot option, `preempt=full`, is
optional. Where it goes depends on how the host boots. Run
`proxmox-boot-tool status` and look for `configured with`, not for
`currently booted with`:

- **`configured with: grub`**, or an error that
  `/etc/kernel/proxmox-boot-uuids` does not exist:

  ```bash
  echo 'GRUB_CMDLINE_LINUX_DEFAULT="$GRUB_CMDLINE_LINUX_DEFAULT preempt=full"' > /etc/default/grub.d/99-5stack-low-latency.cfg
  update-grub
  ```

- **`configured with: uefi`**: add `preempt=full` to the end of the one line in
  `/etc/kernel/cmdline`, then run `proxmox-boot-tool refresh`.

If it lists both, do both.

Reboot the host, and check that `cat /proc/cmdline` includes `preempt=full`.
