import { useState, useCallback, Fragment } from 'react'
import VictoryScreen from './VictoryScreen'
import './GameBoard.css'

const GRID_SIZE = 10
const GIFT_COUNT = 15
const REVEAL_DURATION = 2000
const ROW_LABELS = ['А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ж', 'З', 'И', 'К']

function generateBoard() {
  const cells = Array(GRID_SIZE * GRID_SIZE).fill(null).map(() => ({
    isGift: false,
    isRevealed: false,
  }))

  const positions = new Set()
  while (positions.size < GIFT_COUNT) {
    positions.add(Math.floor(Math.random() * GRID_SIZE * GRID_SIZE))
  }
  positions.forEach((i) => { cells[i] = { ...cells[i], isGift: true } })

  return cells
}

export default function GameBoard() {
  const [cells, setCells] = useState(generateBoard)
  const [flashing, setFlashing] = useState(false)
  const [won, setWon] = useState(false)

  const showAll = () => {
    if (flashing) return
    setFlashing(true)
    setTimeout(() => setFlashing(false), REVEAL_DURATION)
  }

  const reveal = useCallback((index) => {
    setCells((prev) => {
      if (prev[index].isRevealed) return prev
      const next = prev.map((cell, i) =>
        i === index ? { ...cell, isRevealed: true } : cell
      )
      const foundAll = next.filter((c) => c.isGift && c.isRevealed).length === GIFT_COUNT
      if (foundAll) setTimeout(() => setWon(true), 400)
      return next
    })
  }, [])

  const restart = () => {
    setCells(generateBoard())
    setFlashing(false)
    setWon(false)
  }

  const foundCount = cells.filter((c) => c.isGift && c.isRevealed).length

  return (
    <div className="game-page">
      {won && <VictoryScreen onRestart={restart} />}

      <header className="game-header">
        <h1>🎁 Найди подарки</h1>
        <div className="stats">
          <span>Найдено: <strong>{foundCount}</strong> / {GIFT_COUNT}</span>
        </div>
      </header>

      <div className="controls">
        <button className="show-btn" onClick={showAll} disabled={flashing}>
          {flashing ? '⏳ Смотри скорее...' : '👀 Показать предметы'}
        </button>
        <button className="reset-btn" onClick={restart}>
          🔄 Сброс
        </button>
      </div>

      <div className="grid-wrapper">
        {/* corner */}
        <div className="coord-corner" />

        {/* column numbers */}
        {Array.from({ length: GRID_SIZE }, (_, col) => (
          <div key={`col-${col}`} className="coord-label coord-col">
            {col + 1}
          </div>
        ))}

        {/* rows: letter label + cells */}
        {Array.from({ length: GRID_SIZE }, (_, row) => (
          <Fragment key={row}>
            <div className="coord-label coord-row">{ROW_LABELS[row]}</div>
            {Array.from({ length: GRID_SIZE }, (_, col) => {
              const i = row * GRID_SIZE + col
              const cell = cells[i]
              const showGift = cell.isRevealed || (flashing && cell.isGift)
              return (
                <button
                  key={i}
                  className={[
                    'cell',
                    showGift ? (cell.isGift ? 'gift' : 'empty') : 'hidden',
                    cell.isRevealed ? 'revealed' : '',
                    flashing && cell.isGift ? 'flashing' : '',
                  ].join(' ')}
                  onClick={() => !cell.isRevealed && reveal(i)}
                  disabled={cell.isRevealed}
                >
                  {showGift && cell.isGift ? '🎁' : ''}
                </button>
              )
            })}
          </Fragment>
        ))}
      </div>
    </div>
  )
}
