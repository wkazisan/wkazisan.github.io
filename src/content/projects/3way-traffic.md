---
date: '2026-07-08'
title: '3-Way Traffic Light Control System'
github: 'https://github.com/wkazisan'
external: 'https://www.linkedin.com/in/wkazisan'
summary: 'Sequential timer-based 3-way traffic light control using industry-standard PLC ladder logic — cascading timers, phase sequencing and real-time control wiring.'
description: '3-way traffic light control system with PLC ladder logic and cascading timers by Waiz Kuruni Ahmed Zisan, Diploma Electrical Engineer, Bangladesh.'
tech:
  - PLC Sequential Logic
  - Timer Instructions
  - Control Wiring
company: ''
showInProjects: true
---
## Overview

Traffic light control is a classic sequential-control problem: three approaches must receive green, yellow and red phases in a safe order, with no two conflicting directions green at the same time. This project implements a 3-way traffic light system using industry-standard PLC ladder logic.

## How It Works

- **Phase sequencing** — the PLC steps through each direction's green and yellow phases in a fixed, repeating cycle.
- **Cascading timers** — timer instructions chain together so each phase duration is precise and the next phase starts only when the previous one completes.
- **Conflict prevention** — interlocked outputs guarantee conflicting greens can never energise together, even during transitions.
- **Control wiring** — signal lamps are wired through PLC outputs with real-time indication of the active phase.

## Technologies

- PLC ladder logic and sequential programming
- Timer instructions and cascading timing chains
- Control wiring for signal outputs

## Skills Demonstrated

- Complex sequential logic execution
- Timer-based state sequencing
- Safety interlocking applied to traffic management and smart-city systems
