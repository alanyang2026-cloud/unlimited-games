# Third-Party Notices

This project bundles code from the following third-party open-source
projects. Their licenses are reproduced in full below.

---

## Night Watch (`public/games/doorman.html`) — inspiration only

The passport-style ID card layout takes visual cues from
**Papers-Please Document Generator** by woodendoors7
(https://github.com/woodendoors7/PapersPleaseDocumentGenerator,
GPL-3.0). No code or assets are bundled — only the general
"official document" aesthetic, which is not copyrightable.

The five-sense visitor report mechanic (sight / hearing / smell /
touch / temperature) is inspired by **The Gatekeeper's Insight**
by adamico (https://github.com/adamico/gatekeeper-insight,
MIT License). No code, assets, or descriptive text are bundled —
all copy in this game is original.

---

## Find the Door (`public/games/door-escape.html`)

Adapted from **FableDevil** — a browser rage-platformer by Leonxlnx.
Repository: https://github.com/Leonxlnx/level-devil

Removed the `@vercel/analytics` runtime import; the rest of the
game (canvas engine, level data, art, audio) is used unmodified.

Licensed under the MIT License.

```
MIT License

Copyright (c) 2026 Leonxlnx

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

---

## 8-Ball Pool (`public/games/pool/`)

Adapted from **Classic Pool Game** by Chen Shmilovich (henshmi).
Repository: https://github.com/henshmi/Classic-Pool-Game

Change: `script/AI/AITrainer.js` adds random aiming error to the
computer player on Easy, Medium and Hard. `script/menu/MainMenu.js` moves
the mute button to the bottom-right corner.

Background music: "Bossa Antigua" by Kevin MacLeod (incompetech.com),
licensed under CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/).

Code licensed under the MIT License (full text also in
`public/games/pool/LICENSE.txt`):

```
MIT License

Copyright (c) [2018] [Chen Shmilovich]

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

---

## Tower Building (embedded, not bundled)

**Tower Building Game** by iamkun, loaded in a frame from
https://iamkun.github.io/tower_game/ (MIT License,
https://github.com/iamkun/tower_game). No code or assets are copied.
