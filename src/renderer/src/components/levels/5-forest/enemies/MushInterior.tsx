import DropPool from '@renderer/components/pools/Drops'
import { useDefeatToughEnemy, useDefeatZinger } from '@renderer/hooks/enemies'
import { useForestMushroomRoof, useForestMushroomTop, useSlamForest } from '@renderer/hooks/forest'
import { useChunky, useLanky } from '@renderer/hooks/kongs'
import ForestCheck from '../check'

const MushInteriorEnemies: React.FC = () => {
  const inStage = useForestMushroomTop()
  const klump = useDefeatToughEnemy()
  const zinger = useDefeatZinger()
  const lanky = useLanky()
  const chunky = useChunky()
  const roof = useForestMushroomRoof()
  const canSlam = useSlamForest()
  return (
    <DropPool>
      <ForestCheck
        id={5336}
        checkType="Enemy"
        name="Enemy Near the Mushroom Night Door"
        region="Inside the Giant Mushroom"
        canGetLogic={inStage.in && klump}
        canGetBreak={inStage.out && klump}
      />
      <ForestCheck
        id={5337}
        checkType="Enemy"
        name="Enemy Near Kasplat 0"
        region="Inside the Giant Mushroom"
        canGetLogic={inStage.in && zinger.in}
        canGetBreak={inStage.out && zinger.out}
      />
      <ForestCheck
        id={5338}
        checkType="Enemy"
        name="Enemy Near Kasplat 1"
        region="Inside the Giant Mushroom"
        canGetLogic={inStage.in && zinger.in}
        canGetBreak={inStage.out && zinger.out}
      />
      <ForestCheck
        id={5339}
        checkType="Enemy"
        name="Enemy 0 in Lanky's Mushroom Bounce Room"
        region="Inside the Giant Mushroom"
        canGetLogic={roof.in && lanky && canSlam && zinger.in}
        canGetBreak={roof.out && lanky && canSlam && zinger.out}
      />
      <ForestCheck
        id={5340}
        checkType="Enemy"
        name="Enemy 1 in Lanky's Mushroom Bounce Room"
        region="Inside the Giant Mushroom"
        canGetLogic={roof.in && lanky && canSlam && zinger.in}
        canGetBreak={roof.out && lanky && canSlam && zinger.out}
      />
      <ForestCheck
        id={5341}
        checkType="Enemy"
        name="Enemy in Chunky's Face Puzzle Room"
        region="Inside the Giant Mushroom"
        canGetLogic={inStage.in && chunky && canSlam && zinger.in}
        canGetBreak={inStage.out && chunky && canSlam && zinger.out}
      />
    </DropPool>
  )
}

export default MushInteriorEnemies
