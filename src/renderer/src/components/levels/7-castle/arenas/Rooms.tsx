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
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: In the flying book area of DK's library"
        region="Various Castle Rooms"
        canGetLogic={isBreathing.in && hasDK && hasSlam && hasStrongKong}
        canGetBreak={isBreathing.out && hasDK && hasSlam}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Main museum room"
        region="Various Castle Rooms"
        canGetLogic={isBreathing.in && hasChunky && hasSlam}
        canGetBreak={isBreathing.out && hasChunky && hasSlam}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near left ballroom candle"
        region="Various Castle Rooms"
        canGetLogic={isBreathing.in && hasDiddy && hasSlam}
        canGetBreak={isBreathing.out && hasDiddy && hasSlam}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near right ballroom candle"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Ballroom back left"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Ballroom back right"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near Tiny's race entrance"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasMonkeyport}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: In front of the infamous museum pillar"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasMonkeyport}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Back right of the infamous museum pillar"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasMonkeyport}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Behind the infamous museum pillar"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasMonkeyport}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Back left of the infamous museum pillar"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasMonkeyport}
      />
    </ArenaPool>
  )
}

const RoomArenas: React.FC = () => (useShuffledArenas() ? <Shuffled /> : null)
export default RoomArenas
