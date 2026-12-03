import ArenaPool from '@renderer/components/pools/Arenas'
import { useGeneralThing, useSlamCastle } from '@renderer/hooks/castle'
import { useShuffledArenas } from '@renderer/hooks/settings'
import { useDk, usePunch } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const hasSlam = useSlamCastle()
const hasDK = useDk()
const hasPunch = usePunch()
  return (
    <ArenaPool>
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: In DK's face puzzle room"
        region="Castle Dungeon"
        canGetLogic={isBreathing.in && hasDK && hasSlam}
        canGetBreak={isBreathing.out && hasDK && hasSlam}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near the Diddy switch in the dungeon"
        region="Castle Dungeon"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: In a dungeon Primate Punch gate"
        region="Castle Dungeon"
        canGetLogic={hasPunch}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near the upper cave's pit"
        region="Castle Dungeon"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near Candy's"
        region="Castle Dungeon"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
    </ArenaPool>
  )
}

const DungeonArenas: React.FC = () => (useShuffledArenas() ? <Shuffled /> : null)
export default DungeonArenas
