import DropPool from '@renderer/components/pools/Drops'
import { usePlayCastle, useSlamCastle } from '@renderer/hooks/castle'
import { useDefeatToughEnemy } from '@renderer/hooks/enemies'
import { useChunky } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const MuseumEnemies: React.FC = () => {
  const inStage = usePlayCastle()
  const canSlam = useSlamCastle()
  const chunky = useChunky()
  const kosha = useDefeatToughEnemy()
  return (
    <DropPool>
      <CastleCheck
        id={7361}
        checkType="Enemy"
        name="Enemy at Museum Start"
        region="Various Castle Rooms"
        canGetLogic={inStage.in && chunky && canSlam && kosha}
        canGetBreak={inStage.out && chunky && canSlam && kosha}
      />
      <CastleCheck
        id={7362}
        checkType="Enemy"
        name="Museum Enemy 0"
        region="Various Castle Rooms"
        canGetLogic={inStage.in && chunky && canSlam}
        canGetBreak={inStage.out && chunky && canSlam}
      />
      <CastleCheck
        id={7363}
        checkType="Enemy"
        name="Museum Enemy 1"
        region="Various Castle Rooms"
        canGetLogic={inStage.in && chunky && canSlam}
        canGetBreak={inStage.out && chunky && canSlam}
      />
      <CastleCheck
        id={7364}
        checkType="Enemy"
        name="Museum Enemy 2"
        region="Various Castle Rooms"
        canGetLogic={inStage.in && chunky && canSlam}
        canGetBreak={inStage.out && chunky && canSlam}
      />
      <CastleCheck
        id={7365}
        checkType="Enemy"
        name="Museum Enemy 3"
        region="Various Castle Rooms"
        canGetLogic={inStage.in && chunky && canSlam}
        canGetBreak={inStage.out && chunky && canSlam}
      />
    </DropPool>
  )
}

export default MuseumEnemies
