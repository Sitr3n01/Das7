# Das 7

**English** · **[Português (Brasil)](README.pt-BR.md)**

**Share your screen and audio in rooms of up to 15 people on Windows 11. Watch several streams at once or bring one into focus in Cinema.**

[![Beta release](https://img.shields.io/github/v/release/Sitr3n01/Das7?include_prereleases&sort=semver&label=beta)](https://github.com/Sitr3n01/Das7/releases)
[![Platform](https://img.shields.io/badge/platform-Windows%2011%20x64-0078D6?logo=windows)](#requirements)
[![Status](https://img.shields.io/badge/status-beta-b48ead)](#known-limits)
[![Stack](https://img.shields.io/badge/Rust%20%C2%B7%20Tauri%202%20%C2%B7%20WebRTC-000000?logo=rust)](#how-it-works)

<p align="center">
  <img src="docs/images/mosaico.png" width="880" alt="Three streams in mosaic view, one on the left and two on the right, with room controls along the bottom.">
  <br>
  <sub>Three streams seen by a fourth participant. The demo uses test sources and fictional names. The app is in Portuguese.</sub>
</p>

[**Windows · Download Beta 0.1.23**](https://github.com/Sitr3n01/Das7/releases/download/v0.1.23-beta/Das7-0.1.23-Instalador-x64.exe) · [Release notes](https://github.com/Sitr3n01/Das7/releases/tag/v0.1.23-beta) · [Send feedback](https://github.com/Sitr3n01/Das7/issues/new?template=feedback.yml)

[**Android · Download APK 0.2.0-rc.2**](https://github.com/Sitr3n01/Das7/releases/download/android-v0.2.0-rc.2/Das7-Beta-Android-0.2.0-rc.2.apk) · [Instructions and limitations (Portuguese)](https://github.com/Sitr3n01/Das7/releases/tag/android-v0.2.0-rc.2) · [Send feedback](https://github.com/Sitr3n01/Das7/issues/new?template=feedback.yml)

The Android beta runs on Android 10 or later (ARM64 and x86_64) without a USB cable. To pair, scan the QR code in the desktop beta and compare the six digits on both devices. If you have rc.1, install this APK over it once. From rc.2 onward, the app checks for updates, can download them over unmetered Wi-Fi and lets you choose when to install. We recommend **Direta (P2P)** while PC-assisted streaming is experimental.

**Required update for the installed Windows app.** Beta 0.1.23 separates joining by invitation, creating a new room and returning to recent rooms. You can finish your current session and update before joining the next room. [Learn how to update](#install-and-update).

## What’s new in Beta 0.1.23

- **Cinema.** Click once to switch between focus and mosaic. Double-click to toggle full screen. The controls fade away without resizing the video, even after you adjust the volume. For less motion, enable **Preferências → Reduzir animações**.
- **Memory.** Das 7 tries to release old frames earlier during capture and asks Windows to reclaim idle memory when you leave a room. The interface uses a lower memory target when all windows are hidden. It keeps the usual target while a floating video is visible.
- **Video and second displays.** Collapse the thumbnails under the video or move the streams to another monitor. Picture-in-Picture follows the aspect ratio of the focused video. The compact panel favors sharpness and may display fewer frames per second.
- **PINs and recent rooms.** People who joined by invitation can return using the new PIN. Changing the PIN preserves the room owner’s access. We also fixed a bug that made deleted rooms reappear when the profile refreshed.
- **Connection recovery.** If a video freezes, Das 7 tries to restore it. To retry manually, right-click the video and choose **Reconectar transmissão**. Frame rate warnings now use consecutive measurements from the same connection.
- **Release notes.** Once the updater confirms the installation, the app shows what changed. You can revisit the list under **Preferências → Ver novidades**.

## What it does

| Area | What you get |
|---|---|
| **Rooms** | Paste a link or enter the PIN under **Entrar com convite**. To host, select **Criar uma sala** and choose how to stream. Reopen saved rooms under **Salas recentes** |
| **Sharing** | Choose a window or the entire screen, with or without audio. Check the preview before you share. Pause or end your stream at any time |
| **Watching** | Watch a mosaic, focus on one video, go full screen or use Picture-in-Picture. Adjust the volume for each stream |
| **Audio** | The source's own sound or the whole system except Das 7, with **Separar o Discord** so the people in your call do not hear themselves |
| **Quality** | The bitrate adapts to your connection. On first launch, the app checks your PC and suggests a codec for your graphics card |
| **Room admin** | The person who creates the room can change the PIN, remove someone (and change the PIN so they cannot come back), and recover admin rights with a one-time recovery code |
| **Sound cues** | In Preferences, preview the 32 sounds, turn each cue on or off and adjust the volume separately. Das 7 excludes these sounds from the shared audio. |
| **Updates** | The installed app shows a summary before downloading. Once you accept, it verifies the signature and waits for you to leave the room before installing |

## Screenshots

| Home | Focus |
|---|---|
| ![Beta 0.1.21 home screen with a field for an invite or PIN and a button to create a room](docs/images/entrada.png) | ![A focused stream and two thumbnails in the lower right corner](docs/images/foco.png) |
| **People in the room** | **Removing someone** |
| ![Four participants with connection status and admin controls](docs/images/pessoas.png) | ![Removal confirmation with the option to change the PIN](docs/images/expulsar.png) |

<details>
<summary>Preferences</summary>
<br>
<img src="docs/images/preferencias.png" width="600" alt="Appearance, scale, quality and volume preferences in Beta 0.1.21">
<br>
<sub>Preferences with release history and feedback.</sub>
</details>

<sub>These [Beta 0.1.21 screenshots](docs/images/README.md) use test sources and fictional names. The home screen and controls have changed in 0.1.23.</sub>

## Results at a glance

The performance figures below come from earlier tests on a Ryzen 7 7700X and Radeon RX 9070 XT. Results depend on the network, hardware and workload. Test suite results are listed separately by version.

| Measure | Result |
|---|---|
| Stream with the processor at 100% | **60 FPS** to one viewer (it used to fall to 15 FPS in about 25 s) and **55–60 FPS** to two viewers, with the longest gap between frames at 44 ms (it used to stall for 390–480 ms) |
| Graphics card at its limit | The capture keeps **59 FPS** with gaps up to 68 ms (it used to be 44 FPS with gaps up to 201 ms). Capping the game at 60 FPS frees the encoder, and the stream goes back to 60 FPS |
| Receiving | One PC receives **2, 4, 9 and 14** streams at once in the WebRTC suite |
| Someone removed from the room | Their video stops in under **2 s**, measured on the network traffic, even with a modified client that never closes its connections. The others keep watching |
| Server offline | Streams continue for up to 2 minutes. Sharing then pauses until the server confirms who is in the room |
| 0.1.23 tests | 98 interface, privacy and security tests passed, along with 10 updater tests |
| 0.1.22 tests | Media, rooms and WebRTC 73/73, interface, privacy and security 29/29, updates 10/10. A local Windows test found no detectable stream-start cue in the audio received across four capture modes |
| Test suites of 0.1.21 | Server 8/8 on Windows and Linux, desktop 20/20, media 60/60, rooms and WebRTC 10/10, interface, privacy and security 24/24 |

## How it works

The diagram shows the recommended **Direta (P2P)** mode.

```mermaid
flowchart LR
    A["Your PC<br/>Das 7"] -- "nick, PIN or invite,<br/>who is in the room" --> S["Das 7 server<br/>rooms only"]
    B["A friend's PC<br/>Das 7"] -- "same" --> S
    A <== "video and audio, encrypted,<br/>straight between the PCs" ==> B
```

The server checks the PIN or invite, tracks room membership and helps the PCs establish a connection. In direct mode, video and audio travel straight between PCs. WebRTC encrypts the media using DTLS-SRTP. Connection setup relies on the server passing the connection details along accurately.

## Privacy

| What | Where it goes |
|---|---|
| Your nick and the room you enter | The Das 7 server |
| App version when creating or joining a room | The official Das 7 server checks compatibility |
| Your screen and audio | In direct mode, your PC sends them straight to viewers. In the assisted streaming test, a volunteer PC in the room can receive and forward video from Android |
| Your IP address | The other people in the room can see it, because the connection is direct. The app tells you before you join |
| Logs and diagnostics | Stay on your PC. Basic logs expire in 7 days. Advanced diagnostics are opt-in, last 30 minutes, and their details expire in 24 hours. Nothing is sent automatically |
| Access details saved on your PC | Windows protects the local vault with your account using DPAPI |
| Profile and sync | If you enable sync, a compatible server receives synced room data and the preferences you choose |

The app only captures what you pick and confirm. Nobody in the room can start a capture on your PC, and the picker hides itself and protected windows from the capture.

## Requirements

- On PC, Windows 11 x64 with the WebView2 runtime (already present on most PCs). On mobile, Android 10 or later on ARM64 or x86_64.
- A network that allows direct connections between PCs. See [known limits](#known-limits).

## Install and update

1. Download the [Beta 0.1.23 installer](https://github.com/Sitr3n01/Das7/releases/download/v0.1.23-beta/Das7-0.1.23-Instalador-x64.exe) and check its SHA-256 against [SHA256SUMS.txt](https://github.com/Sitr3n01/Das7/releases/download/v0.1.23-beta/SHA256SUMS.txt) from the same release.
2. Windows may report an unknown publisher because the installer does not yet have an Authenticode certificate. Stop if you cannot verify the source or the hash.
3. Open Das 7, pick a nickname and choose **Criar uma sala → Direta (P2P) → Criar sala**. Keep the recovery code private. Send your friends the PIN or an invitation.

**Already using Beta 0.1.22?** Leave the room and choose **Atualizar e reiniciar** in the update prompt. You can also open **Preferências → Buscar atualização**. If an update is already available, choose **Ver atualização**.

**On Beta 0.1.21**, right-click the Das 7 icon in the Windows system tray and choose **Buscar atualização**. If the prompt does not appear, close the app and install the new version over the existing copy with the same Windows account to keep your rooms and preferences.

## Known limits

- **Restricted networks.** When the network blocks direct connections, participants may appear in a room without receiving video. We recommend **Direta (P2P)**.
- **Experimental server.** If the server goes offline, the app warns you and tries to reconnect. Streams can continue for up to two minutes.
- **Phone pairing.** QR pairing requires the Android beta and a compatible server. Check that the six digits match on both devices before confirming. The **Assistida pelo PC** option for forwarding video from Android is experimental and may be unstable.
- **Availability.** Both apps have a Portuguese interface. The Android beta is experimental. Check for updates under **Preferências → Buscar atualização**. Android may ask you to confirm installation.

## Feedback

Use [**Send feedback**](https://github.com/Sitr3n01/Das7/issues/new?template=feedback.yml), also available under **Preferências → Enviar feedback**. Tell us what you tried, what you expected and what happened. Reports are public. Remove PINs, invitation links, QR codes, recovery codes, IP addresses, personal names and private content from screenshots.

## About this repository

This repository holds the public builds, the update channels and the feedback for Das 7. The source code is not published here.

| Branch | Content |
|---|---|
| `beta` | This page and the beta update manifest |

The home screen art is promotional material from *Honkai: Star Rail*, © miHoYo. Das 7 is a free fan project with no affiliation with miHoYo or HoYoverse.
