# Xbox FrameLab V7

**Built out of necessity. Shared with everyone.**

A free, open-source, experimental browser bookmarklet for Xbox Remote Play. FrameLab locally monitors video frames and optionally filters near-duplicate frames. Pair it with your separately purchased copy of Lossless Scaling for PC-side frame generation.

[Download the project ZIP](https://github.com/vyecodes/Xbox-FrameLab/archive/refs/heads/main.zip) · [Support development (optional)](https://www.paypal.com/donate/?hosted_button_id=CVCF4EVYP9RYJ)

## Video tutorial

[![Watch the FrameLab V7 tutorial on YouTube](https://img.youtube.com/vi/Q6D-mHmYfs8/hqdefault.jpg)](https://www.youtube.com/watch?v=Q6D-mHmYfs8)

[Watch the setup and gameplay demonstration on YouTube](https://www.youtube.com/watch?v=Q6D-mHmYfs8). The recording is 60 FPS; the approximately 240 FPS PC-side presentation measurements are documented in the benchmark section below.

## Why I built this

I work in an office and spend much of my day in front of computer screens. Certain console games are locked to 30 FPS, and I found that the motion caused me visual discomfort and eye strain. I wanted smoother gameplay without buying expensive capture hardware or trusting a separate streaming client with my account credentials.

I built FrameLab to work directly in the official Xbox Remote Play browser page. The project is free under the MIT license; Lossless Scaling is a separate commercial application.

- No Elgato or external capture card required.
- No separate account login or credential collection by FrameLab. Sign in to the official Xbox service normally.
- No new executable or browser extension required.
- No explicit telemetry, external network requests, or cookie/storage reads in the supplied FrameLab JavaScript.
- No modifications to game files, console software or game memory.
- Inspectable JavaScript; no automatic updates.

## Installation (once)

1. Download the project ZIP above and extract it.
2. In Microsoft Edge, open Favorites > three dots > Import favorites. Select Favorites or bookmarks HTML file.
3. Choose [FrameLabV7 Favorite.html](FrameLabV7/FrameLabV7%20Favorite.html) from the extracted FrameLabV7 folder.
4. Make sure the Frame Lab V7 favorite is accessible in your favorites bar. If Edge strips the JavaScript URL, create a favorite and edit its URL using the complete contents of [FrameLabV7 Bookmarklet.txt](FrameLabV7/FrameLabV7%20Bookmarklet.txt).
5. Inspect [the source code](FrameLabV7/FrameLabV7.js) before running it. Do not disable browser security if sampling is blocked.

## Lossless Scaling configuration

The creator's tested Windows/Edge setup uses LSFG 3.1, Adaptive mode, target 240 FPS, Scaling Off, DXGI capture, Queue Target 1, and Draw FPS On. Adjust the target to your display and GPU capabilities; V7 does not change these settings. A sufficiently fast display is needed to physically show that many frames.

## Startup sequence (every session)

1. Open a fresh tab at [Xbox Remote Play](https://play.xbox.com/remoteplay) and connect to your console. If prompted about a controller, choose Continue with basic controls if appropriate.
2. Wait until the gameplay video is running. Remote Play may enter fullscreen automatically; press Esc or F11 to return to windowed mode so you can reach your favorites.
3. Click the imported Frame Lab V7 favorite. Look for the small green FL indicator ending in M (monitor mode).
4. Open Lossless Scaling with the settings above.
5. Return to the Xbox Remote Play tab and focus gameplay.
6. Press **F11** for browser fullscreen (not video-only fullscreen).
7. Press **Ctrl + Alt + S** to activate Lossless Scaling (or your configured scaling hotkey).
8. Press **Alt + Shift + F** to enable the experimental duplicate-frame filter. The FL indicator should end in F.

With Draw FPS enabled, the creator observed 240/240 or 60/240 before enabling filtering and around 30/240 afterward. These are Lossless Scaling input/output readings, not native game FPS. A lower input reading does not alone prove a reduction in unique duplicates or better motion. If filtering worsens performance, toggle it off.

## Controls and troubleshooting

| Shortcut | Action |
| --- | --- |
| F11 | Toggle browser fullscreen |
| Ctrl + Alt + S | Activate/deactivate Lossless Scaling, if configured |
| Alt + Shift + F | Toggle FrameLab filtering |
| Alt + Shift + X | Remove FrameLab |

Clicking the favorite again or refreshing also removes FrameLab. If audio is missing, try closing the Remote Play tab and opening a fresh one. If sampling is blocked, skip FrameLab rather than disabling security. The optional launcher is provided for convenience; the manual browser workflow above is recommended.

## Optional benchmark with NVIDIA FrameView

FrameView is NOT required for normal gameplay.

1. Open [NVIDIA FrameView](https://www.nvidia.com/en-us/geforce/technologies/frameview/) as administrator before opening a fresh Remote Play tab.
2. Set the benchmark target to LosslessScaling.exe if available, capture duration to 30 seconds, and benchmark hotkey to Scroll Lock.
3. Follow the startup sequence above, then press Scroll Lock while playing. Avoid switching windows during capture.
4. Open FrameView's output folder and inspect the log.

The creator observed that with FrameView open, output sometimes appeared limited until the benchmark started. This is an observation, not a diagnosed cause. If a capture contains only a few records, repeat the test.

## Measured PC-side presentation

Three usable FrameView captures and two unsuccessful captures on November 28, 2026:

| Run | Frame records | Elapsed seconds | Mean presentation FPS | Median interval (ms) | Reported drops |
| --- | ---: | ---: | ---: | ---: | ---: |
| [1](benchmarks/run-1.csv) | 6,850 | 29.755 | 230.18 | 4.167 | 0 |
| [2](benchmarks/run-2.csv) | 7,085 | 29.876 | 237.11 | 4.167 | 0 |
| [3](benchmarks/run-3.csv) | 9 | 25.280 | Insufficient data | — | 7 |
| [4](benchmarks/run-4.csv) | 1 | — | Insufficient data | — | 0 |
| [5](benchmarks/run-5.csv) | 7,083 | 29.996 | 236.10 | 4.167 | 0 |

![Run 5 presentation chart](benchmarks/run-5-chart.svg)

Typical steady-state presentation was approximately 240 FPS in the successful runs at 1440p. Mean FPS is calculated as (record count minus one) divided by elapsed time between first and last records. The creator reports using the filter during successful tests. The logs target Lossless Scaling and identify a virtual display; physical monitor scanout, unique generated frames and controller latency are not independently verified. These are PC-side presentation measurements, NOT native console FPS. They do not establish that FrameLab is faster than Lossless Scaling alone.

The public CSVs are new plain-text exports, retaining every record and only the four timing/drop columns; timestamps are rebased to zero. Hardware identifiers, process IDs, original timestamps and other fields are omitted for privacy. No hidden columns or original workbook are included.

## Experimental limitations

FrameLab samples a small image to estimate changes between video frames. In filter mode it overlays a full-source-resolution canvas, updating only when a sample changes. Windows compositing may still produce duplicate frames. Original synthetic testing showed fewer accepted/drawn samples with filtering enabled at 1440p (16.4/s versus 29.9/s in monitoring mode). See [original test findings](FrameLabV7/TEST%20RESULTS.txt). Monitoring also adds overhead. Compare with Lossless Scaling alone, and disable filtering if it makes things worse.

The bookmarklet executes in the official Xbox page context and is not a separate security sandbox. The supplied bookmarklet checks HTTPS and official Xbox hostnames. Static inspection is not an independent security audit. Browser or service updates may break functionality; compatibility with other streaming services is not established.

## Support the project

Any type of donation helps a brother out! :) **Not necessary!** FrameLab remains free and open-source. Sharing the project, reporting issues, or contributing improvements is appreciated just as much.

[Donate via PayPal](https://www.paypal.com/donate/?hosted_button_id=CVCF4EVYP9RYJ)

## License and disclaimer

FrameLab is an independent, unofficial experimental project, not affiliated with or endorsed by Microsoft, Xbox, NVIDIA or Lossless Scaling. The MIT license covers only original FrameLab code and documentation, not third-party software or services. Users are responsible for complying with applicable service terms. No warranty or guaranteed performance is provided. See [LICENSE](LICENSE).
