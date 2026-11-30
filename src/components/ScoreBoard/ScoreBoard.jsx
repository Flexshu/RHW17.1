import styles from './ScoreBoard.module.css'

function ScoreBoard({ score, timeLeft, isPlaying, onStart }) {
  return (
    <div className={styles.scoreBoard}>
      <span className={styles.item}>Очки: {score}</span>
      <span className={styles.item}>Час: {timeLeft} с</span>
      {!isPlaying && (
        <button className={styles.startButton} onClick={onStart}>Почати</button>
      )}
    </div>
  )
}

export default ScoreBoard
