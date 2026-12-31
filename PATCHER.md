# How to patch and flash

> # ⚠️ EXPERIMENTAL: READ THIS FIRST
> **Flashing modified firmware can leave your FT-991A dead and in need of repair, and may end your warranty.**
> **You do this entirely at your own risk and responsibility.** The author, CO7WT, gives no warranty of any kind and accepts no liability for any damage or loss.
> This is a hobby project, not made, approved or supported by Yaesu.
> **The way back described below is not guaranteed.** If that is not acceptable to you, do not flash.
>
> **The firmware lets the radio transmit outside the amateur bands.** That is not a permission. Transmit only where your licence allows it.
> The radio's output filters are made for the amateur bands, so signals elsewhere can be dirty.

## What you need
- An **FT-991A**. Not an FT-991: never use these files on it.
- The radio already running Yaesu's **MAIN V02-07** and **TFT V02-00**. To check: switch off, hold **A=B** and **A/B**, press POWER. Update with Yaesu's files first if it shows others.
- Yaesu's two original update packages for these versions, from the FT-991A page on yaesu.com. Yaesu's programs and update manuals come with them.
- A stable 13.8 V supply, a USB cable directly to the computer, and Yaesu's USB driver.

This repository contains none of Yaesu's firmware. Please do not ask for the files or for finished images.

## Patch
**Open <https://stdevpavelmc.github.io/FT-991A_co7wt_blend/>**
1. Read and tick the five confirmations.
2. Choose the version. *Confirmed on a radio* is the safer choice; *Not tested on a radio yet* has only run in a simulator.
3. Add Yaesu's ZIP files as you downloaded them, or the two files from them. The page finds the right files in a ZIP by their MD5 and says what is wrong with anything else.
4. Press **Patch both files**.
5. Download both. An **X** at the end of the name means experimental: `AH067_V0207X.SFL` and `TFT_AH067M_V02-00X.bin`.

All of it happens in your browser. No file is uploaded. A download appears only if the result has exactly the expected MD5.
To check a downloaded file later, add it in step 3: the page tells you whether it is a complete patched file and which version.

| File | MD5 |
|---|---|
| Yaesu's AH067_V0207.SFL | `93670ea65bf9a94f72353e919061fe5c` |
| Yaesu's TFT_AH067M_V02-00.bin | `bb8a54aa180e0031eeb8e3158037a9e4` |
| AH067_V0207X.SFL, MAIN v1.0 | `a6e08b229a6bde96de5b5f03bdb4fa14` |
| TFT_AH067M_V02-00X.bin, TFT v1.0 | `e7f61baeda718bd4326c8d22eb2f561a` |
| AH067_V0207X.SFL, MAIN v1.2 | `04639b6857acd0e13bcff2fccea2e269` |
| TFT_AH067M_V02-00X.bin, TFT v1.1 | `1baea7a405eb125d53343c2e9faa66fe` |
| AH067_V0207X.SFL, MAIN v1.4 | `009a0c32363f1ff162124d765b7f25e7` |
| TFT_AH067M_V02-00X.bin, TFT v1.1 | `1baea7a405eb125d53343c2e9faa66fe` |
| AH067_V0207X.SFL, MAIN v1.5 | `33236788ffa5791606526184f4ab812a` |
| TFT_AH067M_V02-00X.bin, TFT v1.1 | `1baea7a405eb125d53343c2e9faa66fe` |

MAIN and TFT belong together. Use both, from the same version.

## Flash
**Yaesu's own update manuals are the authority for the steps.** This is a summary.

1. Write down your menu settings and save your memories: the reset at the end erases them.
2. **First write Yaesu's unchanged original files once.** That proves your cable, driver, programs and the way back, with nothing new at risk.
3. **TFT first.** All cables off, connect USB, then DC. Hold **F(M-LIST) + BAND + MODE**, press and hold POWER until the bar at the right of VFO-A is red. Write `TFT_AH067M_V02-00X.bin` with Yaesu's TFT program. Do not interrupt it.
4. Start the radio normally and check display and touch. The patched TFT also works with Yaesu's original MAIN. Go on only if all is well.
5. **Then MAIN.** Supply off, USB connected. Hold **TXW + SPLIT** and switch the supply on; the display stays blank. In YFSW024 choose the Enhanced COM port and `AH067_V0207X.SFL`.
6. **Compare the CHECK SUM that YFSW024 shows** with the table below. If it differs, stop.
7. WRITE. Do not interrupt it. After "OK": supply off, USB off, supply on.
8. Reset: hold **F(M-LIST)** and press POWER.
9. Hold A=B and A/B while switching on: `Main:` and `TFT :` show CO7WT and the version you chose.
10. Test receive, then transmit into a **dummy load at low power** before you use an antenna.

| MAIN | CHECK SUM in YFSW024 |
|---|---|
| Yaesu V02-07 | `036D3CAE` |
| v1.0 | `036A3AF8` |
| v1.2 | `03695B1D` |
| v1.4 | `03685781` |
| v1.5 | `0366693D` |

**If a program does not accept the file name:** reports say YFSW024 takes MAIN only as `AH067_V0207.SFL`. Make a copy of the patched file with that name **in a separate folder**, so you never mix it up with Yaesu's original.

## Tell the author how it went
Whether it worked or not, please [open an issue](https://github.com/stdevpavelmc/FT-991A_co7wt_blend/issues/new). After patching, the page has a button that opens one with your versions filled in.
Say what you flashed, with which program, and what you tested. **Do not attach firmware files**, neither Yaesu's nor patched ones.
[See what others reported](https://github.com/stdevpavelmc/FT-991A_co7wt_blend/issues?q=is%3Aissue).

## If something goes wrong
- **Do not switch off while a write is running.** Read the message first and wait at least 5 minutes.
- Then supply off, DC and USB off, and start that update again from the first step, **with Yaesu's original file**.
- MAIN has a program mode (TXW + SPLIT) that does not need a working MAIN program, as far as we know. The TFT is updated through MAIN, so restore MAIN first if both fail.
- Nobody has proven that this works after every kind of failure. If Yaesu's originals fail twice, stop and contact Yaesu's service.

## Back to stock
1. Set menu 116 SCP SPAN FREQ to 50 kHz or more, and put another function on MULTI and on any F key that has TUNER or WF SPAN.
2. Write Yaesu's original files the same way.
3. Reset: hold F(M-LIST) and press POWER.
