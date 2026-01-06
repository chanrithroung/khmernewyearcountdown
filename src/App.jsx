import { useEffect, useMemo, useState } from 'react'
import './App.css'

const buildTargetDate = (year) => new Date(`${year}-04-14T00:00:00+07:00`)

const getTimeLeft = () => {
  const now = new Date()
  const currentYear = now.getFullYear()
  const targetThisYear = buildTargetDate(currentYear)
  const liveWindowMs = 24 * 60 * 60 * 1000
  let targetDate = targetThisYear
  let isLive = false

  if (now.getTime() >= targetThisYear.getTime()) {
    const elapsed = now.getTime() - targetThisYear.getTime()
    if (elapsed < liveWindowMs) {
      isLive = true
    } else {
      targetDate = buildTargetDate(currentYear + 1)
    }
  }

  const diff = targetDate.getTime() - now.getTime()

  if (isLive || diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isLive: true,
      targetYear: targetThisYear.getFullYear(),
    }
  }

  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / (60 * 60 * 24))
  const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60))
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60)
  const seconds = totalSeconds % 60

  return { days, hours, minutes, seconds, isLive: false, targetYear: targetDate.getFullYear() }
}

const pad = (value) => String(value).padStart(2, '0')

function App() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const statusText = useMemo(() => {
    if (timeLeft.isLive) {
      return 'Happy Khmer New Year! 🎉'
    }
    return 'Counting down to the first sunrise of the new year.'
  }, [timeLeft.isLive])

  return (
    <div className="app">
      <main className="poster">
        <header className="poster__headline">
          <p className="poster__khmer">សួស្តីឆ្នាំថ្មី</p>
          <p className="poster__english">Happy Khmer New Year</p>
        </header>
        <div className="countdown__frame" aria-live="polite" role="timer">
          <div className="countdown__brand">
            <img src="/images/phumai.png" alt="Phumai logo" />
          </div>
          <div className="countdown">
            <div className="countdown__slot">
              <span className="countdown__value">{pad(timeLeft.days)}</span>
            </div>
            <span className="countdown__separator" aria-hidden="true" />
            <div className="countdown__slot">
              <span className="countdown__value">{pad(timeLeft.hours)}</span>
            </div>
            <span className="countdown__separator" aria-hidden="true" />
            <div className="countdown__slot">
              <span className="countdown__value">{pad(timeLeft.minutes)}</span>
            </div>
            <span className="countdown__separator" aria-hidden="true" />
            <div className="countdown__slot">
              <span className="countdown__value">{pad(timeLeft.seconds)}</span>
            </div>
          </div>
          <div className="countdown__labels" aria-hidden="true">
            <span className="countdown__label">ថ្ងៃ</span>
            <span className="countdown__label">ម៉ោង</span>
            <span className="countdown__label">នាទី</span>
            <span className="countdown__label">វិនាទី</span>
          </div>
        </div>
        <p className="status">{statusText}</p>
        <p className="poster__date">April 14, {timeLeft.targetYear}</p>
      </main>
      <section className="poster__gallery" aria-label="Khmer New Year gallery">
        <img src="/images/image1.jpg" alt="Khmer New Year celebration" />
      </section>
    </div>
  )
}

export default App
