import styles from './Hole.module.css'

function Hole({ isActive, onWhack }) {
  return (
    <button className={`${styles.hole} ${isActive ? styles.active : ''}`} onClick={onWhack} aria-label="Ямка">
      <span className={styles.mole}>🐹</span>
    </button>
  )
}

export default Hole
