import BalloonPool from '@renderer/components/pools/Balloons'
import JapesCheck from '../check'
import { useJapesKongGates, useJapesRambi } from '@renderer/hooks/japes'
import { useCoconut, useGrape, useFeather, usePineapple } from '@renderer/hooks/kongs'

const StormyBalloons: React.FC = () => {
const canReachStormyZone = useJapesKongGates()
const hasRambi = useJapesRambi()
const hasCoconuts = useCoconut()
const hasGrapes = useGrape()
const hasFeathers = useFeather()
const hasPineapples = usePineapple()
  return (
    <BalloonPool>
      <JapesCheck
        id={16904}
        checkType="Balloon"
        name="DK balloon in front of Cranky"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasCoconuts}
        canGetBreak={canReachStormyZone.out && hasCoconuts}
      />
      <JapesCheck
        id={16905}
        checkType="Balloon"
        name="Lanky balloon over his Kasplat"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasGrapes}
        canGetBreak={canReachStormyZone.out && hasGrapes}
      />
      <JapesCheck
        id={16906}
        checkType="Balloon"
        name="Lanky balloon by the hut blocking the switch to his timed cage GB"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasGrapes}
        canGetBreak={canReachStormyZone.out && hasGrapes}
      />
      <JapesCheck
        id={16907}
        checkType="Balloon"
        name="Tiny balloon by the hut blocking the switch to her timed cage GB"
        region="Stormy Area"
        canGetLogic={canReachStormyZone.in && hasFeathers}
        canGetBreak={canReachStormyZone.out && hasFeathers}
      />
      <JapesCheck
        id={16908}
        checkType="Balloon"
        name="Tiny balloon by the Banana Fairy"
        region="Stormy Area"
        canGetLogic={hasRambi.in && hasFeathers}
        canGetBreak={hasRambi.out && hasFeathers}
      />
      <JapesCheck
        id={16909}
        checkType="Balloon"
        name="Chunky balloon 0 in the Rambi cave"
        region="Stormy Area"
        canGetLogic={hasRambi.in && hasPineapples}
        canGetBreak={hasRambi.out && hasPineapples}
      />
      <JapesCheck
        id={16910}
        checkType="Balloon"
        name="Chunky balloon 1 in the Rambi cave"
        region="Stormy Area"
        canGetLogic={hasRambi.in}
        canGetBreak={hasRambi.out}
      />
      <JapesCheck
        id={16911}
        checkType="Balloon"
        name="Chunky Balloon 2 in the Rambi cave"
        region="Stormy Area"
        canGetLogic={hasRambi.in && hasPineapples}
        canGetBreak={hasRambi.out && hasPineapples}
      />
    </BalloonPool>
  )
}

export default StormyBalloons
