import ArenaPool from '@renderer/components/pools/Arenas'
import { useGeneralThing, useSlamCastle } from '@renderer/hooks/castle'
import { useShuffledArenas } from '@renderer/hooks/settings'
import { useDk, useDiddy, useStrong, useChunky, useMonkeyport } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const hasSlam = useSlamCastle()
const hasDK = useDk()
const hasDiddy = useDiddy()
const hasStrongKong = useStrong()
const hasChunky = useChunky()
const hasMonkeyport = useMonkeyport()
  return (
    <ArenaPool>
      <CastleCheck
        id={76902}
        checkType="Balloon"
        name="Diddy's balloon in the Ballroom"
        region="Various Castle Rooms"
        canGetLogic={canReachBallroom.in && hasPeanuts}
        canGetBreak={canReachBallroom.out && hasPeanuts}
      />
      <CastleCheck
        id={76906}
        checkType="Balloon"
        name="Lanky's balloon in the wind tunnel"
        region="Various Castle Rooms"
        canGetLogic={canReachWindTunnel.in && hasGrapes}
        canGetBreak={canReachWindTunnel.out && hasGrapes}
      />
      <CastleCheck
        id={76910}
        checkType="Balloon"
        name="Tiny's balloon at the infamous pedestal"
        region="Various Castle Rooms"
        canGetLogic={canReachTinyCarRace.in && hasFeathers}
        canGetBreak={canReachTinyCarRace.out && hasFeathers}
      />
      <CastleCheck
        id={76912}
        checkType="Balloon"
        name="Chunky's balloon in the museum"
        region="Various Castle Rooms"
        canGetLogic={canReachMuseum.in && hasPineapples}
        canGetBreak={canReachMuseum.out && hasPineapples}
      />
    </ArenaPool>
  )
}

const RoomArenas: React.FC = () => (useShuffledArenas() ? <Shuffled /> : null)
export default RoomArenas
