---
date: '2026-12-20'
order: 0
slug: 'wattwise'
title: 'WattWise — Bangladesh Electrical Calculator'
cover: './wattwise.webp'
github: 'https://github.com/wkazisan/wattwise'
external: 'https://wattwise.asf.sale'
summary: 'A free electrical calculation website and Android app built for Bangladesh — 22 calculators for load, cable sizing, MCB/MCCB selection, earthing, electricity bills and more, following local standards and locally available sizes.'
description: 'WattWise by Waiz Kuruni Ahmed Zisan, Diploma Electrical Engineer: 22 free electrical calculators for Bangladesh — load, cable, MCB, earthing and bill tools.'
tech:
  - TypeScript
  - Rust WebAssembly
  - PWA
  - Android App
  - Open Source (MIT)
---
## Overview

WattWise is a free electrical calculation website and Android app that I designed and built for Bangladesh. Electricians, diploma and BSc engineers, and homeowners often have to size a cable, pick an MCB, estimate a load or check an electricity bill — and generic online calculators rarely match Bangladeshi standards, tariff slabs, or the sizes actually sold in local markets. WattWise (beta v0.30) brings 22 calculators together in one fast, Bangla-friendly tool that works offline as a PWA and as an Android app.

## How It Works

- **22 calculators** covering load calculation, cable sizing with voltage drop, MCB/MCCB selection, earthing, electricity bill estimation, motor-related calculations, wiring references and study tools.
- **Bangladesh-first values** — calculations follow local references such as BNBC and the BERC tariff structure, and suggested sizes are limited to types and ratings actually available in Bangladesh; where an exact size is not sold locally, the next available size is suggested.
- **Fast calculation engine** — the heavy maths runs in a Rust WebAssembly core with a TypeScript interface, so results update instantly, even on low-end phones.
- **Offline-friendly** — installable as a PWA, with a separate offline Android app, so it keeps working on site without internet.
- **Open source** — the code is public under the MIT licence on GitHub, and the live site is at [wattwise.asf.sale](https://wattwise.asf.sale).

## My Role

I am the creator of WattWise — product idea, calculation logic, interface design, development and release. Building it combined my Diploma in Electrical Technology background with self-taught web development: every calculator had to be electrically correct first, and simple to use second.

## Technologies

- TypeScript front end with a Rust WebAssembly calculation engine
- Progressive Web App (PWA) with offline support
- Android app package
- Open source under the MIT licence

## Skills Demonstrated

- Electrical calculation and sizing practice for Bangladeshi installations
- Translating standards and tariff rules into reliable software logic
- Product design for electricians, Sub Assistant Engineers and diploma students
- Web and Android development, testing and release management
