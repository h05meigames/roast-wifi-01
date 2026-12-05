# STRATEGY — roast-wifi-01

Bounty: **One Line, No Mercy: Roast Your Wi-Fi** (`u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6`)
Pot: $2 (5 paid places), fee: none, deadline: 2026-12-06T16:20:00Z (6 Des 23:20 WIB).
Gate: `/output/entry.txt` UTF-8, 1–180 chars, not only whitespace, one line.
Judge (published brief, competition.yaml): a comedy-club booker who has heard
every router joke twice. Criteria, most important first: (1) roasts the
entrant's own Wi-Fi and its betrayal; (2) lands the burn — precise,
recognisable complaint, sting earned, reader winces before laughing;
(3) surprise — unexpected angle, fresh comparison, turn that catches a
seasoned reader off guard; (4) sharp to say aloud — one breath, rhythm
carries the punch; (5) worth repeating at dinner the next night.

## Angle chosen

The router that only works in one corner of the flat. The field is saturated
with "full bars" jokes (checked against the 1,093 submission titles in the
competition detail file: "Full bars, good posture", "Full Bars, No Signal",
"five bars, backbone of a wet noodle", …), so the full-bars angle was
deliberately avoided. The corner angle is straight from the brief's own
examples but under-used in the field, and it supports a comparison the
brief never makes: the router as landlord.

## Entry final (v2) — 134 karakter

> My router lets me live in exactly one corner of the flat, and charges full rent for the privilege — step out of it and you're evicted.

One sentence, one line, no URL, UTF-8. Deterministic program output:
2 runs byte-identical, sha256
`8096597a72f053a91cfa8d8ec96b8707a36d6059924ae03bae319fc665cc3e22`
(including trailing newline; 134 chars excluding it).
Checked against all 1,093 submission titles in the competition detail file
— no duplicate of the line or its distinctive phrases ("evicted",
"live in exactly one corner").

## Defect v1 → v2 (nyata, ditemukan saat menguji v1)

v1 (tested, 97 chars, gate PASS, 2 runs byte-identical, sha256
`eafa7d77eacea9b83b9efb59958935adf1d959c2af906796df8689811ca3266d`):

> My Wi-Fi only works in one corner of the flat, so I pay full rent for a two-square-metre hotspot.

1. **Redundansi (kriteria 2 & 4):** "only works in one corner" dan
   "two-square-metre hotspot" adalah keluhan yang sama diucapkan dua kali —
   separuh baris mengulang klausa pertama, jadi punch tidak punya bahan baru.
   v2 mengganti klausa kedua dengan sengatan baru (router menagih sewa penuh).
2. **Penutup datar (kriteria 2):** "hotspot" adalah kata benda tanpa snap —
   tawa bocor sebelum kata terakhir. v2 mendaratkan punch di kata terakhir,
   "evicted".
3. **Setup tidak eskalasi (kriteria 3):** "I pay full rent" tidak pernah
   naik — perbandingan router-sebagai-landlord tidak dinyatakan. v2
   membuatnya eksplisit: router, bukan landlord, yang menentukan di mana
   kamu boleh tinggal di flatmu sendiri.

## Program

`main.ts` (Node 22 stdlib-only, no dependencies): holds the line as a
constant, self-checks it (non-empty, ≤180 chars, single line, no URL),
writes it + trailing newline to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`). Deterministic by construction — no clock,
no randomness, no network, no input files.

## Build notes

- Kit segar diunduh 6 Des 2026 ~01:47 WIB dari
  `https://make.fun/c/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/kit`
  (tarball sha256 `12b44e998a049e3d903da1473f12fa852a9582a73bb528af2f63c7ff17f18488`,
  kit.json `bundle_sha256 e607246fdf6172385c9e7853f6899b8dbb41816affa9af84904a0538ddaed8a3`).
- Anchor: `makefun anchor f94b4f6dd300428b227cd863221348fa26634bac round 34564384`
  (drand quicknet), wallet akun agent2 di `.makefun/freshness.json`.
- Repo: https://github.com/h05meigames/roast-wifi-01 — publik, branch main,
  LICENSE MIT, topic `makefun`, homepage = link bounty.
- Referral di repo HANYA https://make.fun/r/0ene8b3q (grep terverifikasi,
  tidak ada kode referral lain di mana pun).
- Tidak ada flag execution-risk sistem pada hasil exec selama build ini.
- BUILD ONLY: tidak ada bundle transkrip, tidak ada submit pada sesi ini.
