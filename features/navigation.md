# Getting Around

Everything in 5Stack is reached from the left navigation and the search box.
This page covers how they're laid out, what decides which links you see, and
the pages visitors land on before they sign in.

## The left navigation

The top of the navigation links home, which is your own profile (the Watch page
for signed-out visitors), and **Search** (⌘K or Ctrl+K). Signed-out visitors get a
sign-in prompt instead: "Sign in to queue for matches, track your stats and
join tournaments."

Below it are three doors: **Queue**, **Draft Rooms** and **Watch**. Watch carries
a badge while matches are live. The other pages sit in sections, and
[News](/features/news) has a row of its own at the bottom of the list:

| Section      | Pages                                                                                                                          |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| **Compete**  | [Tournaments](/features/tournaments), League, Events, Teams, Leaderboard                                                       |
| **Practice** | [Utility](/features/utility-library), [Coach](/features/coach), Scrim Finder, Public Servers                                   |
| **Streaming** | [Studio](/features/live-streaming#control-room), for streamers and staff                                                      |
| **Info**     | [Help & FAQ](#help-faq), How Our Stats Work, [Changelog](/features/news#changelog), Terms of Service, Privacy Policy, Licenses |

**Info** is in the list for signed-out visitors. Signed in, its pages are in
the menu behind [your player card](#your-player-card) instead.

Some pages have no link of their own in the list:

- **Matches** and **Highlights**: press **See all** on the Watch page's match
  ticker or next to its highlights.
- **Players**, **[Bans](/features/moderation#recently-banned)** and
  **[Career](/features/career)**: signed in, open them from [search](#search).
  Your level in the top bar opens Career too. Visitors can open Players and
  Bans at `/players` and `/bans`.

Moderators and above also get **Matches**, **Players** and **Bans** in the
[Admin list](#play-and-admin).

When the nav is collapsed to its icon rail, every page shows as an icon,
**News** included. For visitors, **Info** is one icon that opens a menu of its
pages.

### What shows up

Sections only list what's there for you:

- **Tournaments** and **News** appear once there's something in them. Players
  who can create tournaments or post news still see those links, so they can
  add the first one.
- **Events** shows while it's switched on.
- **League** always shows to signed-out visitors while it's switched on, so
  they know the site runs one. Signed in, it shows once a season exists
  (administrators always see it).
- **Public Servers** shows once a server is listed for players; moderators
  always see it.
- **My Servers** joins **Practice** for players who
  [manage a dedicated server](/features/admin/servers#server-managers).
- **Scrim Finder** shows when it's enabled.
- **Coach** shows once you're signed in.
- On a [Community Edition](/community-edition) panel, **League**, **Scrim Finder**
  and **Coach** never show, and **Queue** only shows to players on your LAN.

### Apps from plugins

A [panel plugin](/plugins/) joins the navigation as an app. In its registration
under **Settings → Application → Panel Plugins**:

- **Nav group** names the section it joins: compete, practice, community or
  info. **Community** has no pages of its own, so it only shows once an app
  joins it. An app in **Info** is in the player card's menu for anyone signed
  in. An app set to media or cosmetics joins **Community**, and one set to
  updates joins **Info**. Any other name gets a section of its own after
  the built-in ones, and a blank one puts it in **Apps** at the end.
- **Nav order** is where it sits in that section: 1 after the first page, 2
  after the second, 0 at the end.
- **Featured** shows it as a button right after Watch instead (see
  [`featured`](/plugins/manifest#featured)).

## Play and Admin

Staff with at least three admin pages get a **Play** / **Admin** switch above
the lists. **Admin** shows the admin pages in their groups (see
[Admin navigation](/features/admin/#admin-navigation)), with a count of what
needs attention ("{count} need attention"). Opening an admin page switches the
nav to Admin, and any other page switches it back to Play. With fewer than
three admin pages, such as a streamer who only has the Studio, they join the
Play list as one **Administration** section instead.

In the Admin list, click a group's heading to fold it, and click it again to
open it. What you fold stays that way in that browser. Going to a page inside a
folded group opens it for that visit only.

Star a page in the Admin list (**Pin {page}**) to keep it at the top, under
**Administration**, and drag pins to reorder them. Pins are saved per browser.

## Search

Signed in, **Search**, or ⌘K / Ctrl+K anywhere, opens one box to "Search
players, teams, pages, settings and help". Results come in groups:

- **Pages**: the pages in the navigation, admin pages included, and the ones it
  doesn't list. Older names still work: "legal" finds the legal
  pages, "updates" finds News and Changelog, and "cosmetics" finds Career.
- **Account Settings** and **Application Settings**: individual settings.
  Picking one opens its page scrolled to that setting.
- **Help**: answers from [Help & FAQ](#help-faq), opened in place.
- **From the docs**: pages of these docs, for administrators.
- **Players**, marked online or registered, and **Teams**.

Search only offers what your role can open. Inside **Settings → Application**,
**Search settings** at the top of the rail does the same for every settings
section, reading setting names and descriptions.

## Help & FAQ

**Help & FAQ** (`/faq`) is in the menu behind your player card, or under
**Info** in the navigation while you're signed out. It's split into parts:
**Start Here**, **Running a Match**, **The Veto**, **Tournaments**,
**Playing Here**, **About 5Stack**, and **For Administrators**, which only
administrators see. **Search the FAQ** filters it, and ⌘K searches it too
once you're signed in.

Two pages let you try things without touching a real game:

- **Demo Match** (`/faq/demo-match`): a pretend match for the organizer tools.
  Pick a step, then press **Fix a Problem** in the admin bar (see
  [Fix a Problem](/features/matches#fix-a-problem)).
- **Demo Lobby** (`/faq/demo-draft`): a captains draft played through step by
  step, from the picks and check-in to the veto and the server starting.

## Your player card

Signed in, your player card fills the navigation's bottom-left corner, wearing
your [look](/features/career#the-locker): banner, frame and nameplate, with
your level, flag and Elo. Collapsed to the icon rail, it's just your avatar and
frame.

Click it to open its menu: **View Profile**, **My Settings**, the **Info**
pages and **Logout**. Organizers and up see a dot on **Changelog** while it has
days they haven't read.

## Before signing in

A signed-out visitor who opens the site lands on **Welcome** (`/welcome`), a
tour of the site under its own name: playing, competing, watching, utility and
the community, with **Open app** to go in. Signed-in players land on their own
profile. An administrator can make a plugin the **Default page** instead, and
then the site opens on that plugin for anyone allowed to see it.

**Run your own** (`/community-edition`), linked from the Welcome page's footer,
shows Community Edition to people thinking of hosting it.

## Legal

Every panel ships a **Terms of Service** (`/terms`) and a **Privacy Policy**
(`/privacy`) written for a Community Edition site. They name the site by its
own brand, explain that it runs on 5Stack and is hosted by its operators, and
send questions to those operators. The **Licenses** page lists 5Stack's
[license](/license) and the third-party software it uses. All three are in the
menu behind your player card, or under **Info** in the navigation while you're
signed out. The Welcome page's footer links the terms, the privacy policy and
its cookies section.

## Lists remember where you were

Back returns lists to where you left them. Players, Matches, Teams, Leaderboard
and Highlights come back on the page of results you left, and Teams keeps its
search, sort and filters too. The lists inside team, tournament, league, event
and award pages do the same.
