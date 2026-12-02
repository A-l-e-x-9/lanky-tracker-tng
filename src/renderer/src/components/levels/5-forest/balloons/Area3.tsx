import BalloonPool from '@renderer/components/pools/Balloons'
import ForestCheck from '../check'
import { usePlayForest, useMushExteriorKasplat, useNightKasplat, useForestMushroomTop, useChunkyFaceGb } from '@renderer/hooks/forest'
import { useFeather, usePineapple, useGrape } from '@renderer/hooks/kongs'

export const Area3: React.FC = () => {
const isBreathing = usePlayForest()
const canReachMiddleOfShroom = useMushExteriorKasplat()
const canReachChunkyKasplat = useNightKasplat()
const canReachTopOfShroom = useForestMushroomTop()
const canReachFacePuzzle = useChunkyFaceGb()
const hasFeathers = useFeather()
const hasPineapples = usePineapple()
const hasGrapes = useGrape()
  return (
    <BalloonPool>
      <ForestCheck
        id={56906}
        checkType="Balloon"
        name="Tiny's balloon at her Kasplat"
        region="Forest Area 3"
        canGetLogic={canReachMiddleOfShroom.in && hasFeathers}
        canGetBreak={canReachMiddleOfShroom.out && hasFeathers}
      />
      <ForestCheck
        id={56908}
        checkType="Balloon"
        name="Chunky's balloon at his Kasplat"
        region="Forest Area 3"
        canGetLogic={canReachChunkyKasplat.in && hasPineapples}
        canGetBreak={canReachChunkyKasplat.out && hasPineapples}
      />
      <ForestCheck
        id={56904}
        checkType="Balloon"
        name="Lanky's balloon at the Mushroom's bottom"
        region="Inside the Giant Mushroom"
        canGetLogic={isBreathing.in && hasGrapes}
        canGetBreak={isBreathing.out && hasGrapes}
      />
      <ForestCheck
        id={56905}
        checkType="Balloon"
        name="Lanky's balloon at the Mushroom's top"
        region="Inside the Giant Mushroom"
        canGetLogic={canReachTopOfShroom.in && hasGrapes}
        canGetBreak={canReachTopOfShroom.out && hasGrapes}
      />
      <ForestCheck
        id={56909}
        checkType="Balloon"
        name="Chunky's balloon at his Face Puzzle"
        region="Inside the Giant Mushroom"
        canGetLogic={canReachFacePuzzle.in}
        canGetBreak={canReachFacePuzzle.out}
      />
    </BalloonPool>
  )
}

export default Area3
