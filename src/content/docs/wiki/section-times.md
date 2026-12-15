---
title: What times do UPLB section names correspond to?
description: A glossary of UPLB AMIS section codes covering letter ladders, NSTP/HK/GI/residency/ROTC, MS/PhD course numbers (200+/300+/400+), every activity type, and L/R/C suffixes.
---

Every class row in [Room TBA](https://room-tba.uplb.tools) has an AMIS **activity type** (`LEC`, `LAB`, `RCT`, ...) and a **section code** (`B`, `ST`, `AB2R`, `G-1L`, ...). This page lists every type and section-code pattern observed in the archive, then shows which letters preview WF vs TTh lecture times.

## The short answer

For regular-semester lectures, treat the letter as a time-block code. **A–H** mostly mean **WF**, and **S–Z** mean the same clock starts on **TTh**. Digits and trailing **L** / **R** / **C** mark parallel groups, labs, recitations, and computational labs. Thesis and special-problem sections use faculty-style codes, not the clock ladder.

**NSTP**, **HK**, **GI**, **residency**, and **ROTC / MS** use different section grammars—college/component codes, activity titles, or enrollment placeholders. Graduate research uses course numbers **200+ / 300+ / 400+** with advisor-style section codes.

The AMIS schedule row remains the source of truth. Codes below are a preview built from Room TBA's imported rows (July 16, 2026 archive census; 87.5% match rate across 8,917 single-letter regular-semester lectures).

## Activity types

These are the twelve `type` values present in Room TBA's `classes` table across all imported terms:

| Code | Meaning | Rows | Notes |
| --- | --- | --- | --- |
| `LEC` | Lecture | 22,547 | Primary class meeting. The section letter often encodes day + start. |
| `LAB` | Laboratory | 12,679 | Usually ends in `L` (`B3L`, `G-1L`). Letter echoes parent lecture; time is independent. |
| `THE` | Thesis | 9,651 | Usually no fixed room/schedule in AMIS. Section often advisor initials + number. |
| `SPR` | Special problem | 2,509 | Usually roomless. Section often initials + number. |
| `PRA` | Practicum | 2,372 | May meet off-campus and rarely has a campus room code. |
| `DSR` | Dissertation | 700 | Graduate thesis-level, almost never scheduled on the map. |
| `RCT` | Recitation | 203 | Usually ends in `R` (`AB2R`, `UV-1R`). Bundled with its parent lecture in the planner. |
| `SEM` | Seminar | 78 | Small discussion section that may reuse a single letter or a numbered code. |
| `IND` | Independent study | 69 | No fixed room. The section is often faculty initials. |
| `CPT` | Computational / computer laboratory | 55 | Often ends in `C` (`AB-1C`, `UV-2C`). Same parent-letter idea as labs. |
| `STO` | Special topics | 45 | Department-defined topics, and the letter ladder rarely applies. |
| `FLD` | Fieldwork | 13 | Off-site or field meetings. The schedule may be empty or atypical. |

## How a section label is built

A section string is usually *parent letter(s)* + optional *group number* + optional *activity suffix*. Read left to right.

| Pattern | Examples | Meaning |
| --- | --- | --- |
| `X` | `B`, `U` | Single letter = one lecture section on the WF (`A–H`) or TTh (`S–Z`) ladder. |
| `XY` | `AB`, `ST`, `UV` | Two-letter code = larger or multi-hour offering that still sits near those letter blocks. |
| `Xn` / `XYn` | `B1`, `AB2`, `ST3` | Digits distinguish parallel lecture sections that share the same letter family. |
| `XnL` / `XYnL` | `B3L`, `AB1L`, `ST11L` | Compact lab, built from parent lecture + group number + `L`. |
| `X-nL` / `XY-nL` | `G-1L`, `UV-2L`, `A2-7L` | Dashed lab form (same meaning as compact `L`). |
| `XnR` / `XYnR` | `AB2R`, `ST1R` | Compact recitation (`RCT`), built from parent lecture + number + `R`. |
| `X-nR` / `XY-nR` | `UV-1R`, `B-2R` | Dashed recitation form. |
| `…C` | `AB-1C`, `UV-2C` | Computational lab (`CPT`) slot under the parent letter. |
| `nL` | `1L`, `3L` | Lab numbered without a parent letter (common in CHEM / PHYS / ENSC). |
| `TBA` | `TBA` | To be announced. A section code, not a time block. |
| `Initials+n` | `AAB1`, `DRD3` | Thesis / SP / dissertation / independent study keyed to faculty initials, not the clock ladder. |

## Paired WF / TTh lecture blocks

Letters **J, K, L, M, N, O, P, Q, R** don't appear as standalone single-letter sections in the archive (`L` and `R` show up as lab/recit suffixes instead; `I` appears only once).

| WF section | TTh section | Usual start | Common observed windows | Pattern match |
| --- | --- | --- | --- | --- |
| `A` | `S` | 7:00 | 7:00–8:00 or 7:00–8:30 | WF 78.4%, TTh 86.8% |
| `B` | `T` | 8:30 / 9:00 | 8:30–10:00 or 9:00–10:00 | WF 81.0%, TTh 90.9% |
| `C` | `U` | 10:00 | 10:00–11:00 or 10:00–11:30 | WF 86.8%, TTh 95.5% |
| `D` | `V` | 11:30 / 12:00 | 11:30–1:00 or 12:00–1:00 | WF 87.3%, TTh 93.1% |
| `E` | `W` | 1:00 | 1:00–2:00 or 1:00–2:30 | WF 88.5%, TTh 93.1% |
| `F` | `X` | 2:30 / 3:00 | 2:30–4:00 or 3:00–4:00 | WF 91.9%, TTh 92.5% |
| `G` | `Y` | 4:00 | 4:00–5:00 or 4:00–5:30 | WF 73.9%, TTh 90.3% |
| `H` | `Z` | 5:30 / 6:00 | 5:30–7:00 or 6:00–7:00 | WF 71.7%, TTh 83.2% |

"Pattern match" is the share of comparable lecture meetings that use the expected day pair and one of the common starts shown here.

## Every two-letter LEC code

High-count two-letter pairs are usually adjacent letters from the same day family (`AB`, `CD`, `ST`, `UV`). Codes such as `BD`, `EF`, `TV`, `WX`, `YZ` often mark three-hour single-day meetings that still sit near those letter blocks.

| Code | Family | Meaning in practice | LEC rows |
| --- | --- | --- | --- |
| `AB` | WF pair | Early WF-family double section (often WF 8–9 or M/W/F 8–10) | 504 |
| `EF` | WF pair / 3h | Afternoon WF-family, often single-day 1:00–4:00 | 435 |
| `ST` | TTh pair | Early TTh-family double (often TTh 8–9) | 428 |
| `WX` | TTh pair / 3h | Afternoon TTh-family, often T/Th/S 1:00–4:00 | 402 |
| `CD` | WF pair | Mid-morning WF-family double (often WF 11–12 or W/F 10–12) | 392 |
| `GH` | WF pair / 3h | Late WF-family, often M/W/F 4:00–7:00 | 298 |
| `UV` | TTh pair | Mid-morning TTh-family double (often TTh 11–12) | 284 |
| `YZ` | TTh pair / 3h | Late TTh-family, often T/Th 4:00–7:00 | 256 |
| `TV` | TTh span / 3h | Often Saturday or single-day 9:00–12:00 | 149 |
| `BD` | WF span / 3h | Often a single weekday 9:00–12:00 (3 h) under a B–D label | 136 |
| `AR` | special | Often graduate / HUME-style codes, many with empty schedules | 76 |
| `BC` | WF pair | Adjacent WF B–C pair | 68 |
| `WY` | TTh span / 3h | Often a long single-day afternoon block | 48 |
| `FG` | WF pair | Adjacent WF F–G | 42 |
| `TU` | TTh pair | Adjacent TTh T–U | 40 |
| `SU`, `XY` | TTh span / pair | S–U span (31), adjacent X–Y (31) | 62 |

Rarer cross-family and wide-span two-letter codes (`AC`, `AD`, `AS`, `CU`, `DE`, `DV`, `EG`, `EW`, `GY`, `HI`, `TX`, `UW`, `VW`, etc.) account for the remaining 34 distinct two-letter LEC codes in the archive.

## Numbers and L / R / C suffixes

- **Digits** (`AB1`, `ST3`, `B2`) mark parallel lecture sections in the same letter family (~5,600 one-letter+digit and ~1,800 two-letter+digit LEC rows).
- **L** marks a laboratory, written compact (`B3L`, `ST11L`) or dashed (`G-1L`, `UV-2L`). The parent lecture is the letter run before the number, and the lab clock is independent.
- **R** marks a recitation (`RCT`), written compact (`AB2R`) or dashed (`UV-1R`). All 203 RCT rows in Room TBA use an `R` suffix.
- **C** marks a computational lab (`CPT`), for example `AB-1C` and `UV-2C`.
- **Bare `nL`** (`1L`, `3L`) means a lab without a parent letter (CHEM, PHYS, ENSC).

## NSTP, HK, GI, residency, and ROTC

These courses show up often in student schedules but don't follow the undergrad lecture letter ladder the same way:

| Course | Title | Type | What the section code means | Letter useful? |
| --- | --- | --- | --- | --- |
| `NSTP 1 / NSTP 2` | National Service Training Program I / II | LEC | College + component + group number (`AS`, `EN`, `AG`, `HE`, `EM`, `FR`, `VM`, ...). Trailing `C` vs `L` marks CWTS vs LTS (`ASC3`, `ASL7`). `RO1x`/`RO2x` are ROTC platoons (often Sat 8:00–12:00). | No |
| `HK 12` | Human Kinetics Activities | LAB + LEC | Usually two-letter + digits (`BC2`, `UV5`, `WX3`). Real identity is the activity in the title (Badminton, Chess, etc.). | Soft preview only |
| `HK 11` | Wellness and Basic Injury Management | LEC | Same two-letter + digits pattern (`AB1`, `ST2`, `WX1`). Often 2-hour single-day or midyear TWThF blocks. | Soft preview only |
| `GI .` | Guidance Instructions | LEC | Letter+number groups (`F2`, `W1`, `ST1`, `CD3`) for 1-hour advising slots. Mostly single-day hour slots. | No |
| `RESIDENCY (UGRD) / (GRD)` | Residency | IND | Sections are `UGRD` and `GRAD` with no schedule or room. Enrollment placeholders (unrelated to `RES 201–205` Resilience Studies). | N/A |
| `MS 31–42` | Advance ROTC | LEC | Section often repeats the course code (`MS31`, `MS42`). Meets Saturday morning/afternoon blocks. | No |

### NSTP section prefixes

| Prefix pattern | Unit | Rows |
| --- | --- | --- |
| `AS / ASC / ASL` | Arts and Sciences (CAS) | 147 |
| `EN / ENC / ENL` | Engineering (CEAT) | 101 |
| `AG / AGC / AGL` | Agriculture / CAFS family | 87 |
| `HEC / HEL` | Human Ecology (CHE) | 56 |
| `EMC / EML` | Economics and Management (CEM) | 56 |
| `FRC / FRL / FLR` | Forestry (CFNR) | 54 |
| `AC / AL` | Arts & Sciences variants | 50 |
| `DCC / DCL` | Development Communication / related | 28 |
| `VMC / VML` | Veterinary Medicine (CVM) | 18 |
| `RO1x / RO2x` | ROTC component platoons | 36 |

## MS / PhD course numbers (200+, 300+, 400+)

| Number band | What it usually is in Room TBA | Approx. row mix | Section codes |
| --- | --- | --- | --- |
| `Below 200` | Undergraduate coursework | LEC ~16k, LAB ~12k | A–H / S–Z clock letters apply most often here. |
| `200–299` | Mixed: Undergraduate Thesis / Major Practice and MS coursework LEC | THE ~4.5k, LEC ~5.2k, PRA ~2.1k | Thesis/practicum sections use advisor initials + digits (`AAB1`, `MCR3`). Coursework LEC may still use letter labels. |
| `300–399` | Mostly Master's Thesis, some MS/PhD coursework | THE ~3.6k, LEC ~0.8k | Faculty-style codes (`FOR 300 AAB1`). Letter ladder doesn't apply. |
| `400+` | Doctoral dissertation | THE ~1.7k, DSR ~0.7k | Type `THE` or `DSR`. Empty schedules are normal. |

## Midyear is a different calendar

In midyear terms (e.g. CRS `1253`), about **69%** of scheduled lectures meet **MTWThFS** (six days a week) and about **86%** are **105-minute** blocks starting on `:45` or `:15` offsets—most commonly `8:45–10:30`, `10:30–12:15`, `1:00–2:45`, and `2:45–4:30`.

- Single letters `A–H` still dominate midyear lecture labels (`C`, `B`, `H`, `G`), but they meet `MTWThFS`, so "A–H = WF" is false for midyear.
- **Cross-ladder compounds** (`ABST`, `BCTU`, `CDUV`, `DEVW`, `FGXY`, `GHYZ`) stitch a WF pair with a TTh pair into one section name for a long daily midyear lecture.
- Midyear labs lean on `MWF`, `TThS`, or `TWThF` (~210 min blocks).

## When the letter is useful

| Mode | Days | Typical block | Letter useful? |
| --- | --- | --- | --- |
| Regular paired LEC | TTh / WF | 90 min | Yes (~88% in the letter test) |
| Regular single-day LEC | One weekday | Often 180 min | Weak |
| Midyear LEC | Usually MTWThFS | 105 min | No (compounds like `BCTU` are midyear-only) |
| Midyear LAB | MWF / TThS / TWThF | 105–450 min | Label only |
| HK 11 / HK 12 | Single day or dense midyear | 2–3.5 h | Soft (title has the activity) |
| NSTP / ROTC / GI / Residency | Varies / none | 3–4 h or empty | No |
| MS / PhD research (200+/300+/400+) | Usually none | Empty / TBA | No (advisor initials) |

Treat the letter as a useful preview for regular paired lectures. The current AMIS or [Room TBA](https://room-tba.uplb.tools) schedule remains the source for exact days, time, and room.
