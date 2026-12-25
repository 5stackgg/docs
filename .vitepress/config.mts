import { defineConfig } from "vitepress";
import { writeRedirects } from "./redirects";
import { writeSearchIndex } from "./search-index";
import { withFullLinks } from "./sidebar";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "5Stack",
  titleTemplate: "5Stack | :title",
  description:
    "5Stack Community Edition is your own CS2 platform, on hardware you control. One install runs tournaments, draft rooms, LAN matchmaking, stats, replays and broadcast.",
  appearance: "dark",
  cleanUrls: true,

  sitemap: {
    hostname: "https://docs.5stack.gg",
    transformItems: (items) => items.filter(({ url }) => url !== "README"),
  },

  async buildEnd(siteConfig) {
    await writeSearchIndex(siteConfig);
    await writeRedirects(siteConfig);
  },

  // Default Shiki theme leans on bright purples that fight the amber/neutral
  // palette. Vitesse is low-saturation and warm, so code blocks sit inside the
  // theme instead of clashing with it.
  markdown: {
    theme: { light: "vitesse-light", dark: "vitesse-dark" },
  },

  head: [
    ["link", { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" }],
    ["link", { rel: "icon", href: "/favicon.ico", sizes: "32x32" }],
    ["link", { rel: "apple-touch-icon", href: "/apple-touch-icon.png" }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:locale", content: "en" }],
    [
      "meta",
      {
        property: "og:description",
        content:
          "5Stack Community Edition is your own CS2 platform, on hardware you control. One install runs tournaments, draft rooms, LAN matchmaking, stats, replays and broadcast.",
      },
    ],
    ["meta", { property: "og:site_name", content: "5Stack" }],
    [
      "meta",
      {
        property: "og:image",
        content: "https://docs.5stack.gg/brand/og-card.png",
      },
    ],
    ["meta", { property: "og:url", content: "https://docs.5stack.gg" }],
  ],

  transformHead: ({ title, page }) => [
    ["meta", { property: "og:title", content: title }],
    [
      "link",
      {
        rel: "canonical",
        href: `https://docs.5stack.gg/${page.replace(/(^|\/)index\.md$|\.md$/, "$1")}`,
      },
    ],
  ],

  themeConfig: {
    // The brand wordmark: its mark is the 5, so the site title text is hidden.
    logo: {
      light: "/brand/wordmark-light.svg",
      dark: "/brand/wordmark-dark.svg",
      alt: "5Stack",
    },
    siteTitle: false,

    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "Home", link: "/" },
      // Two doc areas that highlight by route: the install/ops/dev "Docs" and
      // the product "Features" reference. Each has its own sidebar (below).
      {
        text: "Docs",
        link: "/getting-started",
        activeMatch:
          "^/(install|service|servers|plugins|advanced|community|getting-started|updating|uninstall|faq)",
      },
      { text: "Features", link: "/features/", activeMatch: "^/features" },
      {
        text: "Troubleshooting",
        link: "/common-issues/5stack-service",
        activeMatch: "^/common-issues",
      },
      {
        text: "Roadmap",
        link: "https://github.com/orgs/5stackgg/projects/14/views/2",
      },
      {
        text: "Report an Issue",
        link: "https://github.com/5stackgg/5stack-panel/issues/new?assignees=&labels=bug&projects=&template=bug_report.md&title=%5BBUG%5D+",
      },
    ],

    // Two sidebars: the product "Features" reference is its own doc area so its
    // long section list never crowds the install/ops docs, and vice versa.
    // VitePress picks the sidebar whose key is the longest prefix of the route.
    sidebar: {
      // Flat groups: the whole area is Features, so a top-level "Features"
      // wrapper would just be a redundant heading above everything.
      "/features/": withFullLinks([
        {
          text: "Play",
          base: "/features",
          items: [
            { text: "Play & Matchmaking", link: "/quick-play" },
            { text: "Draft Lobbies", link: "/draft-lobbies" },
            { text: "Matches", link: "/matches" },
            { text: "Map Veto", link: "/map-veto" },
            { text: "Player Cameras", link: "/player-cameras" },
            { text: "Utility Library", link: "/utility-library" },
            { text: "Practice Servers", link: "/practice-servers" },
          ],
        },
        {
          text: "Compete",
          base: "/features",
          items: [
            { text: "Tournaments & Brackets", link: "/tournaments" },
            { text: "Events", link: "/events" },
            { text: "Competitive Seasons", link: "/seasons" },
          ],
        },
        {
          text: "Match Review & Media",
          base: "/features",
          items: [
            { text: "Match Replay (2D & 3D)", link: "/match-replay" },
            { text: "In-Browser Demo Playback", link: "/demo-playback" },
            { text: "Highlights", link: "/highlights" },
            { text: "Live Streaming", link: "/live-streaming" },
            { text: "Demos", link: "/demos" },
          ],
        },
        {
          text: "Stats",
          base: "/features",
          items: [
            { text: "Stats & Leaderboards", link: "/stats-and-leaderboards" },
            { text: "Match Analysis", link: "/match-analysis" },
            { text: "Performance Rating", link: "/performance-rating" },
            { text: "External Matches", link: "/external-matches" },
            { text: "Match Importer", link: "/browser-extension" },
          ],
        },
        {
          text: "Cosmetics",
          base: "/features",
          items: [
            { text: "Career & the Locker", link: "/career" },
            { text: "Inventory & Sticker Crafts", link: "/inventory" },
          ],
        },
        {
          text: "Community & Platform",
          base: "/features",
          items: [
            { text: "Friends, Teams & the Hub", link: "/social" },
            { text: "Chat", link: "/chat" },
            { text: "Notifications", link: "/notifications" },
            { text: "Getting Around", link: "/navigation" },
            { text: "Voice Chat", link: "/voice-chat" },
            { text: "TeamSpeak on a LAN", link: "/teamspeak" },
            { text: "Steam Presence", link: "/steam-presence" },
            { text: "Moderation & Sanctions", link: "/moderation" },
            { text: "News", link: "/news" },
            { text: "API Keys", link: "/api-keys" },
            { text: "Languages", link: "/languages" },
          ],
        },
        {
          text: "Admin Features",
          base: "/features/admin",
          items: [
            { text: "Overview", link: "/" },
            { text: "Roles & Players", link: "/roles-and-players" },
            { text: "Matchmaking & Ranks", link: "/matchmaking" },
            { text: "Servers & Regions", link: "/servers" },
            { text: "Game Modes", link: "/game-modes" },
            { text: "Branding & Theming", link: "/branding" },
            { text: "Integrations", link: "/integrations" },
            { text: "System & Monitoring", link: "/system" },
          ],
        },
        {
          text: "Not in Community Edition",
          base: "/features",
          items: [
            { text: "Leagues", link: "/leagues" },
            { text: "Scrim Finder", link: "/scrim-finder" },
            { text: "Coach (Rokkan)", link: "/coach" },
          ],
        },
      ]),

      "/": withFullLinks([
        {
          text: "Getting Started",
          items: [
            { text: "Overview", link: "/getting-started" },
            { text: "Community Edition", link: "/community-edition" },
            { text: "Hosting FAQ", link: "/faq" },
            { text: "License", link: "/license" },
            {
              base: "/install",
              text: "Install",
              link: "/",
              items: [
                {
                  text: "Requirements",
                  link: "/requirements",
                  items: [{ text: "Why Kubernetes?", link: "/why-k8s" }],
                },
                { text: "What is Installed?", link: "/what-is-installed" },
                {
                  text: "Installer Options",
                  link: "/command-line-arguments",
                },
                { text: "Cookie Domain", link: "/cookie-domain" },
                { text: "Reverse Proxy", link: "/reverse-proxy" },
                { text: "Change Default Ports (80/443)", link: "/ports" },
                {
                  base: "/install/cloudflare",
                  text: "Cloudflare",
                  link: "/",
                  items: [
                    { text: "DNS & SSL", link: "/dns-and-ssl" },
                    { text: "Cloudflare Proxy", link: "/proxy" },
                    { text: "Cloudflare Tunnel", link: "/tunnel" },
                    {
                      text: "Google Tag Manager",
                      link: "/google-tag-manager",
                    },
                  ],
                },
              ],
            },
            {
              text: "Upgrade an Existing Panel",
              link: "/service/existing-install",
            },
            {
              text: "Add Game Server Nodes",
              link: "/servers/game-server-nodes/create-game-server-node",
            },
            { text: "Updating", link: "/updating" },
            { text: "Move to a New Server", link: "/service/new-server" },
            { text: "Backups", link: "/install/backups" },
            { text: "Uninstall", link: "/uninstall" },
          ],
        },
        {
          text: "5Stack Service",
          base: "/service",
          items: [
            { text: "How It Works", link: "/" },
            { text: "How It Fits Together", link: "/how-it-fits-together" },
            { text: "Browser Console", link: "/console" },
            { text: "Console People", link: "/console-people" },
            { text: "The 5stack Command", link: "/command" },
            { text: "Command Reference", link: "/cli" },
            { text: "Diagnostics", link: "/diagnostics" },
            { text: "What 5Stack Receives", link: "/what-5stack-receives" },
          ],
        },
        {
          text: "Troubleshooting",
          base: "/common-issues",
          items: [
            { text: "5Stack Service", link: "/5stack-service" },
            { text: "Debug Script", link: "/debug-script" },
            { text: "Unable to Log In", link: "/unable-to-login" },
            { text: "System Not Updating", link: "/system-not-updating" },
            { text: "RCON Commands Fail", link: "/rcon-fails" },
            { text: "Game Server Crashes", link: "/game-server-crashes" },
            {
              text: "Player Management Not Detected",
              link: "/player-management-not-detected",
            },
            {
              text: "Game Node Server",
              items: [
                {
                  text: "Unable to Obtain Auth Key",
                  link: "/tailscale-setup-issues",
                },
                {
                  text: "Tailscale Disconnected After Reboot",
                  link: "/tailscale-disconnected-after-reboot",
                },
              ],
            },
            {
              base: "/install/cloudflare",
              text: "Cloudflare Issues",
              link: "/dns-and-ssl",
            },
          ],
        },
        {
          text: "Servers",
          base: "/servers",
          items: [
            {
              text: "Getting Started with Servers",
              link: "/",
            },
            {
              text: "5Stack Game Server Nodes",
              base: "/servers/game-server-nodes",
              link: "/",
              items: [
                {
                  text: "Add a Game Server Node",
                  link: "/create-game-server-node",
                  items: [
                    { text: "Requirements", link: "/requirements" },
                    { text: "Storage", link: "/storage" },
                    { text: "Proxmox LXC Containers", link: "/proxmox-lxc" },
                    { text: "What is Installed?", link: "/what-is-installed" },
                  ],
                },
                {
                  text: "Panel Upgrade",
                  link: "/panel-upgrade",
                },
                { text: "Port Forwarding", link: "/ports" },
                { text: "Tailscale Integration", link: "/tailscale" },
                {
                  text: "Game Plugins",
                  link: "/plugin-runtimes",
                  items: [
                    { text: "Installing Plugins", link: "/game-plugins" },
                    { text: "Custom Game Plugins", link: "/custom-plugins" },
                  ],
                },
                { text: "Version Pinning", link: "/version-pinning" },
                { text: "Running Without the Plugin", link: "/rcon-only" },
                { text: "Managing Nodes", link: "/managing" },
                {
                  text: "Dedicated Servers on Game Server Nodes",
                  link: "/dedicated-servers",
                },
                { text: "Offline Support", link: "/offline-support" },
              ],
            },
            {
              text: "GPU Nodes",
              base: "/servers/gpu-nodes",
              link: "/",
              items: [
                { text: "Supported GPUs", link: "/supported-gpus" },
                { text: "NVIDIA", link: "/nvidia" },
                { text: "AMD", link: "/amd" },
                { text: "Intel", link: "/intel" },
              ],
            },
            {
              text: "Dedicated Servers",
              base: "/servers/dedicated-servers",
              link: "/",
              items: [
                { text: "Plain Servers", link: "/plain-servers" },
                { text: "CS:GO", link: "/csgo" },
                { text: "Community Servers", link: "/community-servers" },
                { text: "Player Management", link: "/player-management" },
                { text: "Restricted Servers", link: "/access" },
                { text: "Map Rotation", link: "/map-rotation" },
                {
                  text: "Game Plugin Configuration",
                  link: "/plugin-configuration",
                },
              ],
            },
            {
              text: "Performance Tuning",
              items: [
                { text: "CPU Pinning", link: "/cpu-pinning" },
                { text: "CPU Governance", link: "/cpu-governance" },
                { text: "Low Latency Kernel", link: "/low-latency-kernel" },
              ],
            },
            {
              text: "Steam Datagram Relay (SDR)",
              link: "/steam-relay",
            },
          ],
        },
        {
          text: "Panel Plugin Development",
          base: "/plugins",
          items: [
            { text: "Overview", link: "/" },
            { text: "Getting Started", link: "/getting-started" },
            { text: "The Manifest", link: "/manifest" },
            { text: "Routing", link: "/routing" },
            { text: "Translations", link: "/translations" },
            { text: "Module Federation", link: "/module-federation" },
            { text: "Styling", link: "/styling" },
            { text: "Components", link: "/components" },
            { text: "Backend & Auth", link: "/backend" },
            { text: "Player Badges", link: "/player-badges" },
            { text: "Deploying", link: "/deploying" },
            { text: "One-Command Install", link: "/installing" },
          ],
        },
        {
          text: "Advanced",
          base: "/advanced",
          items: [
            {
              text: "API",
              link: "/api",
            },
            {
              text: "Discord Bot",
              link: "/discord-bot",
            },
            {
              text: "Bring Your Own S3",
              link: "/s3",
              items: [
                { text: "Backblaze + Cloudflare", link: "/s3/backblaze" },
              ],
            },
            {
              text: "Game Streaming",
              link: "/game-streaming/",
              items: [
                { text: "Make a HUD", link: "/game-streaming/make-a-hud" },
              ],
            },
            {
              text: "Playcast Edge Relay",
              link: "/playcast-edge-relay",
            },
            {
              text: "Custom Kubernetes",
              link: "/custom-k8s",
            },
            {
              text: "Faceit Integration",
              link: "/faceit-integration",
            },
            {
              text: "TURN Relay",
              link: "/turn-server",
            },
            {
              text: "Web Push Notifications",
              link: "/web-push",
            },
            {
              text: "HashiCorp Vault",
              link: "/vault",
            },
            {
              text: "Lens IDE",
              link: "/lens-ide",
            },
          ],
        },
        {
          text: "Community",
          base: "/community",
          items: [
            {
              text: "Localization",
              link: "/localization",
            },
            {
              text: "Developer",
              link: "/developer",
              items: [
                {
                  text: "Load Testing",
                  link: "/developer/load-testing",
                },
              ],
            },
          ],
        },
      ]),
    },

    search: {
      provider: "local",
    },

    lastUpdated: {
      text: "Updated at",
      formatOptions: {
        dateStyle: "full",
        timeStyle: "medium",
      },
    },

    editLink: {
      pattern: "https://github.com/5stackgg/docs/edit/main/:path",
    },

    socialLinks: [
      {
        link: "https://5stack.gg",
        ariaLabel: "5Stack",
        icon: {
          svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-play"><polygon points="5,3 19,12 5,21"/></svg>`,
        },
      },
      { icon: "discord", link: "https://5stack.gg/discord-invite" },
      { icon: "github", link: "https://github.com/5stackgg/5stack-panel/" },
    ],
  },
});
