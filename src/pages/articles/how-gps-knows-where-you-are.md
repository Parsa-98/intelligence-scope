---
layout: ../../layouts/Article.astro
title: "How your phone actually knows where you are"
description: "GPS is not a map, and it does not track you. It is a set of clocks in orbit shouting the time, and a small piece of arithmetic in your pocket."
topic: "Technology"
date: "2026-08-04"
---

Start by clearing away the most common misconception. GPS satellites do not detect your phone. They do not know it exists. Nothing is sent upward. The satellites broadcast, continuously and indiscriminately, and your phone listens. That asymmetry is why GPS works for an unlimited number of receivers at once.

What each satellite broadcasts is essentially one sentence, repeated forever: *this is who I am, this is exactly where I am, and this is exactly what time it is right now.*

## Distance from time

Radio waves travel at the speed of light, about 300,000 kilometres per second. If your phone knows the moment a signal left a satellite and the moment it arrived, the gap between those two times multiplied by the speed of light gives the distance to that satellite.

Knowing your distance from one satellite places you somewhere on the surface of an enormous sphere centred on it. Not helpful alone.

- **Two satellites**: you are somewhere on the circle where two spheres intersect.
- **Three satellites**: that circle is cut down to two points. One of them is usually absurd, out in space or deep underground, so it can be discarded.
- **Four satellites**: this is the one that matters, and the reason is not geometric.

## The fourth satellite is about the clock

Each satellite carries an atomic clock accurate to within billionths of a second. Your phone does not. A phone's clock is cheap, and it drifts.

This is a serious problem, because light travels roughly 30 centimetres in a nanosecond. A clock error of one millionth of a second becomes a position error of about 300 metres.

Buying an atomic clock for every phone is not an option. Instead, GPS treats your clock error as an unknown quantity and solves for it. There are four unknowns in total: latitude, longitude, altitude, and the exact amount by which your phone's clock is wrong. Four unknowns require four equations, which means four satellites.

The receiver finds the single clock correction that makes all four distance measurements agree with one consistent position. As a side effect, your phone ends up with the time to nanosecond accuracy, which is why GPS is quietly the backbone of timing for power grids, financial exchanges, and mobile networks.

## Relativity is not optional here

The satellites orbit at around 20,000 kilometres, moving at roughly 14,000 kilometres per hour. Two effects from Einstein's work pull their clocks in opposite directions.

- **Special relativity**: because they are moving fast relative to the ground, their clocks tick slower, losing about 7 microseconds per day.
- **General relativity**: because they sit higher in Earth's gravitational field, their clocks tick faster, gaining about 45 microseconds per day.

The net effect is a gain of roughly 38 microseconds a day. Left uncorrected, that would introduce position errors accumulating at about 10 kilometres per day. The satellite clocks are deliberately set to run slightly slow before launch to compensate.

## Why your phone locates you faster than pure GPS should allow

A cold GPS receiver with no help can take 30 seconds or more to find a fix, because it must download orbital data slowly from the satellites themselves. Your phone almost never waits that long, because it cheats in three ways at once.

1. **Assisted GPS**: it downloads the satellite orbit data over the mobile network in an instant instead of waiting for the slow broadcast.
2. **Wi-Fi positioning**: it compares the network names it can see against a vast database of known router locations. In dense cities this alone is often accurate to tens of metres, and it works indoors where GPS does not.
3. **Cell tower triangulation**: coarse, but immediate.

The blue dot you see is a blend of all of these, which is also why the accuracy circle around it grows and shrinks as you move between environments.

## Why it fails where it fails

Everything above assumes a clean straight line from satellite to receiver. In a city, signals bounce off buildings before reaching you. A reflected signal took a longer path, so it reports a longer distance, and your position smears. This is called multipath error, and it is why the blue dot wanders between skyscrapers.

Underground, under dense foliage, or indoors, the signal is simply too weak to decode, and your phone falls back to the other methods entirely.
