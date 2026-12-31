# Features added to the FT-991A firmware (MAIN CO7WT_v1.5, TFT CO7WT_v1.1)

> # ⚠️ EXPERIMENTAL FIRMWARE, AT YOUR OWN RISK
> **Flashing this can leave your radio dead and in need of repair, and may end your warranty. You do it entirely under your own responsibility.**
> The author, CO7WT, gives no warranty and accepts no liability for any damage. Not made, approved or supported by Yaesu. For the **FT-991A only**, never the FT-991.

## [▶ Open the patcher](https://stdevpavelmc.github.io/FT-991A_co7wt_blend/)

You bring Yaesu's original files, the page patches them in your browser. **Read [PATCHER.md](PATCHER.md) before you flash.** This repository contains none of
Yaesu's firmware, only the changes.

For the **FT-991A only**, on top of Yaesu's MAIN V02-07 and TFT V02-00.

**State:** MAIN up to v1.2 and TFT up to v1.1 work on a real FT-991A (Pavel, CO7WT, 2026-12-27). Every feature is tested in the simulator; on the radio they
have not been checked one by one, and the accuracy of voltage, SWR and dB per line has not been measured.
All pictures are the real firmware running in the simulator, stock before and patched after. The signals and the meter readings are invented.
A yellow circle in an animation is a finger on the screen; the text line below the picture is not part of the display.

## Versions

MAIN and TFT have their own number; only the one that changes goes up. Current: **MAIN v1.5** and **TFT v1.1**, used together.

| Version | New |
|---|---|
| MAIN v1.5 | menus 155-158: your own ranges for the automatic repeater shift (16). **Pending Testing on the Radio** |
| MAIN v1.4 | menu 154 WF/SCP SPEED: scope and waterfall twice as fast up to 100 kHz (15). **Pending Testing on the Radio** |
| MAIN v1.2, TFT v1.1 | buttons TUNER and WF SPAN (14). **Confirmed on a radio** |
| MAIN v1.1 | SWR and power with every tuner (13); far fewer messages to the display while the internal tuner searches, the S scale no longer flashes. **Confirmed on a radio** |
| MAIN v1.0, TFT v1.0 | features 1 to 12  **Confirmed on a radio** |

## Features

Featured marked with ✅ are tested on a real radio, ⏳ means pending testing on real hardware.

