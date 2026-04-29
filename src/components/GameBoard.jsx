import { useState, Fragment } from 'react'
import VictoryScreen from './VictoryScreen'
import './GameBoard.css'

const ALL_ROW_LABELS = ['А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ж', 'З', 'И', 'К']
const REVEAL_DURATION = 2000

function generateBoard(size, giftCount) {
  const total = size * size
  const cells = Array(total).fill(null).map(() => ({
    isGift: false,
    isRevealed: false,
    foundByTeam: null,
  }))
  const positions = new Set()
  while (positions.size < giftCount) {
    positions.add(Math.floor(Math.random() * total))
  }
  positions.forEach((i) => { cells[i] = { ...cells[i], isGift: true } })
  return cells
}

export default function GameBoard() {
  const [gridSize, setGridSize] = useState(10)
  const [giftCount, setGiftCount] = useState(15)
  const [cells, setCells] = useState(() => generateBoard(10, 15))
  const [flashing, setFlashing] = useState(false)
  const [won, setWon] = useState(false)
  const [winner, setWinner] = useState(null)
  const [currentTeam, setCurrentTeam] = useState(1)
  const [showGiftConfig, setShowGiftConfig] = useState(false)

  const rowLabels = ALL_ROW_LABELS.slice(0, gridSize)
  const foundCount = cells.filter((c) => c.isGift && c.isRevealed).length

  const showAll = () => {
    if (flashing) return
    setFlashing(true)
    setTimeout(() => setFlashing(false), REVEAL_DURATION)
  }

  const reveal = (index) => {
    if (cells[index].isRevealed || won) return
    const isGift = cells[index].isGift
    const newCells = cells.map((cell, i) =>
      i === index
        ? { ...cell, isRevealed: true, foundByTeam: isGift ? currentTeam : null }
        : cell
    )
    setCells(newCells)

    if (isGift) {
      const totalFound = newCells.filter((c) => c.isGift && c.isRevealed).length
      if (totalFound === giftCount) {
        setTimeout(() => { setWinner(currentTeam); setWon(true) }, 400)
      }
      // gift found — same team goes again
    } else {
      // miss — switch team
      setCurrentTeam((t) => (t === 1 ? 2 : 1))
    }
  }

  const restart = (size = gridSize, gifts = giftCount) => {
    setCells(generateBoard(size, gifts))
    setFlashing(false)
    setWon(false)
    setWinner(null)
    setCurrentTeam(1)
  }

  const toggleSize = () => {
    const newSize = gridSize === 10 ? 8 : 10
    const maxGifts = newSize * newSize - 10
    const newGifts = Math.min(giftCount, maxGifts)
    setGridSize(newSize)
    setGiftCount(newGifts)
    restart(newSize, newGifts)
  }

  const adjustGiftCount = (delta) => {
    const max = gridSize * gridSize - 10
    const next = Math.max(1, Math.min(max, giftCount + delta))
    setGiftCount(next)
    restart(gridSize, next)
  }

  return (
    <div className="game-page">
      {won && (
        <VictoryScreen winner={winner} onRestart={() => restart()} />
      )}

      {/* ── Top bar ── */}
      <div className="top-bar">
        <div className="top-bar__title">
          <h1>Схватываем на лету</h1>
          <div className="stats">
            Найдено: <strong>{foundCount}</strong> / {giftCount}
          </div>
        </div>

        <div className="top-bar__controls">
          <button className="show-btn" onClick={showAll} disabled={flashing}>
            {flashing ? '⏳ Смотри скорее...' : '👀 Показать предметы'}
          </button>
          <div className="top-bar__controls-row">
            <button className="reset-btn" onClick={() => restart()}>🔄 Сброс</button>
            <button className="size-btn" onClick={toggleSize}>
              {gridSize === 10 ? '8×8' : '10×10'}
            </button>
            <div className="gift-config-wrap">
              <button
                className={`gift-btn ${showGiftConfig ? 'open' : ''}`}
                onClick={() => setShowGiftConfig((v) => !v)}
              >
                {giftCount}
              </button>
              {showGiftConfig && (
                <div className="gift-popover">
                  <button className="gift-adj" onClick={() => adjustGiftCount(-1)}>−</button>
                  <span className="gift-count-val">{giftCount}</span>
                  <button className="gift-adj" onClick={() => adjustGiftCount(1)}>+</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Team indicator ── */}
      <div className="team-bar">
        <div className={`team team-1 ${currentTeam === 1 ? 'active' : ''}`}>
          {currentTeam === 1 && <span className="team-dot" />}
          Команда 1
        </div>
        <div className="team-vs">VS</div>
        <div className={`team team-2 ${currentTeam === 2 ? 'active' : ''}`}>
          Команда 2
          {currentTeam === 2 && <span className="team-dot" />}
        </div>
      </div>

      {/* ── Grid ── */}
      <div
        className="grid-wrapper"
        style={{
          gridTemplateColumns: `28px repeat(${gridSize}, 1fr)`,
          gridTemplateRows: `24px repeat(${gridSize}, 1fr)`,
        }}
      >
        <div className="coord-corner" />
        {Array.from({ length: gridSize }, (_, col) => (
          <div key={`col-${col}`} className="coord-label">{col + 1}</div>
        ))}
        {Array.from({ length: gridSize }, (_, row) => (
          <Fragment key={row}>
            <div className="coord-label">{rowLabels[row]}</div>
            {Array.from({ length: gridSize }, (_, col) => {
              const i = row * gridSize + col
              const cell = cells[i]
              const isFlashingGift = flashing && cell.isGift

              let stateClass = 'hidden'
              if (cell.isRevealed) {
                stateClass = cell.isGift
                  ? `gift revealed t${cell.foundByTeam}`
                  : 'empty revealed'
              }

              const content =
                isFlashingGift || (cell.isRevealed && cell.isGift)
                  ? '✓'
                  : cell.isRevealed && !cell.isGift
                  ? '×'
                  : ''

              return (
                <button
                  key={i}
                  data-coord={`${rowLabels[row]}${col + 1}`}
                  className={`cell ${stateClass}${isFlashingGift ? ' flashing' : ''}`}
                  onClick={() => reveal(i)}
                  disabled={cell.isRevealed || won}
                >
                  {content}
                </button>
              )
            })}
          </Fragment>
        ))}
      </div>
    </div>
  )
}
