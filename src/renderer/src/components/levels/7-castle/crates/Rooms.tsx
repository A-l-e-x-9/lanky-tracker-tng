import CratePool from '@renderer/components/pools/Crates'
import { useGeneralThing, useSlamCastle } from '@renderer/hooks/castle'
import { useShuffleCrates } from '@renderer/hooks/settings'
import { useDiddy, useDk, useStrong, useMonkeyport, useChunky } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const hasDiddy = useDiddy()
const hasSlam = useSlamCastle()
const hasDK = useDk()
const hasStrongKong = useStrong()
const hasMonkeyport = useMonkeyport()
const hasChunky = useChunky()
  return (
    <CratePool>
      <CastleCheck
        id={27035}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near left ballroom candle"
        region="Various Castle Rooms"
        canGetLogic={isBreathing.in && hasDiddy && hasSlam}
        canGetBreak={isBreathing.out && hasDiddy && hasSlam}
      />
      <CastleCheck
        id={27036}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near right ballroom candle"
        region="Various Castle Rooms"
        canGetLogic={isBreathing.in && hasDiddy && hasSlam}
        canGetBreak={isBreathing.out && hasDiddy && hasSlam}
      />
      <CastleCheck
        id={27037}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Ballroom back left"
        region="Various Castle Rooms"
        canGetLogic={isBreathing.in && hasDiddy && hasSlam}
        canGetBreak={isBreathing.out && hasDiddy && hasSlam}
      />
      <CastleCheck
        id={27038}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Ballroom back right"
        region="Various Castle Rooms"
        canGetLogic={isBreathing.in && hasDiddy && hasSlam}
        canGetBreak={isBreathing.out && hasDiddy && hasSlam}
      />
      <CastleCheck
        id={27060}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In the enemy gauntlet area of DK's library"
        region="Various Castle Rooms"
        canGetLogic={isBreathing.in && hasDK && hasSlam}
        canGetBreak={isBreathing.out && hasDK && hasSlam}
      />
      <CastleCheck
        id={27061}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In the flying book area of DK's library"
        region="Various Castle Rooms"
        canGetLogic={isBreathing.in && hasDK && hasSlam && hasStrongKong}
        canGetBreak={isBreathing.out && hasDK && hasSlam}
      />
      <CastleCheck
        id={27062}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Tiny's race entrance"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasMonkeyport}
      />
      <CastleCheck
        id={27063}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In front of the infamous museum pillar"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasMonkeyport}
      />
      <CastleCheck
        id={27064}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Back right of the infamous museum pillar"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasMonkeyport}
      />
      <CastleCheck
        id={27065}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Behind the infamous museum pillar"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasMonkeyport}
      />
      <CastleCheck
        id={27066}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Back left of the infamous museum pillar"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasMonkeyport}
      />
      <CastleCheck
        id={27067}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Main museum room"
        region="Various Castle Rooms"
        canGetLogic={hasChunky && hasSlam}
      />
    </CratePool>
  )
}

const RoomCrates: React.FC = () => (useShuffleCrates() ? <Shuffled /> : null)
export default RoomCrates
