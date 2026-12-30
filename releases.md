---
layout: default
title: Releases
permalink: /releases/
---
{% include nav.md %}

# AxzoraOS releases

Every build is signed with the same release key and installs in place over the
one before it. `versionCode` always increases; Android refuses anything else.

## Latest release — v18.59

- **Release:** [v18.59](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.59) (`versionCode` 251, published 2026-12-25)
- **APK:** [`AxzoraOS-18.59.apk`](https://github.com/axzoraharry/axzora-ota/releases/download/v18.59/AxzoraOS-18.59.apk) — `161.8 MiB` (`169,681,499` bytes)
- **SHA-256:** `a96efe1a97d9e64cf8f8ec32b6cb3c04328c6c30727e08f5357c136b0b5f6694`

## Release history

| Version | Code | Date | Size | Release | Headline |
| --- | --- | --- | --- | --- | --- |
| 18.59 | 251 | 2026-12-25 | 161.8 MiB | [v18.59](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.59) | **Light Wars AR, INFINITY Control Plane & Dots-Hermes** — offline Three.js WebAR simulator (`:8096`), INFINITY Control Plane (`:8092`) upgraded to 15 live connectors + 9-root Storage Fabric + hardened HTTP/SSE security, Dots-Hermes pairing (`:8097`, use `DOTS_BIND=127.0.0.1:8788`), Offline 3D WebGL Suite (`:8090`, `:8091`, `:8093`, `:8094`), and HP YouTube Task Mini-App (`:8080`) |
| 18.58 | 250 | 2026-12-22 | 161.8 MiB | [v18.58](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.58) | **SATYUG Super-OS Ecosystem** — `SuperAppActivity` unified launcher & voice runner with instant offline fallback, 51-app Hub + KikaTube wired into `OmaHomeScreen`, Games Hub upgraded with AXZORA EARTH ∞ and Happy Cricket, Goa Expo Mall / Cricket Stadium / OSM vector streaming, and automatic local AI model discovery (`GET /ai/models`) |
| 18.57 | 249 | 2026-12-22 | 161.7 MiB | [v18.57](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.57) | **AXZORA EARTH ∞ (SATYUG Goa Edition)** — 3D interactive planet & city explorer (`EarthActivity`) with Esri satellite imagery and OSM 3D buildings, customizable avatars & supersonic vehicles, zero-dependency `/earth` multiplayer WebSocket rooms + God's Eye GPS beacons on `:8787`, and passwordless local `127.0.0.1:8787` Hub |
| 18.56 | 248 | 2026-12-08 | 161.5 MiB | [v18.56](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.56) | **OpenRoom, Health mode (MedGemma) & live install status** — OpenRoom desktop inside the launcher with persistent storage, Health mode chip & auto-routing to cluster MedGemma nodes, and live installer stage/progress on the Devices screen |
| 18.55 | 247 | 2026-12-07 | 161.5 MiB | [v18.55](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.55) | **Mr Happy device cluster** — Devices screen lists cluster nodes (`GET /nodes` across server candidates); assistant queries the least-busy online AI node first with existing brains as fallback |
| 18.54 | 246 | 2026-12-07 | 161.4 MiB | [v18.54](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.54) | **In-launcher AI Chat & Paperclip** — box links read from a gist and opened inside an in-app WebView with retry and browser fallback |
| 18.53 | 245 | 2026-12-06 | 161.4 MiB | [v18.53](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.53) | **Box OTA builder** — first release built and signed automatically by the box OTA builder (same app as 18.52) |
| 18.52 | 244 | 2026-11-20 | 161.4 MiB | [v18.52](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.52) | **Offline Mission Control** — bundles the 3D Live Office into the APK (`file:///android_asset/mission-control/index.html`); loads live `http://127.0.0.1:8155` first with instant offline fallback (~3.9 MB bundle) |
| 18.51 | 243 | 2026-11-20 | 158.8 MiB | [v18.51](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.51) | **Mission Control — The Live Office** — Satyug panorama skybox, six-layer Langton lattice "data weather", central holo-table, 8 s loopback OTA/ledger/service-health polling, and 6-service health beacon strip |
| 18.49 | 241 | 2026-11-11 | 158.8 MiB | [v18.49](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.49) | **Prism 4D HUD** — the Mr Happy HUD becomes one 3D stage: staggered depth choreography, ripple/tilt micro-interactions, focus hand-off, a time-trail transcript, ambient orb sway, and full `prefers-reduced-motion` support; also fixes the stale HUD version label |
| 18.48 | 240 | 2026-11-08 | 158.8 MiB | [v18.48](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.48) | The everything-hub moves to :8899 so it and the axzora-server (:8800 OTA/ledger/admin) can run at once — Mr Happy's `/api/hub` voice app-opening and the hub WebView point at the right port |
| 18.47 | 239 | 2026-11-07 | 158.8 MiB | [v18.47](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.47) | Offline voice actually speaks — `piperPhonemizeInitialize` returns the espeak-ng sample rate (22050) on success, not 0, so a working phonemizer was being marked failed and Mr Happy stayed silent; now fail-loud with a VOICE badge |
| 18.46 | 238 | 2026-11-05 | 158.8 MiB | [v18.46](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.46) | Mr Happy speaks offline — sherpa-onnx runs a Piper *lessac* voice on-device, the 18.6 MB model is bundled, and a `speak` tool + spoken memory/hub replies close the "no cloud" gap |
| 18.45 | 237 | 2026-11-05 | 104.3 MiB | [v18.45](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.45) | Happy Paisa by voice: `balance`/`mint`/`send` crashed on first use — a one-time holder built the wallet object with a null wallet, a linkage error no `catch(Exception)` can see; the wallet is now fetched per call |
| 18.44 | 236 | — | — | ↑ v18.45 | A live "paisa" balance on the home card, and the server finder probes loopback before any cached host |
| 18.43 | 235 | — | — | ↑ v18.45 | The local hub is preferred on-device (127.0.0.1) |
| 18.42 | 234 | — | — | ↑ v18.45 | Every installed app on the home screen, four to a row |
| 18.41 | 233 | — | — | ↑ v18.45 | Intermediate build |
| 18.40 | 232 | — | — | ↑ v18.45 | Happy Paisa voice tool wired into Mr Happy |
| 18.39 | 231 | — | — | ↑ v18.45 | Intermediate build |
| 18.38 | 230 | — | — | ↑ v18.45 | The admin console no longer wipes your code and seat on a hub outage |
| 18.37 | 229 | 2026-11-01 | 104.2 MiB | [v18.37](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.37) | Mr Happy fully Axzora-branded — Axzora Core headers, wake words "Axzora"/"Mr Happy" |
| 18.36 | 228 | 2026-10-27 | 104.2 MiB | [v18.36](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.36) | The on-device model proves it is a model: the archive is checked before it is called installed, a damaged file is named and offers **Repair**, resumes that arrive at the wrong offset are thrown away, and the default model is the public 547 MB Qwen 2.5 0.5B instead of a gated repo |
| 18.35 | 227 | 2026-10-27 | 104.2 MiB | ↑ v18.36 | The same model fix, uploaded minutes earlier with "Blank = default Gemma" still on the URL field; superseded |
| 18.34 | 226 | 2026-10-27 | 104.2 MiB | [v18.34](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.34) | Settings → About names the publisher — Axzora Private Limited, `harry@axzora.com`, +91 96969 69691 — tappable to mail or dial; the server reports the same three facts at `/api/identity` |
| 18.33 | 225 | — | — | ↑ v18.34 | A 1.6 GB model download survives a bad connection: `Range` resume, eight retries, the partial file kept across attempts and across app updates |
| 18.32 | 224 | — | — | ↑ v18.34 | A pinned server is actually used — the discovery loop read the first frame's empty settings and overwrote the pin with the cloud host |
| 18.31 | 223 | — | — | ↑ v18.34 | The brains stop being frozen at first composition |
| 18.30 | 222 | — | — | ↑ v18.34 | Assistant race readout names every brain that was asked |
| 18.27 | 219 | — | — | ↑ v18.34 | Three brains raced concurrently, best answer kept (`AnswerRacer`), speed only a tie-break |
| 18.26 | 218 | — | — | ↑ v18.34 | HappyBetPlay — "what's today's P/L?" answered out loud, in lakh and crore |
| 18.25 | 217 | — | — | ↑ v18.34 | The updater verifies the sha256 of the APK it installs instead of trusting its size |
| 18.24 | 216 | — | — | ↑ v18.34 | The launcher bar hands its sentence to Mr Happy instead of discarding it |
| 18.23 | 215 | — | — | ↑ v18.34 | Hub by voice — "open the sheets" resolves through the local everything-hub (`v18.23` tag carries no APK asset; included in `v18.34`) |
| 18.22 | 214 | — | — | ↑ v18.34 | Mr Happy answers your voice with **no wake word** (`VoicePrint`: a doorbell, not a lock) |
| 18.21 | 213 | 2026-10-21 | 104.2 MiB | [v18.21](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.21) | Circle secrets — a circle is a code *and* a 192-bit secret; God's Eye reads only while sharing is on |
| 18.20 | 212 | 2026-10-19 | 104.2 MiB | [v18.20](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.20) | Depth, natively — Compose screen transitions, press tilt, admin bound to one device |
| 18.19 | 211 | 2026-10-19 | 104.1 MiB | [v18.19](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.19) | Depth — 3D panel entrances, staggered rows, press tilt, reduced-motion aware |
| 18.18 | 210 | 2026-10-19 | 104.1 MiB | [v18.18](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.18) | Hub panel — latency, history, live OTA channel readout |
| 18.17 | 209 | — | — | — | Command Deck — ten quick actions, type-ahead, history, copy/export |
| 18.16 | 96 | 2026-10-18 | 104.1 MiB | [v18.16](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.16) | Omarchy terminal home |
| 18.15 | 95 | 2026-10-17 | 104.1 MiB | [v18.15](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.15) | Titled TUI frames and pinned favourites |
| 18.14 | 94 | 2026-10-15 | 104.1 MiB | [v18.14](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.14) | Command-bar calculator |
| 18.13 | 93 | 2026-10-15 | 104.1 MiB | [v18.13](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.13) | Waybar workspaces |
| 18.12 | 92 | 2026-10-15 | 104.1 MiB | [v18.12](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.12) | Fastfetch system card |
| 18.11 | 91 | 2026-10-15 | 104.1 MiB | [v18.11](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.11) | Swipe gestures |
| 18.10 | 90 | 2026-10-15 | 104.1 MiB | [v18.10](https://github.com/axzoraharry/axzora-ota/releases/tag/v18.10) | Terminal home groundwork |

18.22 to 18.34 shipped on the phone and were not published as downloadable APKs
until 18.34 (`v18.23` was tagged with no asset). The manifest on the server
stayed at 213 the whole time, so the in-app updater offered nothing for twelve
builds: the phone moved on, the channel did not. All of them are in the 18.34
asset — the table above links each to the release that actually carries it
rather than to an empty or missing tag.

Publishing an APK is a separate problem from building one. A GitHub repository
file is capped at 100 MB, whereas current builds are ~159–162 MiB (~166–170 MB)
— up from ~104 MiB in 18.34–18.45 before bundling the offline Piper voice
(18.46) and offline Mission Control (18.52). APKs therefore ship as Release
assets, and that upload is a single non-resumable POST that fails on a
phone by stalling until GitHub answers *"Upload body timed out due to
inactivity"*. Four attempts failed that way. `tools/ota/release-upload.sh` now
creates the release as a **draft**, uploads with an explicit
`--speed-limit 1024 --speed-time 30` so a stall is detected in 30 seconds
instead of 60, deletes the half-written asset before retrying, and compares
**both** the size and the sha256 the API reports against the local file before
publishing. 18.34 took 56 seconds and the downloaded bytes hash to
`28904e5c…38674`.

18.19 was built on-device without an Android SDK: the web assets were re-packed
into the signed APK and `versionCode`/`versionName` patched in the binary
manifest, then re-signed with the release key.

18.20 is the first build compiled on the phone itself. AGP ships an x86_64-only
`aapt2`; pointing Gradle at an arm64 `aapt2` (`-Pandroid.aapt2FromMavenOverride`)
lets the whole `:app:assembleRelease` run — Kotlin, R8, `lintVitalRelease`,
signing — with no SDK platform tools beyond `android.jar`. That is how the
Compose depth transitions and the keystore-bound admin console reached a device.

18.21 closes a privacy hole rather than adding a feature. A circle used to be a
short word — `/godseye?code=X` answered with a family's live positions to anyone
who guessed or overheard it. A circle is now a code plus a secret the server
mints; the creator sees it once as a join string `CODE~SECRET`, secrets are
stored `0600`, comparisons are constant time, and the `403` depends only on what
the caller sent so codes cannot be probed. God's Eye also stopped talking to the
server when sharing was switched off. **Circles created on 18.20 or earlier have
no secret and are refused — re-create them and share the new join string.**

Release assets live in
[axzoraharry/axzora-ota](https://github.com/axzoraharry/axzora-ota/releases) —
big binaries belong there as Release assets, never in a repository tree.


## A model that was only pretending to be installed

A 1.6 GB download arrived damaged — 1,647 MB on a 1,597 MB file — and Settings
said **Installed (1647MB)** because the only test was `length > 50MB`. Pressing
Load produced MediaPipe's C++ stack trace: *"Unable to read the file in zip
archive"*. A `.task` model is a ZIP archive, and the bytes on disk were not one.

18.36 checks the archive instead of its size: a local header near the start, an
end-of-central-directory record in the last 64 KB, and a central directory that
ends exactly where the file ends. That gives four named failures — truncated,
spliced, wrong file, too small — a sentence saying which one happened, and a
**Repair** button. Resumes are also stricter: a `206` that does not continue at
the exact byte offset, or a body longer than the server promised, now discards
the partial file instead of appending to it. Two downloads can no longer race on
one `.part`, and a partial file remembers which URL it came from.

The default model moved off `litert-community/Gemma3-1B-IT` — a **gated** repo,
so a plain Download answered 401 without a HuggingFace token — to the public
`Qwen2.5-0.5B-Instruct` 8-bit task: 547 MB, no account, and published in the
bundle format MediaPipe reads. Both published Qwen bundles were read back from
HuggingFace range-by-range and pass the same validation, so a genuine `.task`
can never be reported as damaged.

## Installing a build

1. Download the `.apk` for the version you want.
2. Open it. Allow *Install unknown apps* for the app you downloaded it with,
   once.
3. Android's installer verifies the signature and installs over the existing
   copy. Your settings, history and pairing survive.

The in-app path is shorter: the app checks `/update/check` on launch, offers
the build it finds, and downloads it for you. See [Docs]({{ '/docs/' | relative_url }}) for how the
manifest and the local hub work.
