import BalloonPool from '@renderer/components/pools/Balloons'
import CavesCheck from '../check'
import { usePlayCaves } from '@renderer/hooks/caves'
import { usePeanut, useGrape, useFeather, useSax } from '@renderer/hooks/kongs'

const CabinBalloons: React.FC = () => {
const isBreathing = usePlayCaves()
const hasPeanuts = usePeanut()
const hasGrapes = useGrape()
const hasFeathers = useFeather()
const hasSax = useSax()
  return (
    <BalloonPool>
      <CavesCheck
        id={66904}
        checkType="Balloon"
        name="Diddy's balloon at the top of the 5DC"
        region="Caves Cabins"
        canGetLogic={isBreathing.in && hasPeanuts}
        canGetBreak={isBreathing.out && hasPeanuts}
      />
      <CavesCheck
        id={66906}
        checkType="Balloon"
        name="Lanky's balloon at the back waterfall"
        region="Caves Cabins"
        canGetLogic={isBreathing.in && hasGrapes}
        canGetBreak={isBreathing.out && hasGrapes}
      />
      <CavesCheck
        id={66909}
        checkType="Balloon"
        name="Tiny's balloon surrounding her Kasplat"
        region="Caves Cabins"
        canGetLogic={isBreathing.in && hasFeathers}
        canGetBreak={isBreathing.out && hasFeathers}
      />
      <CavesCheck
        id={66912}
        checkType="Balloon"
        name="Tiny's balloon in her 5DC room"
        region="Caves Cabins"
        canGetLogic={isBreathing.in && hasSax && hasFeathers}
        canGetBreak={isBreathing.out && hasSax && hasFeathers}
      />
    </BalloonPool>
  )
}

export default CabinBalloons
