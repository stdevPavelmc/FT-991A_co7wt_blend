# Thanks and credits

This firmware stands on the work of other radio amateurs who opened up the FT-991A and shared what they found. **Thank you all. 73, Pavel CO7WT**

## Firmware for the FT-991A that helped directly

| Who | Project | What it gave to this one |
|---|---|---|
| **fregster** (Paul Fryer) | [FT991-A](https://github.com/fregster/FT991-A), MIT | The best maps of the MAIN, TFT and DSP firmware. The format of the .SFL update file with its key table, used in our packer and web patcher. The scope span change is the same bytes as his published patch `scope-spans`. His CPU interpreter was used to check ours |
| **OK2HAM** | [OK2HAM-FT991A](https://github.com/ok2ham/OK2HAM-FT991A), [ok2ham.cz](https://ok2ham.cz/ft991a) | The ideas of the 5, 10 and 20 kHz spans and of the extended transmit ranges, and his measurements and warnings about the output filters, the S-meter and flashing. No code or pictures taken |
| **R3NB** | [Black Cat](https://github.com/3x1le/Yaesu-FT991a-Black-Cat-custom-firmware) | Inspiration for the display: touch gestures on the waterfall and adjusting its level and colour by touch. The first firmware that ran in our simulator, and a guide to what is possible. No code or pictures taken |

**Extended transmit ranges:** the ten changed bytes are the same as in an unlock that was already going around among owners. We do not know who made it first.
fregster documented it, and OK2HAM's MAIN has the same change. If you are the author, please tell us and we will name you here.

## Other FT-991A projects we read and learned from

No code was taken from these.

| Who | Project | Subject |
|---|---|---|
| **M0OAI** and contributors | [FT991A-Waterfall-Envy](https://github.com/M0OAI/FT991A-Waterfall-Envy), MIT | a taller waterfall, notes on the display firmware, patcher in the browser |
| **SP9TKN** | [ft991a-spectrum-gain](https://github.com/SP9TKN/ft991a-spectrum-gain), GPL-3.0 | gain for the scope, with matching MAIN and TFT patches |
| **JL1LYE** (krisfail) | [ft991a-af-patcher](https://github.com/krisfail/ft991a-af-patcher), GPL-3.0 | audio scope, and how the display is flashed |
| **rfrht** | [991A-Commander](https://github.com/rfrht/991A-Commander), GPL-3.0 | control and memory access over CAT |

## Tools for the processors

| Who | Project | Subject |
|---|---|---|
| **rwjblue** (Robert Jackson) | [ft-891-firmware-study](https://github.com/rwjblue/ft-891-firmware-study), MIT | the FT-891 and its H8SX processor |
| **JamesL787** | [sh2a-eps-emu](https://github.com/JamesL787/sh2a-eps-emu), MIT | an SH-2A emulator |
| The **GNU** project | GCC, binutils, GDB | the compilers for both processors, and GDB's simulator to check ours |

## Rights
- These thanks do not mean that anybody named here approves of this firmware or answers for it. Please do not send them questions about it.
- Yaesu's firmware belongs to Yaesu. It is not in the public repository, and neither are finished images.
- Something missing or wrong here? Please [open an issue](https://github.com/stdevpavelmc/FT-991A_co7wt_blend/issues/new) and it will be corrected.

## Licence notice for the parts from fregster/FT991-A
The key table and format of the .SFL file, and the scope span patch:

```
MIT License

Copyright (c) 2026 Paul Fryer

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
