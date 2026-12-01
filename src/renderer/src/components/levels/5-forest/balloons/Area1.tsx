import BalloonPool from '@renderer/components/pools/Balloons'
import ForestCheck from '../check'
import {  } from '@renderer/hooks/forest'
import {  } from '@renderer/hooks/kongs'

const Area1: React.FC = () => {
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
        canGetLogic={isBreathing.in && (isDay.in || hasFrontMillDKPortal) && hasSlam && hasCoconuts}
        canGetBreak={isBreathing.out && (isDay.out || hasFrontMillDKPortal) && hasSlam && hasCoconuts}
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
