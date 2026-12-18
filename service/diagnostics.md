# Diagnostics

Your panel sends 5Stack crash reports, so problems can be found and fixed. It is
on by default, and one switch turns it off.

## What is sent

- **Crash reports.** When a panel service crashes or restarts, a crash report
  holds its exit reason, its recent events and the logs from before the crash.

Before anything leaves your server, player data is removed: Steam IDs, IP
addresses, email addresses, chat and player names.

## Debug bundles

A full debug bundle, with the same kind of state the
[debug script](/common-issues/debug-script) collects, is sent when 5Stack
support asks for one while helping you, or when you send one yourself: on a
claimed panel, press **Make a Bundle** on the Logs page of the
[browser console](/service/console#tools), then **Send to 5Stack**, at most 3 an
hour. Player data is removed from it the same way.

## Turn it off

In the panel, open **Settings → System → Diagnostics** and turn off
**Send crash reports to 5Stack**. Or, on the panel server, run:

```bash
5stack diagnostics off
```

While it is off, no crash reports or logs are sent, and no debug bundle goes
out, whether support asks or you press **Send to 5Stack**. Your server still checks in with 5Stack; see
[What 5Stack Receives](/service/what-5stack-receives).
