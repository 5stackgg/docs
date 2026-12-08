# Game Server Node Port Forwarding

Game server nodes use ports between 20000 and 26999. Give each node its own
part of that range, and forward that part to the node.

## How many servers fit

Each server takes three ports in a row: its game port, its TV port, and a port
for a second TV that feeds instant replays. Nobody connects to the third port,
so you can forward only the first two of each server, but forwarding the whole
range is simpler. A node fits one server for every three ports, so
`20000-20029` fits 10 servers.

## Port Forwarding

Forward only UDP traffic to the game server node ports. TCP, including RCON, goes over Tailscale, so you don't forward it.

## Nodes on ports 30000-32767 {#moving-off-30000}

Earlier versions of these docs said to use ports 30000-32767. Kubernetes keeps
that range for its own services, so a game server there can clash with them. A
node on those ports keeps working, but the panel shows a warning on it and
sends a notice to admins. To move it:

1. Open the node on **Game Server Nodes** and press **Move Ports**. It shows a
   new range in 20000-26999 that fits the same number of servers.
2. Forward the new range (UDP) to the node on your router or firewall. Leave
   the old forward in place for now.
3. Tick that you've forwarded it, then press **Move Ports**.

Free servers move straight away, and a server in a match moves when the match
ends. A dedicated server on the node gets new ports, so anyone who joins it by
address needs the new one. Once every server has moved, remove the old forward.
