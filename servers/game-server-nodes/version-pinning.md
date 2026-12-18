# Server Version Pinning

By default, every enabled game server node **auto-updates to the latest CS2 build** and runs the latest 5Stack game server plugin. A Counter-Strike update may not work correctly with your compiled plugins. Pinning lets you freeze a node on a known-good build until things catch up.

Pinning is configured **per node**. There is no global pin, so you can hold one node back while the rest track the latest build.

## How a pinned build installs

Every build in the **Version** dropdown is one of Steam's public CS2 branches, so pinning needs no Steam account. The node switches its existing install to that branch and downloads only the files that changed, the same way a normal update does.

The node needs free disk space for those changed files, and a big CS2 update can change up to about 20 GB. If it runs out, the update fails with **Not enough disk space** and says how much is free.

## Pinning a CS2 build

1. Go to **Game Server Nodes** in the admin navigation.
2. Click the node in the table to open its inspector. The table's **CS2** column shows the build each node is on.
3. In the inspector's **CS2** section, open the **Version** dropdown and choose the build you want.

The newest build is tagged **(current)**, and the build a node is pinned to is marked with a 📌 pin icon.

To remove a pin, choose **Use latest version** at the top of the same dropdown.

### Applying the pin

Pinning sets the node's **target** build; it does not move the node on its own. If the node is running a different build than the one you pinned, the **CS2** section reads **Update available**, the table marks the node **Behind**, and **Update** starts the update.

- The node must be **Online** for **Update** to be clickable.
- While the update runs, the section shows **Updating to {build}**, with **Watch log** to follow along.
- Rolling _back_ to an older build works exactly the same way, pin it, then run the update.

If an update fails, the node is marked **Update failed**, and its inspector says
how long ago, with the last lines of the log, **Open log** and **Retry**.
Administrators also get a **Game Update Failed** notification naming the node.

If a node has no CS2 installed yet, you'll see an **Install CS2** button instead of the dropdown.

## Pinning the plugin version

The **Plugin** dropdown, in the same **CS2** section of the inspector, controls which 5Stack game server plugin the node runs. Unpinned, it reads **Latest**; pick a version from the dropdown to pin it, or choose **Use latest plugin version** to go back to automatic.

The dropdown only lists releases for the [plugin runtime](/servers/game-server-nodes/plugin-runtimes) you have selected. A pinned node stays on the runtime it was pinned under, even if you switch runtimes later. Clear the pin to move it.

Each version shows a green **Supports: {build_id}+** line with the oldest CS2 build it works with. Use that to match a plugin to whatever build you pinned above.

If no plugin release supports the build yet, pick **RCON only** in the same dropdown to run the node's Ranked matches without the plugin, and switch back once one does. See [Running Without the Plugin](/servers/game-server-nodes/rcon-only).

If the node's current plugin can't run against its current CS2 build, the plugin reads **Not supported**, and the inspector warns "The pinned plugin doesn't support build {build}."

::: warning
Pinning a node to an older CS2 build while leaving the plugin on **Latest** is the most common way to end up in an unsupported combination. If you pin the build, pin a compatible plugin version too.
:::

## What happens when CS2 updates

When 5Stack detects a new CS2 build it marks it as current, notifies administrators, and then:

- **Nodes with no pin** update to the new build automatically.
- **Nodes pinned to the build they're already on** are skipped, and stay where they are.
- **Nodes pinned to a build they're not on yet** are moved to their pinned build.

The **CS2 build** card at the top of the Game Server Nodes page always shows the current version and when it was released. See [Managing Nodes](/servers/game-server-nodes/managing) for the rest of the inspector.
