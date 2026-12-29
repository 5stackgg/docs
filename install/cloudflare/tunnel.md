# Cloudflare Tunnel

> **Requirements:** DNS managed by Cloudflare, SSL/TLS mode set to **Full**

You can expose your 5Stack installation through a [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/) (`cloudflared`) without opening inbound firewall ports. 5Stack doesn't set a tunnel up for you; for the setup it does, see [Which setup do I want?](/install/cloudflare/#which-setup-do-i-want).

Game servers upload whole demos in one request, and Cloudflare limits a request to 100 MB on the Free and Pro plans, so a demo larger than that fails to upload through a tunnel.

## Create the tunnel

1. Sign in to the [Cloudflare dashboard](https://dash.cloudflare.com) with the account that owns your domain.
2. Navigate to **Protect & Connect → Networking → Tunnels**.
3. Click **+ Create Tunnel**, enter a name, and click **Create Tunnel**.
4. Follow the on-screen installation guide and select **Install as a service**.

## Add routes

5. Open the tunnel, go to **Routes**, and click **Add route**.
6. Select **Published application** and fill in the fields. Repeat for each subdomain 5Stack provisions:

| Domain                     | Service address         |
| -------------------------- | ----------------------- |
| `yourdomain.com`           | `https://localhost:443` |
| `api.yourdomain.com`       | `https://localhost:443` |
| `ws.yourdomain.com`        | `https://localhost:443` |
| `tv.yourdomain.com`        | `https://localhost:443` |
| `demos.yourdomain.com`     | `https://localhost:443` |
| `hls.yourdomain.com`       | `https://localhost:443` |

::: info Tailscale users
Replace `localhost` with the node's local Tailscale IP address. These values can be updated later.
:::

## Disable TLS verification

5Stack serves its own certificate, so you must disable TLS verification on each route; otherwise the tunnel cannot reach the panel.

7. Go to **Protect & Connect → Zero Trust → Networks → Tunnels & Mesh**.
8. Find your tunnel and click **⋯ → Configure**.
9. In the **Published application routes** section, click **⋯ → Edit** on each route.
10. Scroll to **Origin request and connection settings → TLS** and enable **No TLS verify**.
11. In the same section, set **Origin Server Name** to that route's own domain, such as `api.yourdomain.com`. A plugin's address can answer **421 Misdirected Request** without it.

::: warning
These steps must be completed for **every** published application route in the list.
:::

Your 5Stack installation is now accessible through Cloudflare Tunnel.

Because traffic reaches the panel through Cloudflare, set `REVERSE_PROXY=true`. See [Reverse Proxy](/install/reverse-proxy).
