import BalloonPool from '@renderer/components/pools/Balloons'
import { useGeneralThing, useSlamCastle, useLankyDungeonGb } from '@renderer/hooks/castle'
import { useDiddy, usePeanut, useLanky, useGrape, usePineapple, usePunch } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const DungeonBalloons: React.FC = () => {
const isBreathing = useGeneralThing()
const hasSlam = useSlamCastle()
const hasDiddy = useDiddy()
const hasPeanuts = usePeanut()
const hasLanky = useLanky()
const hasGrapes = useGrape()
const hasPineapples = usePineapple()
const falconPunch = usePunch()
const canReachLankyDungeonGB = useLankyDungeonGb()
  return (
    <BalloonPool>
      <CastleCheck
        id={76904}
        checkType="Balloon"
        name="Diddy's balloon at his throne"
        region="Castle Dungeon"
        canGetLogic={isBreathing.in && hasDiddy && hasSlam && hasPeanuts}
        canGetBreak={isBreathing.out && hasDiddy && hasSlam && hasPeanuts}
      />
      <CastleCheck
        id={76908}
        checkType="Balloon"
        name="Lanky's balloon at the front of his acid room"
        region="Castle Dungeon"
        canGetLogic={isBreathing.in && hasLanky && hasSlam && hasGrapes}
        canGetBreak={isBreathing.out && hasLanky && hasSlam && hasGrapes}
      />
      <CastleCheck
        id={76909}
        checkType="Balloon"
        name="Lanky's balloon at the back of his acid room"
        region="Castle Dungeon"
        canGetLogic={canReachLankyDungeonGB.in && hasGrapes}
        canGetBreak={canReachLankyDungeonGB.out && hasGrapes}
      />
      <CastleCheck
        id={76913}
        checkType="Balloon"
        name="Chunky's balloon in a gate to the left of Diddy's chair"
        region="Castle Dungeon"
        canGetLogic={isBreathing.in && falconPunch && hasPineapples}
        canGetBreak={isBreathing.out && falconPunch && hasPineapples}
      />
      <CastleCheck
        id={76914}
        checkType="Balloon"
        name="Chunky's balloon in a gate to the right of Diddy's chair"
        region="Castle Dungeon"
        canGetLogic={isBreathing.in && falconPunch && hasPineapples}
        canGetBreak={isBreathing.out && falconPunch && hasPineapples}
      />
    </BalloonPool>
  )
}

export default DungeonBalloons
