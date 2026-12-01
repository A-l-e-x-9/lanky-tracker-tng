import DropPool from '@renderer/components/pools/Drops'
import {
  useDefeatToughEnemy,
  useDefeatZinger
} from '@renderer/hooks/enemies'
import { useForestDay, useForestNight, usePlayForest, useSlamForest, useThornvineTopPortal } from '@renderer/hooks/forest'
import { useDiddy, useDk, usePunch, useStrong, useMini, useClimbing } from '@renderer/hooks/kongs'
import ForestCheck from '../check'

const MillsEnemies: React.FC = () => {
  const inStage = usePlayForest()
  const canSlam = useSlamForest()
  const klump = useDefeatToughEnemy()
  const zinger = useDefeatZinger()
  const diddy = useDiddy()
  const dk = useDk()
  const strong = useStrong()
  const night = useForestNight()
  const day = useForestDay()
  const punch = usePunch()
  const hasMiniMonkey = useMini()
  const hasClimbing = useClimbing()
  const DKPortal = useThornvineTopPortal()
  return (
    <DropPool>
      <ForestCheck
        id={5304}
        checkType="Enemy"
        name="Enemy Near Snide's"
        region="Forest Area 1"
        canGetLogic={inStage.in && (day.in || (night.in && klump))}
        canGetBreak={inStage.out && (day.out || (night.out && klump))}
      />
      <ForestCheck
        id={5305}
        checkType="Enemy"
        name="Enemy Near the Infamous Dirt Patch"
        region="Forest Area 1"
        canGetLogic={inStage.in && zinger.in}
        canGetBreak={inStage.out && zinger.out}
      />
      <ForestCheck
        id={5306}
        checkType="Enemy"
        name="Enemy Near the Dark Attic"
        region="Forest Area 1"
        canGetLogic={inStage.in && ((day.in && klump) || night.in)}
        canGetBreak={inStage.out && ((day.in && klump) || night.in)}
      />
      <ForestCheck
        id={5307}
        checkType="Enemy"
        name="Enemy Near the Well Exit"
        region="Forest Area 1"
        canGetLogic={inStage.in && zinger.in}
        canGetBreak={inStage.out && zinger.out}
      />
      <ForestCheck
        id={5308}
        checkType="Enemy"
        name="Enemy Near the Blue Tunnel"
        region="Forest Area 1"
        canGetLogic={inStage.in && ((day.in && klump) || night.in)}
        canGetBreak={inStage.out && ((day.in && klump) || night.in)}
      />
      <ForestCheck
        id={5309}
        checkType="Enemy"
        name="Enemy in the Front Mill"
        region="Forest Area 1"
        canGetLogic={day.in && zinger.in}
        canGetBreak={day.out && zinger.out}
      />
      <ForestCheck
        id={5310}
        checkType="Enemy"
        name="Enemy in the Back Mill"
        region="Forest Area 1"
        canGetLogic={day.in && (punch || hasMiniMonkey) && zinger.in}
        canGetBreak={day.out && (punch || hasMiniMonkey) && zinger.out}
      />
      <ForestCheck
        id={5311}
        checkType="Enemy"
        name="Enemy in the Winch Room"
        region="Forest Area 1"
        canGetLogic={inStage.in && diddy && hasClimbing && canSlam && zinger.in}
        canGetBreak={inStage.out && diddy && hasClimbing && canSlam && zinger.out}
      />
      <ForestCheck
        id={5312}
        checkType="Enemy"
        name="Enemy at Thornvine Barn Area Entrance"
        region="Forest Area 1"
        canGetLogic={inStage.in && ((day.in && klump) || night.in)}
        canGetBreak={inStage.out && ((day.in && klump) || night.in)}
      />
      <ForestCheck
        id={5313}
        checkType="Enemy"
        name="Thornvine Outside Enemy 0"
        region="Forest Area 1"
        canGetLogic={inStage.in && ((day.in && klump) || night.in)}
        canGetBreak={inStage.out && ((day.in && klump) || night.in)}
      />
      <ForestCheck
        id={5314}
        checkType="Enemy"
        name="Thornvine Outside Enemy 1"
        region="Forest Area 1"
        canGetLogic={inStage.in && ((day.in && klump) || night.in)}
        canGetBreak={inStage.out && ((day.in && klump) || night.in)}
      />
      <ForestCheck
        id={5315}
        checkType="Enemy"
        name="Thornvine Outside Enemy 2"
        region="Forest Area 1"
        canGetLogic={inStage.in && zinger.in}
        canGetBreak={inStage.out && zinger.out}
      />
      <ForestCheck
        id={5316}
        checkType="Enemy"
        name="Enemy Inside Thornvine Barn"
        region="Forest Area 1"
        canGetLogic={((night.in && strong && canSlam) || DKPortal) && klump}
        canGetBreak={((night.out && dk && canSlam) || DKPortal) && klump}
      />
    </DropPool>
  )
}

export default MillsEnemies
