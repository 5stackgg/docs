# Add a Game Server Node

You add a game server node by running one command on it and typing the code it
shows into the panel. No keys or tokens are copied by hand.

<ArchitectureDiagram flows="running,join" />

Pick **Add a node** to see what happens when a node joins, and click a box to see
what it does.

## Before you start

- The node meets the [game server node requirements](./requirements.md). It runs
  Linux on x86_64, with `curl` and OpenSSL 3 or newer. A fresh Ubuntu LTS install
  is recommended. ARM servers aren't supported.
- Your panel has Tailscale set up. You paste a Tailscale access token during
  [install](/install/#game-server-nodes), or add an OAuth client later with
  `sudo 5stack config tailscale` on the panel server.

## Add the node

1. In the panel, go to **Game Server Nodes** and click
   **Create game server node**.
2. Copy the command the dialog shows. `5stack nodes join-command` on the panel
   server prints the same one. It looks like this:

   ```bash
   curl -fsSL https://get.5stack.gg | sudo sh -s -- join --panel-key q7Hc2Lw9Zf0mR1xT…
   ```

3. SSH into the node as a user who can use sudo, and run the command. It shows a
   6-digit code and a key fingerprint.
4. Type the code into the dialog's **Join code** box.
5. The dialog shows the node's hostname, address, system and key fingerprint.
   Compare the fingerprint with the one on the node's screen.
   - If they match, pick the node's region and click **Approve**.
   - If they don't, click **Cancel**. See
     [The fingerprint doesn't match](/common-issues/5stack-service#fingerprint-mismatch).
6. The dialog shows the node's progress until it comes online. The node's
   terminal ends with `Joined`.

The node starts out enabled, so the panel can put matches on it straight away.

Anyone who sees a code, on a stream or in a screenshot, could try to use it for a
different server. Comparing the fingerprint makes sure you approve the server you
are looking at.

## If the code expired

Codes work once and expire after 10 minutes. If you take longer, the node says
**the code expired before it was approved**. Run the same command on the node
again for a new code. Nothing was changed on the node.

## Without --panel-key

If you run the command without `--panel-key`, the node asks
`Matches the panel key shown in the Create Game Server Node dialog? [y/N]` once
you approve it. Compare the fingerprint it shows with the one under
**Panel key** in the dialog. The command from the dialog already includes the
key, so you won't see this question when you use it.

## Proxmox LXC containers

A Proxmox LXC container needs some changes on the Proxmox host before it can run
Tailscale and k3s. Follow [Proxmox LXC Containers](./proxmox-lxc) before you run
the command. If something is missing, the command lists it and stops.

## List the nodes

On the panel server, `5stack nodes list` lists every node and whether it is
Ready.

## Nodes added the old way

Nodes that joined with the old install script keep working. The panel installs
the agent on them for you, without SSH and without re-joining them, so they can
follow the panel if you [move it to a new server](/service/new-server). You can
also start this on the panel server with `5stack nodes adopt`.

## Remove a node

On the panel's **Game Server Nodes** page, remove the node. Turn on
**Also uninstall 5Stack from the server** to remove its k3s agent, Tailscale and
5Stack files too. Its game servers stop. This can take a few minutes, and you
can close the dialog while it runs. The node
is removed from the list once the uninstall finishes. If it fails, the node is
kept, and you can **Try Again** or **Remove Anyway**.

From the panel server, `sudo 5stack nodes remove <name>` does the same,
uninstall included. It asks you to type the node's name first.

To remove 5Stack from the node yourself instead, run `sudo 5stack uninstall` on
it. See [Uninstall](/uninstall).
