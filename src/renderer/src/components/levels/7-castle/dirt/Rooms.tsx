import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useSlamCastle } from '@renderer/hooks/castle'
import { useShuffleDirt } from '@renderer/hooks/settings'
import { useShockwave, useDiddy, useDk, usePunch, useSprint, useStrong, useMonkeyport, useChunky, useMini, useBlast } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
const hasShockwave = useShockwave()
const hasDiddy = useDiddy()
const hasSlam = useSlamCastle()
const hasDK = useDk()
const hasSprint = useSprint()
const hasStrongKong = useStrong()
const hasMonkeyport = useMonkeyport()
const hasChunky = useChunky()
const hasMini = useMini()
const hasBlast = useBlast()
  return (
    <RainbowCoinPool>
      <CastleCheck
        id={37035}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near left ballroom candle"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasShockwave}
      />
      <CastleCheck
        id={37036}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near right ballroom candle"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasShockwave}
      />
      <CastleCheck
        id={37037}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Ballroom back left"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasShockwave}
      />
      <CastleCheck
        id={37038}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Ballroom back right"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasShockwave}
      />
      <CastleCheck
        id={37060}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In the enemy gauntlet area of DK's library"
        region="Various Castle Rooms"
        canGetLogic={hasDK && hasSlam && hasShockwave}
      />
      <CastleCheck
        id={37061}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In the flying book area of DK's library"
        region="Various Castle Rooms"
        canGetLogic={hasDK && hasSlam && hasStrongKong && hasShockwave}
        canGetBreak={hasDK && hasSlam && hasShockwave}
      />
      <CastleCheck
        id={37062}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Tiny's race entrance"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasMonkeyport && hasShockwave}
      />
      <CastleCheck
        id={37063}
        name="Shuffled Dirt Patch: In front of the infamous museum pillar"
        checkType="Rainbow Coin"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasMonkeyport && hasShockwave}
      />
      <CastleCheck
        id={37064}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Back right of the infamous museum pillar"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasMonkeyport && hasShockwave}
      />
      <CastleCheck
        id={37065}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Behind the infamous museum pillar"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasMonkeyport && hasShockwave}
      />
      <CastleCheck
        id={37066}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Back left of the infamous museum pillar"
        region="Various Castle Rooms"
        canGetLogic={hasDiddy && hasSlam && hasMonkeyport && hasShockwave}
      />
      <CastleCheck
        id={37067}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Main museum room"
        region="Various Castle Rooms"
        canGetLogic={hasChunky && hasSlam && hasShockwave}
      />
    </RainbowCoinPool>
  )
}

const RoomDirt: React.FC = () => (useShuffleDirt() ? <Shuffled /> : null)
export default RoomDirt
