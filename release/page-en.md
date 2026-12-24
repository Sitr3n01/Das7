# Das 7

**English** · **[Português (Brasil)](README.pt-BR.md)**

**Screen and audio sharing for small rooms on Windows 11: up to 15 people, several streams at once, and the picture goes straight between the PCs, so a game or a movie keeps its frame rate and its sound.**

[![Beta release](https://img.shields.io/github/v/release/Sitr3n01/Das7?include_prereleases&sort=semver&label=beta)](https://github.com/Sitr3n01/Das7/releases)
[![Platform](https://img.shields.io/badge/platform-Windows%2011%20x64-0078D6?logo=windows)](#requirements)
[![Status](https://img.shields.io/badge/status-beta-b48ead)](#known-limits)
[![Stack](https://img.shields.io/badge/Rust%20%C2%B7%20Tauri%202%20%C2%B7%20WebRTC-000000?logo=rust)](#how-it-works)

<p align="center">
  <img src="docs/images/mosaico.png" width="880" alt="A Das 7 room in mosaic view: three people are streaming at the same time, one large tile on the left and two stacked on the right, each labelled with the nick of whoever is sharing; the room bar at the bottom shows 4 people, Invite, Share screen and Focus">
  <br>
  <sub>Three streams at once in the mosaic, seen by the fourth person in the room. Test sources and made-up nicks; the app is in Portuguese.</sub>
</p>

[**Download the 0.1.22 beta installer**](https://github.com/Sitr3n01/Das7/releases/download/v0.1.22-beta/Das7-0.1.22-Instalador-x64.exe) · [Release notes](https://github.com/Sitr3n01/Das7/releases/tag/v0.1.22-beta) · [Send feedback](https://github.com/Sitr3n01/Das7/issues/new?template=feedback.yml)

**Update required to join rooms.** Beta 0.1.22 adds 32 configurable piano cues, keeps the local preview from mirroring the shared display and fixes PIN changes and update reminders.

## The problem

Watching something together on Discord means one stream at a time, a quality cap, and the people in the call hearing their own voices come back through the shared audio. Browser tools drop frames as soon as the PC is busy, and most "watch party" apps only play a link, not a game or a window.

Das 7 is built for a group of friends who want to see each other's screens at the same time:

- **Several people stream at once.** Everyone sees a mosaic and can put any stream in focus, with the others in a side strip.
- **The picture goes PC to PC.** A small server only gathers the room; video and sound never pass through it.
- **Discord stays out of the stream.** The system audio can leave Discord out, so nobody in the call hears themselves.
- **It keeps up under load.** When the game takes the processor or the graphics card, the stream lowers what it must and tells you why, instead of freezing.

## What it does

| Area | What you get |
|---|---|
| **Rooms** | Pick a nick once, then create a room in one click or join with a PIN or an invite link. **My rooms** on the home screen opens a room you used before in one click. Up to 15 people per room |
| **Sharing** | Share a window or a whole screen, with or without its audio. A preview shows exactly what will go out before you confirm. Pause, stop, and the stream comes back by itself after a short drop |
| **Watching** | Mosaic of every stream, focus on one with the others on the side, full screen, Picture-in-Picture and a volume per stream |
| **Audio** | The source's own sound or the whole system except Das 7, with **Separar o Discord** so the people in your call do not hear themselves |
| **Quality** | Automatic bitrate that looks for 20 Mbps or more and backs off when the connection cannot take it. A first-run check suggests the best codec for your graphics card |
| **Room admin** | The person who creates the room can change the PIN, remove someone (and change the PIN so they cannot come back), and recover admin rights with a one-time recovery code |
| **Sound cues** | In Preferences, preview the 32 sounds, turn each cue on or off and adjust the volume separately. Das 7 excludes these sounds from the shared audio. |
| **Updates** | The installed app shows release notes before downloading. After you accept, it verifies the signature and waits until you leave the room to install. You can review postponed optional updates in Preferences |

## Screenshots

| Home | Focus |
|---|---|
| ![The home screen: "Olá, Lumi", a field to paste an invite link or type a PIN, a Create new room button, and "Beta 0.1.21" in the corner, next to the promotional art](docs/images/entrada.png) | ![Focus view: one stream fills the window and the other two run as small thumbnails at the bottom right, with the room bar below](docs/images/foco.png) |
| **People in the room** | **Removing someone** |
| ![The People in the room dialog: four people, live or in the room, with direct connections and a Remove button next to each one, plus Invite friends and Room administration](docs/images/pessoas.png) | ![The Remove from room dialog: the person leaves now and the invites they created stop working, with an option to also change the room PIN so they cannot come back](docs/images/expulsar.png) |

<details>
<summary>Preferences</summary>
<br>
<img src="docs/images/preferencias.png" width="600" alt="Preferences: appearance, interface scale, received quality, focus thumbnails and overall volume, then the Das 7 Beta 0.1.21 section with version history and feedback buttons">
<br>
<sub>Preferences, with the beta section: version history and feedback.</sub>
</details>

<sub>Every screenshot comes from the 0.1.21 interface running against a local test server, with test sources and made-up nicks. Where each image comes from: [docs/images](docs/images/README.md).</sub>

## Results at a glance

Performance figures come from the previous evaluation on the development PC (Ryzen 7 7700X, Radeon RX 9070 XT). Test results are listed by version.

| Measure | Result |
|---|---|
| Stream with the processor at 100% | **60 FPS** to one viewer (it used to fall to 15 FPS in about 25 s) and **55–60 FPS** to two viewers, with the longest gap between frames at 44 ms (it used to stall for 390–480 ms) |
| Graphics card at its limit | The capture keeps **59 FPS** with gaps up to 68 ms (it used to be 44 FPS with gaps up to 201 ms). Capping the game at 60 FPS frees the encoder, and the stream goes back to 60 FPS |
| Receiving | One PC receives **2, 4, 9 and 14** streams at once in the WebRTC suite |
| Someone removed from the room | Their video stops in under **2 s**, measured on the network traffic, even with a modified client that never closes its connections. The others keep watching |
| Server down | Streams keep going for 2 minutes, then sending pauses until the server confirms who is in the room |
| 0.1.22 tests | Media, rooms and WebRTC 73/73, interface, privacy and security 29/29, updates 10/10. A local Windows test found no detectable stream-start cue in the audio received across four capture modes |
| Test suites of 0.1.21 | Server 8/8 on Windows and Linux, desktop 20/20, media 60/60, rooms and WebRTC 10/10, interface, privacy and security 24/24 |

## How it works

```mermaid
flowchart LR
    A["Your PC<br/>Das 7"] -- "nick, PIN or invite,<br/>who is in the room" --> S["Das 7 server<br/>rooms only"]
    B["A friend's PC<br/>Das 7"] -- "same" --> S
    A <== "video and audio, encrypted,<br/>straight between the PCs" ==> B
```

The server checks the PIN or the invite, keeps the list of who is in each room and passes the connection setup between the PCs. It never receives video or sound. WebRTC encrypts the media between each pair of PCs (DTLS-SRTP). Because the server carries that setup, you still trust it not to tamper with it; an optional security code to compare with a friend is planned.

## Privacy

| What | Where it goes |
|---|---|
| Your nick and the room you enter | The Das 7 server |
| App version when creating or joining a room | The official Das 7 server checks compatibility |
| Your screen and your audio | Only to the people in the room, straight from your PC |
| Your IP address | The other people in the room can see it, because the connection is direct. The app tells you before you join |
| Logs and diagnostics | Stay on your PC. Basic logs expire in 7 days. Advanced diagnostics are opt-in, last 30 minutes, and their details expire in 24 hours. Nothing is sent automatically |
| PINs, invites and admin keys | In the Windows credential vault (DPAPI) of your account |

The app only captures what you pick and confirm. Nobody in the room can start a capture on your PC, and the picker hides itself and protected windows from the capture.

## Requirements

- Windows 11 x64 with the WebView2 runtime (already present on most PCs).
- A network that allows direct connections between PCs. See [known limits](#known-limits).

## Install and update

1. Download the installer from the [latest beta release](https://github.com/Sitr3n01/Das7/releases) and check its SHA-256 against `SHA256SUMS.txt` from the same release.
2. Windows may warn about an unknown publisher: the installer does not have an Authenticode certificate yet. If you cannot confirm where the file came from, stop.
3. Open Das 7, pick a nick and click **Criar sala nova**. Keep the recovery code private. Send the PIN or an invite to your friends.

**Already using 0.1.21?** Leave the room. Right-click the Das 7 icon in the Windows system tray and choose **Buscar atualização → Atualizar e reiniciar**. If the prompt does not appear, close the app and install the new Beta using the same Windows account. Install over your existing copy to keep your rooms and preferences.

## Known limits

- **Restrictive networks.** There is no relay server yet. On networks that block direct connections, people show up in the room but the video does not open.
- **The server is experimental** and can go offline. The app warns you, keeps the streams for 2 minutes and reconnects by itself.
- **Unsigned installer.** Expect the SmartScreen warning when you download it by hand. Updates inside the app verify their own signature.
- **Windows only,** in Portuguese.

## Feedback

Use [**Send feedback**](https://github.com/Sitr3n01/Das7/issues/new?template=feedback.yml), also in **Preferências → Enviar feedback**. Say what you tried, what you expected and what happened. Issues are public: do not include PINs, invites, recovery codes, IPs, personal names or screenshots with private content.

## About this repository

This repository holds the public builds, the update channels and the feedback for Das 7. The source code is not published here.

| Branch | Content |
|---|---|
| `beta` | This page and the beta update manifest |

The home screen art is promotional material from *Honkai: Star Rail*, © miHoYo. Das 7 is a free fan project with no affiliation with miHoYo or HoYoverse.
