# Gift Hunt Game — CLAUDE.md

## Stack
- React 19 + Vite
- Plain CSS (no framework)
- No router — single-page app with conditional rendering

## Architecture

```
src/
  App.jsx                  — root: switches between PasswordPage and GameBoard
  App.css                  — global reset
  components/
    PasswordPage.jsx/css   — password gate (correct: "5757")
    GameBoard.jsx/css      — 10×10 grid, game logic
    VictoryScreen.jsx/css  — confetti overlay on win
```

## Game rules
- Grid: 10×10 = 100 cells
- 15 gifts hidden at random positions (regenerated each game)
- **Show Items** button: reveals gift positions for 2 s, then hides all
- Clicking a cell permanently reveals it (gift or empty)
- Winning condition: all 15 gifts found → VictoryScreen

## Commands
```
make install   # npm install
make dev       # vite dev server
make build     # production build → dist/
make preview   # serve built dist/
make clean     # remove node_modules and dist
```

## Key constants (GameBoard.jsx)
| Constant | Value | Purpose |
|---|---|---|
| `GRID_SIZE` | 10 | Grid dimension |
| `GIFT_COUNT` | 15 | Number of hidden gifts |
| `REVEAL_DURATION` | 2000 | Preview ms |

Password is hardcoded in `PasswordPage.jsx` (`CORRECT_PASSWORD = '5757'`).