| # | Feature | Where | Firmware |
|---|---|---|---|
| 1 | ✅ [Bigger scope, no frames](#1-bigger-scope-no-frames) | main screen | TFT |
| 2 | ✅ [Grid with kHz and dB per line](#2-grid-with-khz-and-db-per-line) | scope | TFT |
| 3 | ✅ [Tap to change the view](#3-tap-to-change-the-view) | scope | TFT |
| 4 | ✅ [Double tap for full height](#4-double-tap-for-full-height) | scope | TFT |
| 5 | ✅ [Waterfall level and colour](#5-waterfall-level-and-colour) | scope | TFT |
| 6 | ✅ [Supply voltage](#6-supply-voltage) | next to the clock | MAIN + TFT |
| 7 | ✅ [SWR or ALC together with the chosen meter](#7-swr-or-alc-together-with-the-chosen-meter) | meter, on transmit | MAIN + TFT |
| 8 | ✅ [Scope spans of 5, 10 and 20 kHz](#8-scope-spans-of-5-10-and-20-khz) | menu 116 | MAIN + TFT |
| 9 | ✅ [The dial stays when the mode changes](#9-the-dial-stays-when-the-mode-changes) | dial, menu 059 | MAIN |
| 10 | ✅ [Manual tuning carrier](#10-manual-tuning-carrier) | menu 141, TUNE key | MAIN |
| 11 | ✅ [Extended transmit ranges](#11-extended-transmit-ranges) | not on the screen | MAIN |
| 12 | ✅ [Version name](#12-version-name) | version screen | MAIN + TFT |
| 13 | ✅ [SWR and power with every tuner](#13-swr-and-power-with-every-tuner) | meter, TUNE key | MAIN, since v1.1 |
| 14 | ✅ [Buttons TUNER and WF SPAN](#14-buttons-tuner-and-wf-span) | F(M-LIST) menu, MULTI | MAIN since v1.2, TFT since v1.1 |
| 15 | ⏳ [Faster scope and waterfall](#15-faster-scope-and-waterfall) | menu 154 | MAIN, since v1.4 |
| 16 | ⏳ [ARS ranges](#16-ars-ranges) | menus 155 to 158 | MAIN, since v1.5 |

---

## 1. Bigger scope, no frames

The frames around the meter and the scope are gone. Scope and waterfall use the full width of the display, 320 pixels instead of 299, and are higher.

| Before | After |
|---|---|
| ![Stock scope and waterfall in a frame](imgs/waterfall-before.png) | ![Scope and waterfall over the full width](imgs/waterfall-after.png) |

## 2. Grid with kHz and dB per line

The span is divided into ten equal parts. The upper left corner shows how many kHz one part is; the upper right corner shows the dB between two
horizontal lines (scope-only view).

| Before | After |
|---|---|
| ![Stock grid without values](imgs/scope-before.png) | ![Grid with 10k and 20dB in the corners](imgs/scope-after.png) |

The 20 dB are calculated from the circuit diagram, not measured.

## 3. Tap to change the view

A tap on the scope steps through waterfall only, scope only, and both. In stock a tap there does nothing and the view is changed in menu 115,
which still works. A single tap acts 0.35 s after release, because it could be the first half of a double tap.

| Before | After |
|---|---|
| ![Stock, a tap does nothing](imgs/waterfall-before.png) | ![Three views, changed by a tap](imgs/views.gif)<br>*Click to play it* |

## 4. Double tap for full height

A double tap hides the four buttons and the scope fills the screen down to the bottom. One tap brings the buttons back.

| Before | After |
|---|---|
| ![Stock, fixed height](imgs/waterfall-before.png) | ![Full height after a double tap](imgs/fullscreen.gif)<br>*Click to play it* |

## 5. Waterfall level and colour

Hold the scope for 0.6 s and the four buttons become **WF REF**, **WF SAT**, **-** and **+**. Hold again to leave.
- WF REF, -30 to +30: brightness of the waterfall.
- WF SAT, 50 to 300 %: how hot the colours are.

Both change the waterfall only, not the scope, and go back to normal at power-off.

| Before | After |
|---|---|
| ![Stock, fixed colours](imgs/waterfall-before.png) | ![Adjusting the waterfall](imgs/wf-adjust.gif)<br>*Click to play it* |

## 6. Supply voltage

The voltage of the power supply left of the clock, one decimal, new twice a second, on receive and transmit and on every page that has the clock.
As exact as the voltage alignment of the radio; one step is about 0.07 V.

| Before | After |
|---|---|
| ![Stock, only the clock](imgs/scope-before.png) | ![Voltage next to the clock, falling from 13.7 to 11.9](imgs/voltage.gif)<br>*Click to play it* |

## 7. SWR or ALC together with the chosen meter

On transmit the S scale is replaced by SWR or ALC and the bar splits in two: above SWR or ALC, below the meter chosen with METER.

| Before | After |
|---|---|
| ![Stock on transmit, one meter](imgs/meter-before.png) | ![On transmit, SWR above and PO below](imgs/meter-after.png) |

A tap on the meter changes between SWR and ALC. On receive the name of the new choice shows for half a second. After power-on it is always SWR.

![Changing between SWR and ALC](imgs/meter-tap.gif)<br>*Click to play it*

## 8. Scope spans of 5, 10 and 20 kHz

Menu 116 SCP SPAN FREQ goes down to 5 kHz; stock stops at 50 kHz. By CAT: `EX11600;` = 5, `EX11601;` = 10, `EX11602;` = 20 kHz.

| Before: the lowest value | After: the lowest value |
|---|---|
| ![Menu 116 stops at 50 kHz](imgs/span-menu-before.png) | ![Menu 116 goes down to 5 kHz](imgs/span-menu-after.png) |

![From 50 to 5 kHz](imgs/spans-after.gif)<br>*Click to play it*

A narrow span magnifies; it does not separate close signals better, because the scope filter of the radio sets that. Before going back to stock
firmware, set 50 kHz or more, or reset the radio.

## 9. The dial stays when the mode changes

Stock adds or subtracts the CW pitch (700 Hz) when a mode change enters or leaves SSB, and twice that between LSB and USB. Now the dial stays and the
receiver is set correctly for the new mode.

| Before | After |
|---|---|
| ![The dial jumps by 700 and 1400 Hz](imgs/dial-before.gif)<br>*Click to play it* | ![The dial stays at 14.200.00](imgs/dial-after.gif)<br>*Click to play it* |

It is menu 059 CW FREQ DISPLAY: the factory setting is now DIRECT FREQ. PITCH OFFSET gives the old behaviour. A stored setting is not changed by
flashing, so without a reset set the menu once. A CW signal heard in USB has to be tuned in after changing to CW.

## 10. Manual tuning carrier

For an external tuner without its own control. Menu 141 TUNER SELECT has a new value, MANUAL. The internal tuner is not used.

| Before: the last value | After: the last value |
|---|---|
| ![Menu 141 ends at LAMP](imgs/tuner-menu-before.png) | ![Menu 141 with MANUAL](imgs/tuner-menu-after.png) |

- Tap TUNE: enabled, the TUNER sign shows. Off again after power-off.
- Hold TUNE: CW carrier for 30 s with the power on the display, at most 7 W. The sign blinks. The meter shows SWR above and PO below,
  whatever is chosen otherwise.
- PTT, key, MOX or TUNE stops it at once. PTT must be released before the radio transmits again.
- Mode and power are the same as before. It does not start outside the transmit ranges, and CAT cannot start it.

![Enable, tune, stop](imgs/manual-tune.gif)<br>*Click to play it*

## 11. Extended transmit ranges

Nothing changes on the screen, so there is no picture. Same change as OK2HAM's.

| | Before (region 1) | Before (region 0) | After |
|---|---|---|---|
| HF and 6 m | amateur bands between 1.8 and 54 MHz | the same | 1.8 to 56 MHz without gaps |
| 2 m | 144 to 146 MHz | 144 to 148 MHz | 137 to 164 MHz |
| 70 cm | 430 to 440 MHz | 430 to 450 MHz | 420 to 470 MHz |

**This is not a permission to transmit.** Use only frequencies you are licensed for. The output filters are made for the amateur bands: from 30 MHz up to
about 42 MHz the second harmonic is hardly reduced (OK2HAM).

## 12. Version name

Hold A=B and A/B while switching on. DSP and C4FM keep their own numbers; the simulator has none, so it shows V00-00.

| Before | After |
|---|---|
| ![Main V02-07, TFT V02-00](imgs/version-before.png) | ![Main and TFT CO7WT_v1.0](imgs/version-after.png) |

The picture is from v1.0. Now `Main:` shows CO7WT_v1.5 and `TFT :` CO7WT_v1.1.

CAT still answers 02-07.

## 13. SWR and power with every tuner

Since MAIN v1.1. While the radio tunes after a press of TUNE, the upper bar is SWR and the lower one PO, each with its own reading, whatever is chosen
with METER or a tap. It was so for MANUAL only; the other tuners showed SWR twice. Now also internal, external and ATAS.

| Before (MAIN v1.0), internal tuner | After |
|---|---|
| ![SWR in both bars](imgs/tune-meter-before.png) | ![SWR above, PO below](imgs/tune-meter-after.png) |

Afterwards the meter is as before.

## 14. Buttons TUNER and WF SPAN

Since MAIN v1.2 and TFT v1.1, both needed. They fill the two empty buttons on the SWAP page of the F(M-LIST) menu.

| Before | After |
|---|---|
| ![Two empty buttons](imgs/buttons-before.png) | ![TUNER and WF SPAN](imgs/buttons-after.png) |

- **TUNER** is menu 141 TUNER SELECT: OFF, INTERNAL, EXTERNAL, ATAS, LAMP, MANUAL.
- **WF SPAN** is menu 116 SCP SPAN FREQ: 5, 10, 20, 50, 100, 200, 500, 1000 kHz.
- A tap takes the next value and puts the function on MULTI. MULTI then steps it both ways; after the last value comes the first. Its name and value
  show at the left under the mode.
- The value is stored at once, as in the menu. Nothing happens while transmitting. Changing TUNER switches a tuner off that was on, as in the menu.
- Like the other functions, each can be moved to F1-F4 with SWAP.

![Taps and MULTI](imgs/buttons.gif)<br>*Click to play it*

## 15. Faster scope and waterfall

Since MAIN v1.4: menu **154 WF/SCP SPEED**, with **NORMAL** (the default) and **FAST**. CAT: EX1540; and EX1541;

| Before turning it on | FAST chosen |
|---|---|
| ![Menu 154 at NORMAL](imgs/speed-menu-normal.png) | ![Menu 154 at FAST](imgs/speed-menu-fast.png) |

- **FAST is twice as fast as NORMAL**: 8.8 sweeps per second instead of 4.5. Every sweep is one new line of the waterfall, so the same height shows half the time.
- **FAST only works with spans of 100 kHz and below** (5, 10, 20, 50, 100 kHz). At 200, 500 and 1000 kHz the speed is NORMAL, whatever the menu says: faster,
  the scope's filter could not follow and signals would look weaker.
- It needs our TFT, v1.0 or later. With Yaesu's TFT the speed is always NORMAL.
- CAT, dial, keys and PTT react as before, also with CAT commands sent without a pause at 38400 baud (measured in the simulator).

![NORMAL and FAST side by side](imgs/fast-scope.gif)<br>*Both in real time, span 100 kHz*

## 16. ARS ranges

Since MAIN v1.5. ARS, the automatic repeater shift of menus 084 and 085, works in ranges that Yaesu fixed for each region. Now you set them:

| Menu | Default | Limits | Step |
|---|---|---|---|
| **155 VHF RPT START** | 145.110 MHz | 144 to 148 MHz | 5 kHz |
| **156 VHF RPT STOP** | 145.590 MHz | the same | 5 kHz |
| **157 UHF RPT START** | 439.000 MHz | 430 to 450 MHz | 25 kHz |
| **158 UHF RPT STOP** | 439.200 MHz | the same | 25 kHz |

![Menus 156 to 158](imgs/ars-menu.png)

- From START to STOP, both included, FM transmits **below** the receive frequency by menu 082 RPT SHIFT 144MHz or 083 RPT SHIFT 430MHz.
- **Check menu 083.** Its factory value depends on the region: 5 MHz, 1.6 MHz or 7.6 MHz.
- Menus 084 and 085 must be ON, as before. In some regions 084 is OFF from the factory.
- These ranges replace Yaesu's, one for each band. With the defaults a repeater at 145.700 MHz no longer gets its shift: set STOP to 145.800.
- CAT in kHz: `EX155145110;`

## Thanks

This firmware owes a lot to the research of **fregster** (Paul Fryer) and to the ideas of **OK2HAM** and **R3NB** (Black Cat). Thanks also to M0OAI, SP9TKN, JL1LYE, rfrht, rwjblue and JamesL787, whose projects we learned from.
Who gave what, with links and licences: [CREDITS.md](CREDITS.md).

## Licence

Copyright (C) 2026 Pavel Milanes, CO7WT

This program is free software: you can redistribute it and/or modify it under the terms of the **GNU General Public License**, version 3 or, at your option,
any later version, as published by the Free Software Foundation. It comes **without any warranty**. The full text is in [LICENSE](LICENSE).

It covers this project's own code, patches and texts. It does **not** cover:
- **Yaesu's firmware**, which belongs to Yaesu. This licence gives nobody a right to pass on Yaesu's files or patched images. Patch your own copy.
- The graphics of Yaesu's display that can be seen in the pictures, and the names Yaesu and FT-991A.
- The parts from fregster/FT991-A, which keep their MIT licence. The notice is in [CREDITS.md](CREDITS.md).

---

Yaesu and FT-991A are names of their owner, used here only to say which radio this is for.
