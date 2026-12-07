import BalloonPool from '@renderer/components/pools/Balloons'
import { useGeneralThing, useSlamCastle, useBallroomPortal, useWindTunnelPortal, useMuseumPortal } from '@renderer/hooks/castle'
import { useDiddy, usePeanut, useLanky, useGrape, useMonkeyport, useFeather, useChunky, usePineapples } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const RoomBalloons: React.FC = () => {
const isBreathing = useGeneralThing()
const hasSlam = useSlamCastle()
const ballroomPortal = useBallroomPortal()
const windTunnelPortal = useWindTunnelPortal()
const museumPortal = useMuseumPortal()
const hasDiddy = useDiddy()
const hasPeanuts = usePeanut()
const hasLanky = useLanky()
const hasGrapes = useGrape()
const hasMonkeyport = useMonkeyport()
const hasFeathers = useFeather()
const hasChunky = useChunky()
const hasPineapples = usePineapple()
  return (
    <BalloonPool>
      <CastleCheck
        id={76902}
        checkType="Balloon"
        name="Diddy's balloon in the Ballroom"
        region="Various Castle Rooms"
        canGetLogic={isBreathing.in && ((hasDiddy && hasSlam) || ballroomPortal) && hasPeanuts}
        canGetBreak={isBreathing.out && ((hasDiddy && hasSlam) || ballroomPortal) && hasPeanuts}
      />
      <CastleCheck
        id={76906}
        checkType="Balloon"
        name="Lanky's balloon in the wind tunnel"
        region="Various Castle Rooms"
        canGetLogic={isBreathing.in && ((hasLanky && hasSlam) || windTunnelPortal) && hasGrapes}
        canGetBreak={isBreathing.out && ((hasLanky && hasSlam) || windTunnelPortal) && hasGrapes}
      />
      <CastleCheck
        id={76910}
        checkType="Balloon"
        name="Tiny's balloon at the infamous pedestal"
        region="Various Castle Rooms"
        canGetLogic={isBreathing.in && ((hasDiddy && hasSlam) || ballroomPortal) && hasMonkeyport && hasFeathers}
        canGetBreak={isBreathing.out && ((hasDiddy && hasSlam) || ballroomPortal) && hasMonkeyport && hasFeathers}
      />
      <CastleCheck
        id={76912}
        checkType="Balloon"
        name="Chunky's balloon in the museum"
        region="Various Castle Rooms"
        canGetLogic={isBreathing.in && ((hasSlam && hasChunky) || museumPortal) && hasPineapples}
        canGetBreak={isBreathing.out && ((hasSlam && hasChunky) || museumPortal) && hasPineapples}
      />
    </BalloonPool>
  )
}

export default RoomBalloons
