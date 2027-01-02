# Third-party notices

This repository includes work by other people. It stays under the licences below, not the [MIT License](LICENSE) that covers the rest of the project.

Packages installed by npm are not listed, because each one carries its own licence. Neither are libraries and fonts that a piece loads from a CDN, such as [VantaJS](https://github.com/tengbao/vanta) by Teng Bao (MIT).

## Adapted works

### Molly Roger

`public/pieces/games/molly-roger.html`

An interactive adaptation of [*The Ghost of Molly Roger*](https://scp-wiki.wikidot.com/the-ghost-of-molly-roger) by psul, published on the SCP Foundation wiki under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). The story has been turned into a branching game with new text and artwork. As the licence requires, the adaptation is released under CC BY-SA 3.0 too. If you share it or build on it, credit psul and Mike Higgins, say what you changed, and use the same licence.

### Listen to Wikipedia

`public/embedded-apps/listen-to-wikipedia`

Based on [Listen to Wikipedia](https://github.com/hatnote/listen-to-wikipedia) by Stephen LaPorte and Mahmoud Hashemi (BSD 3-Clause), which is based in part on [Listen to Bitcoin](https://github.com/MaxLaumeister/Listen-To-Bitcoin) by Maximillian Laumeister (MIT). Both licences are in [LICENSE.txt](public/embedded-apps/listen-to-wikipedia/LICENSE.txt).

## Data

| Data | Where | Source and terms |
| --- | --- | --- |
| WordNet, © Princeton University | Text Mixer (3.0) and Anagrams (3.1) | [WordNet licence](public/embedded-apps/text-mixer/assets/data/WORDNET-LICENSE.txt) |

The map tiles, avatars, books and other live content come from outside services and are covered by those services' terms. Robohash artwork is CC BY, by the artists credited in that app.

## Fonts

These are under the [SIL Open Font License 1.1](https://openfontlicense.org), except Special Elite, which is under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0).

| Font | Copyright | Used in |
| --- | --- | --- |
| Archivo | 2020 The Archivo Project Authors | Cut Up Machine |
| Atkinson Hyperlegible | 2020 Braille Institute of America, Inc. | Morse Code, Nimi Pona |
| Bricolage Grotesque | 2022 The Bricolage Grotesque Project Authors | CSS Gradient Lab |
| Chakra Petch | 2018 The Chakra Petch Project Authors | Asteroid Field |
| DM Mono | 2020 The DM Mono Project Authors | Cut Up Machine, Text Mixer |
| Fraunces | 2020 The Fraunces Project Authors | Anagrams, Morse Code, Nimi Pona |
| Host Grotesk | 2023 The Host Grotesk Project Authors | The site itself |
| Instrument Sans | 2022 The Instrument Sans Project Authors | Colour Palette |
| Inter | 2016 The Inter Project Authors | The site itself, Connect 4, Rockfall |
| JetBrains Mono | 2020 The JetBrains Mono Project Authors | CSS Gradient Lab, Morse Code, Rockfall |
| Jost | 2020 The Jost Project Authors | Text Mixer |
| Silkscreen | 2001 The Silkscreen Project Authors | Phonetic Alphabet |
| Special Elite | Astigmatic | Cut Up Machine |

## Code

Nimi Pona has its own list: [THIRD_PARTY_NOTICES.txt](public/embedded-apps/nimi-pona/THIRD_PARTY_NOTICES.txt).

### MIT License

| Library | Copyright | Included in |
| --- | --- | --- |
| [three.js](https://github.com/mrdoob/three.js) | © 2010-2026 three.js authors | Asteroid Field, Binary Jazz, Chess, Connect 4, N1 Starfighter, Robohash |
| [PixiJS](https://github.com/pixijs/pixijs) | © 2013-2023 Mathew Groves, Chad Engler | Apache Canyon, Rockfall |
| [React](https://github.com/facebook/react) | © Meta Platforms, Inc. and affiliates | Chess, CSS Gradient Lab, URL Extractor |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | © 2019 Paul Henschel | Chess |
| [Drei](https://github.com/pmndrs/drei) | © 2020 react-spring | Chess |
| [react-spring](https://github.com/pmndrs/react-spring) | © 2018-present Paul Henschel, react-spring, all contributors | Chess |
| [Preact](https://github.com/preactjs/preact) | © 2015-present Jason Miller | Morse Code, Nimi Pona |
| [Workbox](https://github.com/GoogleChrome/workbox) | © 2018 Google LLC | Colour Palette, Morse Code |
| [ScrollOut](https://www.jsdelivr.com/package/npm/scroll-out) | © Christopher Wallis | `public/vendor` |
| [shadcn/ui](https://github.com/shadcn-ui/ui) | © 2023 shadcn | `src/components/ui` |

> Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

### Other licences

- **[chess.js](https://github.com/jhlywa/chess.js)**, © 2025 Jeff Hlywa, BSD 2-Clause. In Chess, with the full licence kept in the file.
- **[Lucide](https://github.com/lucide-icons/lucide)**, © 2026 Lucide Icons and Contributors, ISC. In Chess.
- **[tiny-lru](https://github.com/avoidwork/tiny-lru)**, © 2026 Jason Mulligan, BSD 3-Clause. In Apache Canyon.
- **[postprocessing](https://github.com/pmndrs/postprocessing)**, © 2015-2025 Raoul van Rüschen, Zlib. In Asteroid Field.

<details>
<summary>ISC License (Lucide)</summary>

Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

</details>

<details>
<summary>BSD 3-Clause License (tiny-lru)</summary>

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
* Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.
* Neither the name of tiny-lru nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

</details>

<details>
<summary>Zlib License (postprocessing)</summary>

This software is provided 'as-is', without any express or implied warranty. In no event will the authors be held liable for any damages arising from the use of this software.

Permission is granted to anyone to use this software for any purpose, including commercial applications, and to alter it and redistribute it freely, subject to the following restrictions:

1. The origin of this software must not be misrepresented; you must not claim that you wrote the original software. If you use this software in a product, an acknowledgment in the product documentation would be appreciated but is not required.
2. Altered source versions must be plainly marked as such, and must not be misrepresented as being the original software.
3. This notice may not be removed or altered from any source distribution.

</details>
