# What 5Stack Receives

The 5Stack Service on each of your servers talks to the 5Stack cloud at
`get.5stack.gg`. This page lists what it sends and how long 5Stack keeps it.
Your players' accounts, matches and chat stay on your panel.

## Always, while a server is registered

These are sent whether or not crash reports are on.

| What                     | Details                                                                                                                                                                                                                                                           |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The server               | Its hostname, operating system, CPU architecture, 5Stack Service version, release and update channel, and when it last checked in (about once an hour).                                                                                                           |
| Your panel's addresses   | The web and API addresses of your panel, so [Console People](/service/console-people) can open the console from 5stack.gg and 5Stack support can reach your site.                                                                                                 |
| Owner and Console People | The Steam ID, name and role of whoever claimed the panel and of everyone on **Config → People**.                                                                                                                                                                  |
| Internet exposure check  | Your server's public IP address and which of its ports answer from the internet, with the name of the program listening on each. It runs after each update and when you press **Check Again**.                                                                    |
| Game node health         | Whether each game server node is healthy, its GPU names and drivers, and how much space the 5Stack folders use.                                                                                                                                                   |
| Update failures          | Which release failed to install, at which step, and whether it rolled back.                                                                                                                                                                                       |
| Changes to 5Stack's code | The panel's own services run as each release defines them. When something else changes the code they run, the service puts it back and sends what was changed: the service, its start command, image, mounted folders and the names of any environment variables. |
| Activity                 | What the service did: setup, updates, firewall changes, node address changes, backups, and who opened the console or downloaded a backup (their Steam ID and name).                                                                                               |

## With crash reports on

[Crash reports](/service/diagnostics) are on by default.

| What                | Details                                                                                                                                                                                                                                                         |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Crash reports       | When a panel service crashes or restarts: which one, why, its recent events and up to 200 log lines from before the crash. Repeats are only counted.                                                                                                            |
| Game node details   | When a node becomes unhealthy: the state of Tailscale and k3s, and the last 15 lines of its system log.                                                                                                                                                         |
| Game server crashes | A list of the CS2 crash reports on your servers: when, why and how big.                                                                                                                                                                                         |
| Debug bundles       | When 5Stack support asks while helping you, or when you send one from the [browser console](/service/console#tools): your nodes with their CPU and memory, the panel's pods and events, and recent logs from the api, hasura, web, game node connector and DNS. |
| Crash dumps         | Only when 5Stack support asks for one game server crash: its files. The memory dump of the game server is sent as it is.                                                                                                                                        |

Before a report leaves your server, secrets and player data are removed:
passwords, keys and tokens, Steam IDs, player names from game logs, chat, email
addresses and IP addresses. Server names, node names, file paths and your panel's addresses
are left in.

## Only when you use a feature

- **Setup, adding a node and moving to a new server.** The server's details
  (operating system, CPU, memory, disks, GPUs, its local IP address, firewall
  and SSH ports) are sent to show on the setup page.
  Your answers are encrypted in your browser for your server, so 5Stack can't
  read them.
- **Cloud Backups.** Backups are encrypted on your server with your recovery
  key, which never leaves it. 5Stack stores the encrypted file, its size and a
  checksum.
- **Browser console.** What you run and what it shows are encrypted between
  your browser and your server. Your browser's IP address is passed on to your
  server.

## How long it's kept

| What                                       | Kept                                                                                                                                                                                                                                                                 |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Crash reports, debug bundles, node details | 30 days                                                                                                                                                                                                                                                              |
| Crash dumps                                | 7 days                                                                                                                                                                                                                                                               |
| Setup sessions and console messages        | Deleted when they end                                                                                                                                                                                                                                                |
| Cloud Backups                              | Every backup for 5 days, one a week for 14 days and one a month for 60 days; all of them until 7 days after Cloud Backups end                                                                                                                                        |
| Everything else on this page               | While the server is registered, and for 30 days after it's uninstalled, or longer while it still has Cloud Backups, so they can be restored. After that, 5Stack keeps only the server's ID, role, release and dates, with no names, Steam IDs, addresses or activity |

To ask what 5Stack holds about you, or to have it deleted, email [hello@5stack.gg](mailto:hello@5stack.gg).
