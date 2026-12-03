import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useGeneralDirt, useSlamCastle } from '@renderer/hooks/castle'
import { useShuffleDirt } from '@renderer/hooks/settings'
import { useShockwave, useDk, usePunch } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralDirt()
const hasShockwave = useShockwave()
const hasSlam = useSlamCastle()
const hasDK = useDk()
const hasPunch = usePunch()
  return (
    <RainbowCoinPool>
      <CastleCheck
        id={37039}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In DK's face puzzle room"
        region="Castle Dungeon"
        canGetLogic={hasDK && hasSlam && hasShockwave}
      />
      <CastleCheck
        id={37040}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the Diddy switch in the dungeon"
        region="Castle Dungeon"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37041}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In a dungeon Primate Punch gate"
        region="Castle Dungeon"
        canGetLogic={hasPunch && hasShockwave}
      />
      <CastleCheck
        id={37058}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the upper cave's pit"
        region="Castle Dungeon"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37059}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Candy's"
        region="Castle Dungeon"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
    </RainbowCoinPool>
  )
}

const DungeonDirt: React.FC = () => (useShuffleDirt() ? <Shuffled /> : null)
export default DungeonDirt
