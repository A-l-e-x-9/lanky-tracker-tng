import BalloonPool from '@renderer/components/pools/Balloons'
import CavesCheck from '../check'
import {  } from '@renderer/hooks/caves'
import {  } from '@renderer/hooks/kongs'

const MainBalloons: React.FC = () => {
  return (
    <BalloonPool>
      <CavesCheck
        id={66900}
        checkType="Balloon"
        name="DK's balloon in the fridge (Chunky's Gone room)"
        region="Crystal Caves Main"
        canGetLogic={canBreakGoneWall.in && hasCoconuts}
        canGetBreak={canBreakGoneWall.out && hasCoconuts}
      />
      <CavesCheck
        id={66901}
        checkType="Balloon"
        name="DK's balloon in the big rock room"
        region="Crystal Caves Main"
        canGetLogic={canBreakKooshyWall.in && hasCoconuts}
        canGetBreak={canBreakKooshyWall.out && hasCoconuts}
      />
      <CavesCheck
        id={66903}
        checkType="Balloon"
        name="Diddy's balloon at Warp 4 near Cranky's"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in && hasPeanuts}
        canGetBreak={isBreathing.out && hasPeanuts}
      />
      <CavesCheck
        id={66908}
        checkType="Balloon"
        name="Lanky's balloon in the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={isBreathing.in && hasSlam && hasGrapes}
        canGetBreak={isBreathing.out && hasSlam && hasGrapes}
      />
      <CavesCheck
        id={66910}
        checkType="Balloon"
        name="Tiny's balloon in the Warp 4 room"
        region="Crystal Caves Main"
        canGetLogic={canReachW4Room.in && hasFeathers}
        canGetBreak={canReachW4Room.out && hasFeathers}
      />
      <CavesCheck
        id={66913}
        checkType="Balloon"
        name="Chunky's balloon by Snide's"
        region="Crystal Caves Main"
        canGetLogic={canBreakSnideWall.in && hasPineapples}
        canGetBreak={canBreakSnideWall.out && hasPineapples}
      />
      <CavesCheck
        id={66914}
        checkType="Balloon"
        name="Chunky's balloon in Tiny's Mini cave"
        region="Crystal Caves Main"
        canGetLogic={canReachTinyMiniRoom.in && hasPineapples}
        canGetBreak={canReachTinyMiniRoom.out && hasPineapples}
      />
    </BalloonPool>
  )
}

export default MainBalloons
