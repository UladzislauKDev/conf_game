import { useState } from 'react'
import PasswordPage from './components/PasswordPage'
import GameBoard from './components/GameBoard'
import './App.css'

export default function App() {
  const [unlocked, setUnlocked] = useState(false)

  return unlocked ? <GameBoard /> : <PasswordPage onUnlock={() => setUnlocked(true)} />
}
