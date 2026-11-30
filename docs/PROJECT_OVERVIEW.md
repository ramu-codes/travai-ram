# Project Overview

## Purpose

TravAI helps people narrow down Indian destinations and turn preferences into a readable trip outline. It reduces the need to jump between disconnected search results while keeping the difference between stored facts and AI estimates visible.

## Capabilities

Guests can open the home, explore, destination detail, planner, results and about pages. Registered users additionally save/delete trips, save favourites and edit a profile. Authentication is never required for core discovery or planning.

## Stack and rationale

| Technology | Why it is used |
|---|---|
| React/JSX | Reusable interactive UI without TypeScript compilation |
| React Router | Client routes, protected-route redirects and lazy page loading |
| Vite/Tailwind CSS | Fast development/build pipeline and design utility foundation |
| Express | Small, explicit REST API and middleware pipeline |
| MongoDB/Mongoose | Flexible destination/itinerary documents with schema validation |
| JWT/bcrypt | Stateless API sessions and one-way password hashing |
| Gemini | Converts validated preferences into structured itinerary JSON |

## Limitations and future work

The bundled catalogue is small, destination records require editorial review, AI output is not booking data, and the rate limiter is single-instance. Future work may add verified data imports, integration/browser tests, email-based account recovery and a distributed limiter compatible with the chosen hosting platform.
