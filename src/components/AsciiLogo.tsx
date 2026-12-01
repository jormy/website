/*
 * Drawn from logo_white.svg on ascii.rest/make: each cell holds the character
 * whose shape best matches the logo's edge through it, and 8 where the logo is
 * solid. On a canvas it takes the logo's colour, lifted on a dark page where
 * it would sink into it; in a <pre> it is one ink, from the same drawing. The
 * logo is a trademark of its owner, shown here to name the language.
 */
"use client";

import { useEffect, useState } from "react";
import { JetBrains_Mono } from "next/font/google";

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
});

export type Frame = (
  t: number,
  options?: {
    paper?: boolean;
    color?: number[];
  },
) => string;

export interface LogoWhiteOptions {
  [key: string]: unknown;
  /** Seconds between glints; 0 keeps the logo still. */
  shine: number;
}

export const meta = {
  name: "logo white",
  category: "logos",
  note: "the logo white logo, glinting now and then",
  cols: 51,
  rows: 32,
  fps: 30,
  options: { shine: 3 },
  // The logo's colour for a light page, then for a dark one; each as drawn, then twice lighter for the glint.
  palette: ["#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff"],
};

// In a <pre>, in the page's own colour.
const MONO = String.raw`

             _pPq,               _pq_
            _8' '8,             qP  Op
           _8'   "8,           qP    8p
          _8"     "q          \8     '8,
         .8"       )p        .8"      )p
         qP         8,       qP        8,
        \8          "8      _8         |b
        d|           8|     d"          8,
       .8            |bpppqpP           dp
       qP             '                 |b
       d|                               |b
       8|      __pqq_          __p__    |b
       d|    _p8888888_       p88888q,  qP
       |b   \888888YY88,     q88P88888, d|
       |8   d88888P  d8b    .88|  8888| )p
       dP   /888888qp88P    '88q_p8888" '8
       dp    "88888888P  qpq,"8888888"  .8
  _____p8,     '""""'     "'   """"'    q8d00000(
  '"''''"8,                            q8____
  __pp0PP"8q,                        .pP"""""^Y0p
   '   __p8"Yq__                  ._pPY0qq__
    _p8P"     ""8(             qp0P"      ""8q
    ''         .8'             8
               q(              8,
              qP               dp
             )P                "8
            _8'                 8,
           _8"                  |b
          _8"                    8,
         _8"                     )b

`;

// On a canvas, and the colour of each cell: an index into the logo's colours.
const ART = String.raw`

             _pPq,               _pq_
            _8' '8,             qP  Op
           _8'   "8,           qP    8p
          _8"     "q          \8     '8,
         .8"       )p        .8"      )p
         qP         8,       qP        8,
        \8          "8      _8         |b
        d|           8|     d"          8,
       .8            |bpppqpP           dp
       qP             '                 |b
       d|                               |b
       8|      __pqq_          __p__    |b
       d|    _p8888888_       p88888q,  qP
       |b   \888888YY88,     q88P88888, d|
       |8   d88888P  d8b    .88|  8888| )p
       dP   /888888qp88P    '88q_p8888" '8
       dp    "88888888P  qpq,"8888888"  .8
  _____p8,     '""""'     "'   """"'    q8d00000(
  '"''''"8,                            q8____
  __pp0PP"8q,                        .pP"""""^Y0p
   '   __p8"Yq__                  ._pPY0qq__
    _p8P"     ""8(             qp0P"      ""8q
    ''         .8'             8
               q(              8,
              qP               dp
             )P                "8
            _8'                 8,
           _8"                  |b
          _8"                    8,
         _8"                     )b

`;
const INK = String.raw`

             00000               0000
            000 000             00  00
           000   000           00    00
          000     00          00     000
         000       00        000      00
         00         00       00        00
        00          00      00         00
        00           00     00          00
       00            00000000           00
       00             0                 00
       00                               00
       00      000000          00000    00
       00    0000000000       00000000  00
       00   000000000000     0000000000 00
       00   0000000  000    0000  00000 00
       00   000000000000    00000000000 00
       00    0000000000  0000000000000  00
  00000000     000000     00   00000    000000000
  000000000                            000000
  00000000000                        000000000000
   0   000000000                  0000000000
    00000     0000             00000      0000
    00         000             0
               00              00
              00               00
             00                00
            000                 00
           000                  00
          000                    00
         000                     00

`;

const START = 0.5; // seconds before the first glint
const PASS = 2; // seconds a glint takes to cross
const HALF = 5; // half its width, in cells
const LEAN = 0.9; // cells it shifts left a row down, so it leans like a slash
const SOLID = "8dbqpPYOo0"; // what the glint turns to slashes; thin edges keep their shape

const lines = (art: string) =>
  art
    .slice(1, -1)
    .split("\n")
    .map((line) => line.padEnd(meta.cols));

function logoWhite({
  shine = meta.options.shine,
}: Partial<LogoWhiteOptions> = {}): Frame {
  const { cols, rows } = meta;
  const mono = lines(MONO),
    art = lines(ART),
    ink = lines(INK);
  const n = meta.palette.length / 6;
  const every = shine > 0 ? Math.max(shine, PASS + 0.5) : 0;
  // The glint crosses the logo's ink, edge to edge, rather than the whole frame.
  let lo = Infinity,
    hi = -Infinity;
  for (const pic of [mono, art])
    pic.forEach((line, y) => {
      for (let x = 0; x < cols; x++)
        if (line[x] !== " ")
          ((lo = Math.min(lo, x + LEAN * y)),
            (hi = Math.max(hi, x + LEAN * y)));
    });
  const span = hi - lo + 2 * HALF;

  return (t, { paper = false, color } = {}) => {
    const pic = color ? art : mono;
    const since = t - START;
    const at =
      every && since >= 0
        ? lo - HALF + (span * (since % every)) / PASS
        : -Infinity;
    const out: string[] = [];
    for (let y = 0; y < rows; y++) {
      let line = "";
      for (let x = 0; x < cols; x++) {
        let ch = pic[y][x];
        if (ch !== " ") {
          const d = Math.abs(x + LEAN * y - at);
          let k = d < HALF ? 1 - d / HALF : 0;
          k = k * k * (3 - 2 * k);
          if (k > 0.55 && SOLID.includes(ch)) ch = "/";
          if (color)
            color[y * cols + x] =
              (paper ? 0 : 3 * n) +
              (k > 0.6 ? 2 : k > 0.25 ? 1 : 0) * n +
              parseInt(ink[y][x], 36);
        }
        line += ch;
      }
      out.push(line);
    }
    return out.join("\n");
  };
}

export default function AsciiLogo() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const start = performance.now();

    const interval = setInterval(() => {
      setTime((performance.now() - start) / 1000);
    }, 33); // approx 30 fps

    return () => clearInterval(interval);
  }, []);

  const frame = logoWhite();

  return (
    <pre
      className={`text-black-300 text-xs leading-[1.2] whitespace-pre ${jetBrainsMono.className}`}
    >
      {frame(time)}
    </pre>
  );
}
