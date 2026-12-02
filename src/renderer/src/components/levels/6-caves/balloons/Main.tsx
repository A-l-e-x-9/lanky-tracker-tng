import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import BalloonPool from '@renderer/components/pools/Balloons'
import CavesCheck from '../check'
import { useGeneralThing, useCavesMiniFunky, useTinyCaveGb, useIceWalls } from '@renderer/hooks/caves'
import { useCoconut, usePeanut, useGrape, useFeather, usePineapple, usePunch, useCharge } from '@renderer/hooks/kongs'

const MainBalloons: React.FC = () => {
const isBreathing = useGeneralThing()
const canReachTinyMiniRoom = useTinyCaveGb()
const canReachW4Room = useCavesMiniFunky()
const hasCoconuts = useCoconut()
const hasPeanuts = usePeanut()
const hasGrapes = useGrape()
const hasFeathers = useFeather()
const hasPineapples = usePineapple()

const tenshiWall = useIceWalls()
const gonesanity = useDonkStore(useShallow((state) => state.switchsanitySwitches.cavesGone))
const snidesanity = useDonkStore(useShallow((state) => state.switchsanitySwitches.cavesSnide))
const kkhta = useDonkStore(useShallow((state) => state.switchsanitySwitches.cavesBoulder))
const falconPunch = usePunch()
const falconKick = useCharge()
const canBreakGoneWall = tenshiWall || (gonesanity === 0 && falconKick) || (gonesanity === 1 && falconPunch)
const canBreakSnideWall = tenshiWall || (snidesanity === 0 && falconKick) || (snidesanity === 1 && falconPunch)
const canBreakKooshyWall = tenshiWall || (kkhta === 0 && falconKick) || (kkhta === 1 && falconPunch)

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
