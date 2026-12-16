# AMD GPU Setup

A [GPU node](/servers/gpu-nodes/) with an AMD Radeon GPU needs only the `amdgpu`
kernel driver. Unlike [NVIDIA](/servers/gpu-nodes/nvidia), there is nothing else
to install.

## Supported GPUs

What an AMD GPU can do depends on its video encoder:

| GPU family                                                   | Status                                                   |
| ------------------------------------------------------------ | -------------------------------------------------------- |
| Strix Halo (Ryzen AI Max)                                    | Supported, H.264 and HEVC                                |
| Other RDNA2, RDNA3 and RDNA3.5 GPUs, discrete and integrated | Experimental, H.264 and HEVC                             |
| RDNA4 (Radeon RX 9000 series)                                | Experimental, HEVC at 1080p, H.264 at other common sizes |
| RDNA1 (Radeon RX 5000 series) and Vega-based APUs            | Untested                                                 |
| Radeon RX 6400 / 6500 XT, and Vega or older discrete GPUs    | Not recommended, video is encoded on the CPU             |

Experimental GPUs should work but haven't been through the same testing. A GPU
whose encoder can't be used still renders CS2, but every capture is encoded on
the CPU, which isn't recommended for live streaming.

See [Supported GPUs](/servers/gpu-nodes/supported-gpus#amd) for how fast each
card runs CS2.

## 1. Check the kernel driver

::: tip Proxmox LXC container
The driver goes on the Proxmox host, not in the container. Follow
[Pass the GPU to the container](/servers/game-server-nodes/proxmox-lxc#gpu)
instead of this step, then come back to [turn it on](#_2-turn-it-on).
:::

On each GPU node, run:

```bash
lspci -k | grep -A3 -E 'VGA|Display'
ls /dev/dri
```

You should see `Kernel driver in use: amdgpu` under your GPU, and a
`renderD128` (or similar) entry in `/dev/dri`. If the driver isn't loaded:

- **Cloud and virtual machine kernels** leave the module out. Install it with
  `sudo apt install linux-firmware linux-modules-extra-$(uname -r)`.
- **Recent GPUs** need a recent kernel. On Ubuntu LTS, install the HWE kernel.
- **`nomodeset`** on the kernel command line (`cat /proc/cmdline`) stops `amdgpu`
  from loading. Remove it from `GRUB_CMDLINE_LINUX_DEFAULT` in `/etc/default/grub`
  and run `sudo update-grub`.

Reboot after any of these.

## 2. Turn it on

On the panel's **GPU Nodes** page, pick **Use for Streaming and Clips** on the
node's card under **Found on your nodes**. See
[Turn it on](/servers/gpu-nodes/#turn-it-on). From the terminal, run
`sudo 5stack gpu use <node>`, or
[`sudo 5stack run setup-gpu-nodes`](/servers/gpu-nodes/#run-the-setup-script)
and pick **AMD**, or **Both NVIDIA and AMD** when the panel also has NVIDIA
nodes.

::: tip NVIDIA and AMD on one panel
A panel can have NVIDIA and AMD GPU nodes at the same time; each node keeps its
own brand. Live streams sent straight to Twitch use only the NVIDIA nodes;
[Studio](#studio) runs on both. Mixing needs the latest 5Stack service and
panel release: until both are installed, the GPU Nodes page and
`5stack gpu use` keep to the brand the panel already uses.
:::

::: warning Older panel releases
If the setup script has no **Both NVIDIA and AMD** choice, update the panel
first. That older script gives every selected node the brand you pick, so
picking **AMD** on a panel with NVIDIA nodes turns them into AMD nodes with no
GPU.
:::

### Integrated GPUs

In the confirm that **Use for Streaming and Clips** opens, tick **Built into
the processor** before **Use It** (`--integrated` with `5stack gpu use`, or the
integrated question in the setup script) only when the node should render on the
GPU integrated into its CPU (an APU):

- **A node whose only AMD GPU is integrated** needs the tick, or it reports no GPU.
- **A node with a discrete Radeon card** should be left unticked, even if its CPU
  also has an integrated GPU, as every Ryzen 7000 and 9000 desktop CPU does.
  Ticked, it renders on the integrated GPU instead, or reports no GPU if the CPU
  has none.

On an integrated GPU, the VRAM shown on the **GPU Nodes** page is only the
memory reserved for it in the BIOS. The rest of what it uses comes from system
RAM, which CS2 also uses. Renders default to a 16 GiB memory limit and an
8 GiB request.

To change that on AMD nodes, set both as whole numbers with `Mi` or `Gi`, with
the request no larger than the limit:

```bash
sudo 5stack config set GAME_STREAMER_AMD_MEMORY_LIMIT=24Gi GAME_STREAMER_AMD_MEMORY_REQUEST=12Gi
```

The limit is also **Config → AMD GPU memory** in the
[`5stack` menu](/service/command#the-menu). Leave both unset to keep the
defaults. Any other value, including a request larger than the limit, stops
the panel's API from starting, and its log names the values it rejected.

If something else on the machine also uses the integrated GPU heavily, viewers
can see short stutters while it saturates the GPU.

## Video encoding

AMD nodes encode with VA-API, in H.264 or H.265 / HEVC. A request for HEVC on
a GPU that can't encode it gets H.264 instead.

Under **Settings → Application → Video Encoding**:

- **Auto** encodes on the GPU. If the GPU encoder fails to start or dies
  mid-capture, that capture is redone once on the CPU and the next one goes back
  to the GPU. A GPU without a usable encoder encodes on the CPU every time.
- **GPU only** fails the job instead of using the CPU.
- **CPU only** always encodes on the CPU in H.264.

The **GPU Nodes** page shows the card by name with its VRAM, load, temperature
and power, and the encoder each live stream and demo capture used.

### Studio

A Studio program encodes on an AMD GPU only on a node where:

- If AppArmor is on, as Ubuntu and Debian have it by default, the profile the
  panel installs for Studio's publisher loaded. A node without AppArmor, such as
  a Debian [Proxmox container](/servers/game-server-nodes/proxmox-lxc), needs
  nothing.
- The groups of the GPU's render devices (`/dev/dri/renderD*`) were found.
- The GPU has a valid PCI address.

Otherwise the program takes another free GPU if the panel has one. If not, it
encodes on the CPU of an online GPU node with enough free CPU cores, which may
not be this one, and if no node has them, the program doesn't start.
