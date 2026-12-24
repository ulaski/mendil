# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.8.2] - 2026-12-25

### Changed
- Updated yt-dlp to 2026.12.12, with fixes for YouTube, and the native engine's TeamSpeak library (`@honeybbq/teamspeak`) to 1.0.0-beta.34.

### Security
- Updated the image's Node.js to 26.15.1, which includes the security fixes of [26.15.0](https://github.com/nodejs/node/releases/tag/v26.15.0).

## [0.8.1] - 2026-12-14

### Changed
- Updated yt-dlp to 2026.12.6 and the image's Node.js to 26.14.0.

## [0.8.0] - 2026-12-05

German and Spanish, and Spotify through a proxy on Pterodactyl.

### Added
- German chat messages and web panel (`BOT_LANGUAGE=de`), translated by [@LUC4R4T0R](https://github.com/LUC4R4T0R). ([#30](https://github.com/ulaski/mendil/pull/30))
- Spanish chat messages and web panel (`BOT_LANGUAGE=es`), translated by [@bracodev](https://github.com/bracodev). ([#40](https://github.com/ulaski/mendil/pull/40))
- Spotify through a proxy without extra settings: `HTTPS_PROXY` alone is enough now, and both Pterodactyl eggs have it as an *HTTPS proxy* variable. Before, it also needed `NODE_USE_ENV_PROXY=1`, which Pterodactyl had no way to set. ([#21](https://github.com/ulaski/mendil/issues/21))
- The docs have a [TeamSpeak 6 page](https://ulaski.github.io/mendil/start/teamspeak-6/) and a [comparison with SinusBot and TS3AudioBot](https://ulaski.github.io/mendil/start/alternatives/).

## [0.7.5] - 2026-12-04

### Changed
- The FAQ explains how to get Spotify links working through an HTTP proxy when Spotify doesn't serve the bot's country (`NODE_USE_ENV_PROXY=1` and `HTTPS_PROXY`). ([#21](https://github.com/ulaski/mendil/issues/21))
- Updated yt-dlp to 2026.11.23 and the native engine's TeamSpeak library (`@honeybbq/teamspeak`) to 1.0.0-beta.32.
- The Node.js egg uses the yolk images at their new address, `ghcr.io/pelican-eggs/yolks` (the same images as `ghcr.io/parkervcp/yolks`), and both eggs start their install script with `/bin/bash`.

## [0.7.4] - 2026-12-01

A Pterodactyl egg on Pelican's stock Node.js image.

### Added
- A second Pterodactyl/Pelican egg, `examples/pterodactyl/egg-mendil-nodejs.json`, on Pelican's stock Node.js image: its install script downloads Mendil and a standalone yt-dlp into the server folder, and yt-dlp keeps itself up to date there. CI installs and runs it the way Pterodactyl does on every change.

### Changed
- Under Pterodactyl, Mendil itself picks the native engine, the `cache` folder in the server folder and the server's port for the web panel. These were set by the image's entrypoint before, so they now work on any image.
- The yt-dlp updater also updates a standalone yt-dlp file on PATH that Mendil can write to, keeping the previous file to roll back to.

## [0.7.3] - 2026-12-01

### Changed
- When Spotify sends an empty page for a link, Mendil now says that the link may be wrong or that Spotify may not serve the bot's server (a country without Spotify, or a blocked network), instead of "Not found: Spotify did not return anything for this link". The FAQ shows how to check this from the server. ([#21](https://github.com/ulaski/mendil/issues/21))
- The translation guide now covers the web panel's strings too, and a test checks that the panel has every chat language with the same keys and placeholders.
- Updated Node.js to 26.13.1, ffmpeg to 9.1, and the native engine's TeamSpeak library (`@honeybbq/teamspeak`) to 1.0.0-beta.31.

## [0.7.2] - 2026-11-15

### Added
- A light/dark switch in the web panel's top bar. The panel still follows the system theme until you pick one, and remembers the pick in that browser.

### Changed
- Mendil and Mendil-Native are in Unraid Community Applications: the Unraid guide now installs them from the Apps tab, and adding the template by hand stays as a fallback.

## [0.7.1] - 2026-11-13

### Fixed
- The web panel showed an empty page in 0.6.2 and 0.7.0. A quoting mistake in the Turkish YouTube error message stopped the panel's script from loading. A test now checks that the panel script parses.

## [0.7.0] - 2026-11-13

Unraid templates and a Pterodactyl egg.

### Added
- **Unraid templates** (`examples/unraid/`), for the Classic and the Native engine, with the data in appdata.
- **Pterodactyl egg** (`examples/pterodactyl/egg-mendil.json`), with the Native engine. Pelican imports it too.
- `PUID` / `PGID`: when the container is started as root (`--user 0`), Mendil hands its data folders to that user and runs as it, never as root. This is what the Unraid templates use.
- Under Pterodactyl, Mendil keeps its data in `/home/container` and puts the web panel on the server's port.

## [0.6.2] - 2026-11-13

A documentation site.

### Added
- **Documentation site:** https://ulaski.github.io/mendil/, with a landing page and searchable docs, built with Astro Starlight from `site/` and published by GitHub Actions.
- A test that fails when a setting the code reads or a chat command is missing from the docs.
- Docs for AI assistants: every docs page has **Copy page** (copies it as Markdown) and **View as Markdown**, each page is also served at its address plus `.md`, and the site publishes [`llms.txt`](https://ulaski.github.io/mendil/llms.txt) and `llms-full.txt`.

### Changed
- The README is shorter and links to the docs site for details. `PANEL_HOST` is now documented.
- The chat message about YouTube blocks links to the docs site's YouTube page; `docs/youtube.md` points there too.

## [0.6.1] - 2026-11-13

### Fixed
- **Classic:** after a container restart (`docker restart`, or Docker restarting it after an error), PulseAudio didn't start and Mendil exited again with "PulseAudio did not start". A stale pid file from the previous run made PulseAudio think it was already running.
- Times in chat such as "1:05" showed an emoticon in the TeamSpeak 3 client, which turns ":0" into a face. Mendil now puts an invisible joiner after the colon.

### Added
- A demo GIF in the README.

## [0.6.0] - 2026-11-13

Seek and move, and a limit on songs per person.

### Added
- `!seek <1:30 | +30 | -10>` jumps within the current track; in the web panel, click the progress bar (arrow keys work on it too). Listeners can seek their own songs, admins any song. Live streams and the radio can't be sought.
- `!move <from> <to>` reorders the queue (admins).
- `MAX_QUEUE_PER_USER` limits how many songs one person can have waiting. A playlist adds only as many as fit, and Mendil says how many it left out. Named admins are exempt. Off (`0`) by default.

## [0.5.0] - 2026-11-13

Radio for when the queue is empty, and a pause while nobody is listening.

### Added
- **Radio.** `RADIO_STATIONS` lists internet radio stations and `RADIO` picks one. The radio plays whenever the queue is empty; a request interrupts it, and it comes back once the queue runs out. `!radio` shows the stations, admins switch with `!radio <name or address>` or `!radio off`, and the web panel has a station picker. The station's current song (ICY metadata) shows in `!np` and in the panel. Icecast/SHOUTcast MP3, AAC and Ogg streams, HLS, and `.pls` / `.m3u` links work.
- **Pause when alone** (`PAUSE_WHEN_ALONE`, on by default). When nobody else has been in the channel for 30 seconds, Mendil pauses and stops transmitting, and it carries on when someone joins. The panel's lamp says NO LISTENERS meanwhile.

## [0.4.0] - 2026-11-13

Spotify links.

### Added
- **Spotify links.** `!play` and the panel take Spotify song, album and playlist links (also `spotify.link` short links). Mendil reads the song list from Spotify's public embed page, without an account or API key, and plays each song from YouTube, choosing the result whose length matches Spotify's. Songs are looked up just before they play, the next one ahead of time, so a playlist joins the queue at once and songs still follow each other without a gap.

## [0.3.0] - 2026-11-13

Roles for admins and listeners, web panel sign-in with TeamSpeak, and a smaller native image.

### Added
- **Roles.** `ADMIN_UIDS` / `ADMIN_GROUPS` name the admins; everyone else is a listener. Listeners can request and search songs, see the queue, and skip or remove the songs they requested. Pause, stop, volume, loop, shuffle, clear, play-next, `!join` and other people's songs are for admins. Without admin lists, everyone stays an admin as before. `!help` lists only what you may use, and `!whoami` shows your role.
- **Web panel sign-in with TeamSpeak.** Type your nickname, get a one-time code from Mendil in a private message, and the panel knows who you are: your role matches chat, and your requests carry your name. The panel password still works and always signs you in as an admin. Listeners don't see the log.

### Changed
- The native image uses a static ffmpeg build ([wader/static-ffmpeg](https://github.com/wader/static-ffmpeg), pinned by digest) instead of Debian's, which brought ~400 MB of shared libraries with it. The image shrinks from 284 MB to 185 MB compressed (1.12 GB to 740 MB unpacked). The classic image keeps Debian's ffmpeg, because it plays into PulseAudio.
- Panel sessions from 0.2.0 end after the update, because the session cookie changed: sign in again once.

### Fixed
- The native engine's "from source" instructions built an untagged image, so Compose pulled the published one instead; the README now adds a `build` section. `.env.example` no longer sets `VOICE_BACKEND`, which had overridden the native image's engine.

## [0.2.0] - 2026-11-13

A web panel, and a second, experimental voice engine that works without the TeamSpeak client.

### Added
- **Web panel** on port 8080, laid out like a radio station's running order:
  - The current track sits under an ON AIR lamp, with the time left.
  - Every queued song shows when it will air, and the panel shows when the queue ends.
  - From the panel you can pause, skip, stop, change the volume and the loop mode, request songs by link or search, remove, shuffle and clear the queue, and read the live log.
  - It works on phones, in light and dark mode, and in English and Turkish.
  - It is protected by a password (`PANEL_PASSWORD`, or generated on first start). `PANEL_TRUST_PROXY` is for running it behind a reverse proxy. See README "Web panel".
- **Native engine (experimental):** `VOICE_BACKEND=native` connects to TeamSpeak without the official client, through [teamspeak-js](https://github.com/HoneyBBQ/teamspeak-js). It runs on x86_64 and ARM64 (`ghcr.io/ulaski/mendil:native`), uses about a quarter of the memory, plays music in stereo in any channel (no Opus Music codec needed), and logs why a server refused it (wrong password, ban, security level). It raises its identity's security level when a server asks for more. Classic stays the default.
- `NATIVE_BITRATE` sets the native engine's Opus bitrate.
- CI tests the native engine end to end against TeamSpeak 3 and TeamSpeak 6 servers.

### Changed
- `!search` only lists playable tracks, not channels or playlists.
- The controller is split into an engine-agnostic bot and two voice engines (`src/voice/`). Classic behaves as before.

## [0.1.1] - 2026-11-13

Security release. Everyone running 0.1.0 should update.

### Security
- A crafted playlist or feed could make yt-dlp run a command inside the container: an entry whose "URL" was really a yt-dlp option was passed on unchecked. Entries must now be http(s) URLs, and every yt-dlp call ends its options with `--`.
- `!play` no longer opens addresses on private networks (localhost, LAN, cloud metadata). `ALLOW_PRIVATE_URLS=true` allows them again.
- Passwords and API keys are masked in the debug log.
- Links in chat messages are encoded so a crafted URL can't inject BBCode.
- The TeamSpeak client download is checked against TeamSpeak's published SHA-256 (`TS3_CLIENT_SHA256` for other versions).

### Changed
- Each user can start a few searches or `!play` lookups at once, then one every few seconds.
- A track that keeps playing far past its stated length is stopped, and `MAX_TRACK_DURATION` now applies to live streams too.
- Streamed tracks get the same 200 MB download limit as downloaded ones, and downloads are stopped at 200 MB even when the server doesn't announce the size.

### Fixed
- After `!join`, the bot no longer assumes the move worked before the server confirms it.

## [0.1.0] - 2026-11-13

First public version of 🧻 Mendil.

### Playback
- YouTube links, playlists and search terms, via yt-dlp and ffmpeg.
- Chat commands: play, playnext, search/pick, skip, stop, pause/resume, now playing, queue, remove, clear, shuffle, loop, volume, join, whoami and help.
- Tracks are downloaded before they play, and the next one is fetched while the current one plays. Songs follow each other with a gap of about 0.2 s. Live streams and tracks over 30 minutes (`PREFETCH_MAX_DURATION`) are streamed instead. `PREFETCH=false` streams everything.
- Consistent loudness: each track is measured once and played at a fixed gain with a limiter.
- The queue, the current position, the loop mode and the volume survive restarts, crashes and updates. Playback resumes a few seconds before where it stopped.
- When tracks keep failing, playback stops and the queue is kept. `!resume` or a new `!play` retries.

### TeamSpeak
- Works with TeamSpeak 3 and TeamSpeak 6 servers (tested with 3.13 and 6.0.0-beta13.1).
- It runs the official TeamSpeak 3 client headless (Xvfb + PulseAudio) and controls it through the ClientQuery plugin. The client is downloaded on first start once you accept its license (`TS3CLIENT_LICENSE=accept`).
- Recovers on its own:
  - A lost connection is retried within seconds, then with backoff.
  - After a kick it waits 45 s; after a ban it waits until the ban ends.
  - A stuck or crashed client is restarted.
  - The container restarts when nothing else helps.
- Channel self-check: Mendil posts a short hint when the channel's codec or talk power is wrong for music (`CHANNEL_HINTS`).
- Access control by unique ID (`ALLOWED_UIDS`) or server group (`ALLOWED_GROUPS`). `!whoami` shows both.
- Outgoing messages are paced to stay clear of anti-flood limits. If a block happens anyway, Mendil names the permission that fixes it.

### YouTube
- YouTube blocks are recognised: Mendil explains them in chat and links to [docs/youtube.md](docs/youtube.md) (cookies, proxy).
- `YTDLP_PROXY` routes YouTube traffic through a proxy.
- yt-dlp updates in the background (daily, and when extraction breaks). A new version that fails a self-test is rolled back.

### Running it
- One Docker image (`ghcr.io/ulaski/mendil`), a quick start without cloning the repo, and a single `docker run` alternative.
- The Docker health check turns unhealthy while Mendil is disconnected.
- A `stats:` log line every 10 minutes, and `/tmp/mendil-health.json` with connection details.
- English and Turkish chat messages (`BOT_LANGUAGE`). Adding a language means translating one file.

[Unreleased]: https://github.com/ulaski/mendil/compare/v0.8.2...HEAD
[0.8.2]: https://github.com/ulaski/mendil/compare/v0.8.1...v0.8.2
[0.8.1]: https://github.com/ulaski/mendil/compare/v0.8.0...v0.8.1
[0.8.0]: https://github.com/ulaski/mendil/compare/v0.7.5...v0.8.0
[0.7.5]: https://github.com/ulaski/mendil/compare/v0.7.4...v0.7.5
[0.7.4]: https://github.com/ulaski/mendil/compare/v0.7.3...v0.7.4
[0.7.3]: https://github.com/ulaski/mendil/compare/v0.7.2...v0.7.3
[0.7.2]: https://github.com/ulaski/mendil/compare/v0.7.1...v0.7.2
[0.7.1]: https://github.com/ulaski/mendil/compare/v0.7.0...v0.7.1
[0.7.0]: https://github.com/ulaski/mendil/compare/v0.6.2...v0.7.0
[0.6.2]: https://github.com/ulaski/mendil/compare/v0.6.1...v0.6.2
[0.6.1]: https://github.com/ulaski/mendil/compare/v0.6.0...v0.6.1
[0.6.0]: https://github.com/ulaski/mendil/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/ulaski/mendil/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/ulaski/mendil/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/ulaski/mendil/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/ulaski/mendil/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/ulaski/mendil/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/ulaski/mendil/releases/tag/v0.1.0
