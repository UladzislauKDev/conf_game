# Gift Hunt Game — Project Overview

## What is this?

A single-page React mini-game inspired by Battleship mechanics.  
Players search a 10×10 grid to uncover all 15 hidden gifts.

## User flow

```
[Enter password: 5757]
        ↓
[Game board loads]
        ↓
 Optional: click "Show Items" → all gifts glow for 2 s, then hide
        ↓
 Click cells one by one to reveal them
        ↓
 All 15 gifts found → Victory screen with confetti animation
        ↓
 "Play again" → new random board
```

## Features

| Feature | Details |
|---|---|
| Password gate | Static password `5757`; wrong entry shakes the card |
| Gift preview | "Show Items" button reveals gift positions for exactly 2 seconds |
| Reveal mechanic | Each cell click permanently flips the cell (gift or empty) |
| Win detection | Triggers automatically when the 15th gift is found |
| Victory animation | Full-screen confetti canvas + animated trophy card |
| Restart | Board is regenerated with new random gift positions |

## Tech choices

- **Vite + React 19** — fast dev server, no config overhead
- **Plain CSS** — no dependencies, scoped per component file
- **Canvas confetti** — hand-rolled, no library needed for 80 particles
- **No state library** — `useState` + `useCallback` is sufficient for this scope
