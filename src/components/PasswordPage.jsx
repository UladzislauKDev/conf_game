import { useState } from 'react'
import './PasswordPage.css'

const CORRECT_PASSWORD = '5757'

export default function PasswordPage({ onUnlock }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)
  const [shake, setShake] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (value === CORRECT_PASSWORD) {
      onUnlock()
    } else {
      setError(true)
      setShake(true)
      setValue('')
      setTimeout(() => setShake(false), 500)
    }
  }

  return (
    <div className="password-page">
      <div className={`password-card ${shake ? 'shake' : ''}`}>
        <div className="lock-icon">🔒</div>
        <h1>Введи пароль</h1>
        <form onSubmit={submit}>
          <input
            type="password"
            value={value}
            onChange={(e) => { setValue(e.target.value); setError(false) }}
            placeholder="••••"
            maxLength={10}
            autoFocus
            className={error ? 'error' : ''}
          />
          {error && <p className="error-msg">Неверный пароль</p>}
          <button type="submit">Войти</button>
        </form>
      </div>
    </div>
  )
}
