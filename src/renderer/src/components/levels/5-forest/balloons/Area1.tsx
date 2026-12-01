import BalloonPool from '@renderer/components/pools/Balloons'
import ForestCheck from '../check'
import { usePlayForest, useForestDay, useFrontMillPortal, useSlamForest } from '@renderer/hooks/forest'
import { useCoconut, useSlam } from '@renderer/hooks/kongs'

const Area1: React.FC = () => {
const isBreathing = usePlayForest()
const hasCoconuts = useCoconut()
const isDay = useForestDay()
const hasFrontMillDKPortal = useFrontMillPortal()
const canSlamBox = useSlam()          //have to do this stupid bullshit
const canSlamSwitch = useSlamForest() //to account for the possibility of you having Forest's slam level set to "No Slam" in Front Mill
  return (
    <BalloonPool>
      <ForestCheck
        id={56900}
        checkType="Balloon"
        name="DK's balloon behind Diddy's Attic"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && hasCoconuts}
        canGetBreak={isBreathing.out && hasCoconuts}
      />
      <ForestCheck
        id={56901}
        checkType="Balloon"
        name="DK's balloon in the Front Mill's lever room"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && (isDay.in || hasFrontMillDKPortal) && canSlamBox && canSlamSwitch && hasCoconuts}
        canGetBreak={isBreathing.out && (isDay.out || hasFrontMillDKPortal) && canSlamBox && canSlamSwitch && hasCoconuts}
      />
      <ForestCheck
        id={56902}
        checkType="Balloon"
        name="Diddy's balloon in front of Snide's"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && hasPeanuts}
        canGetBreak={isBreathing.out && hasPeanuts}
      />
      <ForestCheck
        id={56903}
        checkType="Balloon"
        name="Diddy's balloon in the Winch Room"
        region="Forest Area 1"
        canGetLogic={isBreathing.in && canReachWinchRoom.in && hasPeanuts}
        canGetBreak={isBreathing.out && canReachWinchRoom.out && hasPeanuts}
      />
      <ForestCheck
        id={56907}
        checkType="Balloon"
        name="Tiny's balloon behind Thornvine Barn"
        region="Forest Area 1"
        canGetLogic={canReachThornvine.in && hasFeathers}
        canGetBreak={canReachThornvine.out && hasFeathers}
      />
    </BalloonPool>
  )
}

export default Area1
