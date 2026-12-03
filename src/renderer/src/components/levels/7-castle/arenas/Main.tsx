import ArenaPool from '@renderer/components/pools/Arenas'
import { useGeneralThing, useLankyGreenhouseGb, useArena, useSlamCastle, useOpenCrypt } from '@renderer/hooks/castle'
import { useShuffledArenas } from '@renderer/hooks/settings'
import { useClimbing, useRocket, useDiddy, useDk, usePunch, useCoconut, usePeanut, usePineapple, useGrape, useFeather, useSprint, useMonkeyport, useMini, useBlast } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const canReachVanillaArena = useArena()
const canDoGreenhouse = useLankyGreenhouseGb()
const hasClimbing = useClimbing()
const hasJetbarrel = useRocket()
const hasDiddy = useDiddy()
const hasSlam = useSlamCastle()
const hasDK = useDk()
const hasPunch = usePunch()
const hasCoconuts = useCoconut()
const hasPeanuts = usePeanut()
const hasPineapples = usePineapple()
const cryptPreOpened = useOpenCrypt()
const hasGrapes = useGrape()
const hasFeathers = useFeather()
const hasSprint = useSprint()
const hasMonkeyport = useMonkeyport()
const hasMini = useMini()
const hasBlast = useBlast()
  return (
    <ArenaPool>
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Arena (in Lanky's greenhouse)"
        region="Creepy Castle Main"
        canGetLogic={canReachVanillaArena}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Behind Snide's"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Where the Banana spawns in the Greenhouse"
        region="Creepy Castle Main"
        canGetLogic={canDoGreenhouse.in}
        canGetBreak={canDoGreenhouse.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near the big tree"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Next to lowest Troff 'n' Scoff"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Right of crypt area entrance"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Lowest ledge near a ladder"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Graveyard, behind &quot;useless&quot; stone"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near Tiny's Kasplat"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near crypt entrance"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: On the &quot;useless&quot; stone"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near steps to lower dungeon entrance"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near the lower dungeon entrance"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: On a square stone"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near the lower Jetbarrel"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near the central area's Tag Barrel"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near the headphones"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near the drawbridge"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near Cranky's"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near Chunky's shed"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Next to Lanky's greenhouse"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Next to Lanky's wind tunnel"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near fence at the top of the Castle"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near Snide's"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: On top of Lanky's wind tunnel"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasJetbarrel}
        canGetBreak={isBreathing.out && hasJetbarrel}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 1, central area"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 1, dungeon lower entrance"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 2, central area"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 2 at halfway point"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 3, central area"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 3, in front of Cranky's"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 4, central area"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 4, in front of the greenhouse and shed"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 5, central area"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 5, top of the Castle"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: In the shed"
        region="Creepy Castle Main"
        canGetLogic={hasPunch}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Inside the trash can"
        region="Creepy Castle Main"
        canGetLogic={hasMini}
      />
      <CastleCheck
        id={17000}
        checkType="Crown"
        name="Shuffled Battle Arena: Starting tree room"
        region="Creepy Castle Main"
        canGetLogic={hasBlast}
      />
    </ArenaPool>
  )
}

const MainArenas: React.FC = () => (useShuffledArenas() ? <Shuffled /> : null)
export default MainArenas
