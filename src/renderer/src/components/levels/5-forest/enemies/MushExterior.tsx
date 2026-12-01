import DropPool from '@renderer/components/pools/Drops'
import { useDefeatToughEnemy, useDefeatZinger } from '@renderer/hooks/enemies'
import { useForestMushroomRoof, usePlayForest, useForestDay, useForestNight, useForestMushroomTop } from '@renderer/hooks/forest'
import ForestCheck from '../check'

const MushExteriorEnemies: React.FC = () => {
  const inStage = usePlayForest()
  const canReachTopOfShroom = useForestMushroomTop()
  const roof = useForestMushroomRoof()
  const klump = useDefeatToughEnemy()
  const zinger = useDefeatZinger()
  const isDay = useForestDay()
  const isNight = useForestNight()
  return (
    <DropPool>
      <ForestCheck
        id={5323}
        checkType="Enemy"
        name="Enemy 0 in the Yellow Tunnel"
        region="Forest Area 3"
        canGetLogic={inStage.in && (isDay.in || (isNight.in && klump))}
        canGetBreak={inStage.out && (isDay.out || (isNight.out && klump))}
      />
      <ForestCheck
        id={5324}
        checkType="Enemy"
        name="Enemy at Low Warp 5"
        region="Forest Area 3"
        canGetLogic={inStage.in && (isDay.in || (isNight.in && klump))}
        canGetBreak={inStage.out && (isDay.out || (isNight.out && klump))}
      />
      <ForestCheck
        id={5325}
        checkType="Enemy"
        name="Enemy Between Bounce Tag and Cranky's"
        region="Forest Area 3"
        canGetLogic={inStage.in && (isDay.in || (isNight.in && klump))}
        canGetBreak={inStage.out && (isDay.out || (isNight.out && klump))}
      />
      <ForestCheck
        id={5326}
        checkType="Enemy"
        name="Enemy at Giant Shroom's Rocketbarrel"
        region="Forest Area 3"
        canGetLogic={inStage.in && (isDay.in || (isNight.in && klump))}
        canGetBreak={inStage.out && (isDay.out || (isNight.out && klump))}
      />
      <ForestCheck
        id={5327}
        checkType="Enemy"
        name="Enemy between Rocketbarrel and Yellow Tunnel"
        region="Forest Area 3"
        canGetLogic={inStage.in && zinger.in}
        canGetBreak={inStage.out && zinger.out}
      />
      <ForestCheck
        id={5328}
        checkType="Enemy"
        name="Enemy Near Cranky's"
        region="Forest Area 3"
        canGetLogic={inStage.in && zinger.in}
        canGetBreak={inStage.out && zinger.out}
      />
      <ForestCheck
        id={5329}
        checkType="Enemy"
        name="Enemy at Pink Tunnel Bouncy Tag Barrel"
        region="Forest Area 3"
        canGetLogic={inStage.in && zinger.in}
        canGetBreak={inStage.out && zinger.out}
      />
      <ForestCheck
        id={5330}
        checkType="Enemy"
        name="Enemy at Rear Tag"
        region="Forest Area 3"
        canGetLogic={inStage.in && zinger.in}
        canGetBreak={inStage.out && zinger.out}
      />
      <ForestCheck
        id={5331}
        checkType="Enemy"
        name="Enemy Near DK Pad"
        region="Forest Area 3"
        canGetLogic={canReachTopOfShroom.in && zinger.in}
        canGetBreak={canReachTopOfShroom.out && zinger.out}
      />
      <ForestCheck
        id={5332}
        checkType="Enemy"
        name="Enemy Near Face Puzzle Entrance"
        region="Forest Area 3"
        canGetLogic={canReachTopOfShroom.in && zinger.in}
        canGetBreak={canReachTopOfShroom.out && zinger.out}
      />
      <ForestCheck
        id={5333}
        checkType="Enemy"
        name="Enemy Near Battle Arena"
        region="Forest Area 3"
        canGetLogic={canReachTopOfShroom.in && zinger.in}
        canGetBreak={canReachTopOfShroom.out && zinger.out}
      />
      <ForestCheck
        id={5334}
        checkType="Enemy"
        name="Enemy Near High Warp 5"
        region="Forest Area 3"
        canGetLogic={canReachTopOfShroom.in && zinger.in}
        canGetBreak={canReachTopOfShroom.out && zinger.out}
      />
      <ForestCheck
        id={5335}
        checkType="Enemy"
        name="Enemy at Top Of Mushroom"
        region="Forest Area 3"
        canGetLogic={inStage.in && roof.in && ((isDay.in && klump) || isNight.in)}
        canGetBreak={inStage.out && roof.out && ((isDay.out && klump) || isNight.out)}
      />
    </DropPool>
  )
}

export default MushExteriorEnemies
