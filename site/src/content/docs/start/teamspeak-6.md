---
title: "Music bot for TeamSpeak 6 (TS6)"
description: "Mendil is a music bot for TeamSpeak 6 (TS6) servers as well as TeamSpeak 3. What works, which engine to pick, and how to set it up."
---

Mendil is a music bot for TeamSpeak 6 (TS6) servers as well as TeamSpeak 3 servers. You set it up the same way for both: give it your server's address and, if there is one, the server password.

## What works

Everything: song requests in chat, the queue, announcements, the radio, the web panel and the sound itself. Mendil is tested with TS6 server 6.0.0-beta13.1, and every change to Mendil runs an end-to-end test of the Native engine against a TS6 server (and a TS3 server) before it's merged: a test client sends commands, checks the replies and checks that Mendil's audio actually arrives.

## Which engine?

Mendil has two ways of talking to TeamSpeak. Both work on TeamSpeak 6:

| | Classic | Native |
|---|---|---|
| How it connects | Runs the official TeamSpeak 3 client, which TS6 servers accept | Speaks the TeamSpeak protocol itself, no client needed |
| Hosts | x86_64 | x86_64 and ARM64 (Raspberry Pi, Apple Silicon) |
| Memory | about 300 MB | about 100 MB |

TeamSpeak has announced that TeamSpeak 3 reaches end-of-life at the end of 2027, but hasn't said what that means for TS3 clients on TS6 servers. The Native engine doesn't depend on the TS3 client, so it keeps working if TS6 servers stop accepting it. [How it works](../../project/how-it-works/) compares the engines in detail.

## Set it up

1. Follow the [quick start](../quick-start/). There's nothing TS6-specific to set: `TS3_HOST` and `TS3_PORT` point at your TS6 server like they would at a TS3 one.
2. If your server has a password, set `TS3_SERVER_PASSWORD`.
3. Give the bot's channel a music-friendly codec, and enough talk power to be heard. [Server settings](../../guides/server-settings/) shows how. Mendil tells you in chat if something is off.

Running a TS6 server in Docker on the same machine? [Your TeamSpeak server](../../guides/your-server/) shows how to put both on one Docker network.
