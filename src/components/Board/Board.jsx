import Hole from '../Hole/Hole'
import { HOLES_COUNT } from '../../data/config'
import styles from './Board.module.css'

function Board({ activeHole, onWhack }) {
  const holes = Array.from({ length: HOLES_COUNT }, (_, index) => index)

  return (
    <div className={styles.board}>
      {holes.map((index) => (
        <Hole key={index} isActive={index === activeHole} onWhack={() => onWhack(index)} />
      ))}
    </div>
  )
}

export default Board
