import DropPool from '@renderer/components/pools/Drops'
import { useAztec5DoorTemple } from '@renderer/hooks/aztec'
import { useDefeatToughEnemy } from '@renderer/hooks/enemies'
import { useGrape } from '@renderer/hooks/kongs'
import AztecCheck from '../check'

const Lanky5Enemies: React.FC = () => {
  const door = useAztec5DoorTemple()
  const grape = useGrape()
  const klump = useDefeatToughEnemy()
  return (
    <DropPool>
      <AztecCheck
        id={2338}
        checkType="Enemy"
        name="Lanky 5DT Enemy at the Joining Paths"
        region="5 Door Temple"
        canGetLogic={door.in && grape && klump}
        canGetBreak={door.out && grape && klump}
      />
      <AztecCheck
        id={2339}
        checkType="Enemy"
        name="Lanky 5DT End Trap Enemy"
        region="5 Door Temple"
        canGetLogic={door.in && grape && klump}
        canGetBreak={door.out && grape && klump}
      />
      <AztecCheck
        id={2340}
        checkType="Enemy"
        name="Lanky 5DT Reward Enemy"
        region="5 Door Temple"
        canGetLogic={door.in && grape && klump}
        canGetBreak={door.out && grape && klump}
      />
    </DropPool>
  )
}

export default Lanky5Enemies
