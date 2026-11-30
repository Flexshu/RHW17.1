import { useState, useEffect } from 'react'
import Board from './components/Board/Board'
import ScoreBoard from './components/ScoreBoard/ScoreBoard'
import { HOLES_COUNT, GAME_TIME, MOLE_INTERVAL } from './data/config'
import styles from './App.module.css'

function App() {
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(GAME_TIME)
  const [isPlaying, setIsPlaying] = useState(false)
  const [activeHole, setActiveHole] = useState(null)

  // Кріт стрибає у випадкову ямку, поки йде гра
  useEffect(() => {
    if (!isPlaying) return
    const id = setInterval(() => {
      setActiveHole(Math.floor(Math.random() * HOLES_COUNT))
    }, MOLE_INTERVAL)
    return () => clearInterval(id)
  }, [isPlaying])

  // Зворотний відлік: щосекунди мінус 1
  useEffect(() => {
    if (!isPlaying) return
    if (timeLeft === 0) {
      setIsPlaying(false) // час вийшов — кінець гри
      setActiveHole(null)
      return
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000)
    return () => clearTimeout(id)
  }, [isPlaying, timeLeft])

  function handleStart() {
    setScore(0)
    setTimeLeft(GAME_TIME)
    setActiveHole(null)
    setIsPlaying(true)
  }

  function handleWhack(index) {
    if (!isPlaying || index !== activeHole) return // промах або гра не йде
    setScore((s) => s + 1)
    setActiveHole(null) // кріт ховається — двічі одного не зловиш
  }

  return (
    <div className={styles.app}>
      <h1 className={styles.title}>🐹 Злови крота</h1>
      <ScoreBoard score={score} timeLeft={timeLeft} isPlaying={isPlaying} onStart={handleStart} />
      <Board activeHole={activeHole} onWhack={handleWhack} />
      {!isPlaying && timeLeft === 0 && (
        <p className={styles.result}>
          ⏰ Час вийшов! Ти зловив кротів: <strong>{score}</strong>.
          <button className={styles.againButton} onClick={handleStart}>Ще раз</button>
        </p>
      )}
    </div>
  )
}

export default App
