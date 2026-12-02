import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import MainDirt from './Main'
import IglooDirt from './Igloo'
import CabinDirt from './Cabin'

const ShuffledDirt: React.FC = () => {
const isBreathing = useGeneralDirt()
const hasShockwave = useShockwave()
const canReachVanillaArena = useDkRotateGb()
const vanillaDirt = useKoshaDirt()
const canDoKoshaGB = useChunkyClearGb()
const canDoTinyIglooGB = useTinyPortGb()
const hasJetbarrel = useRocket()
const isHinaKagiyama = useTwirl()
const canDoShrinkGB = useTinyCaveGb()
const hasPunch = usePunch()
const canGetPastIceWalls = useIceWalls()
const hasBalloon = useBalloon()
const canHighGrab = useHighGrab()
const hasChunky = useChunky()
const hasBarrels = useBarrel()
const canReachWarp4 = useCavesMiniFunky()
const [didCheck] = useDonkStore(useShallow((state) => [state.checks]))
const hasDK = useDk()
const canDoLankyKasplat = useCavesPillar()
const canReachIgloo = useCavesIgloo()
const hasBongoes = useBongos()
const canDoLanky5DI = useLankyIglooGb()
const hasSax = useSax()
const hasGuitar = useGuitar()
const canDoIceCastle = useLankyCastleGb()
const hasTrombone = useTrombone()
const canDoChunky5DC = useChunkyCabinGb()
const hasTriangle = useTriangle()
  return (
    <RainbowCoinPool>
      <MainDirt />
      <IglooDirt />
      <CabinDirt />
      <CavesCheck
        id={36000}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Inside DK's rotating cabin"
        region="Caves Cabins"
        canGetLogic={canReachVanillaArena.in && hasShockwave}
        canGetBreak={canReachVanillaArena.out && hasShockwave}
      />
      <CavesCheck
        id={36001}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Dirt (in the Giant Kosha's area)"
        region="Caves Igloo"
        canGetLogic={vanillaDirt.in}
        canGetBreak={vanillaDirt.out}
      />
      <CavesCheck
        id={36002}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In Tiny's Monkeyport igloo"
        region="Caves Igloo"
        canGetLogic={canDoTinyIglooGB.in && hasShockwave}
        canGetBreak={canDoTinyIglooGB.out && hasShockwave}
      />
      <CavesCheck
        id={36003}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In the Giant Kosha igloo"
        region="Caves Igloo"
        canGetLogic={canDoKoshaGB.in && hasShockwave}
        canGetBreak={canDoKoshaGB.out && hasShockwave}
      />
      <CavesCheck
        id={36004}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: On a pillar near the Monkeyport igloo"
        region="Caves Igloo"
        canGetLogic={isBreathing.in && (hasJetbarrel || isHinaKagiyama)}
        canGetBreak={isBreathing.out && (hasJetbarrel || isHinaKagiyama)}
      />
      <CavesCheck
        id={36005}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: On top of the 5DI"
        region="Caves Igloo"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36006}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Under the 5DI area's Tag Barrel"
        region="Caves Igloo"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36028}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the headphones"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36029}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Ledge near headphones"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36030}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Lanky's cabin"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36031}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Left of the rotating cabin"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36032}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Next to the rotating cabin"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36033}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Right of the rotating cabin"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36034}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: At the pillar the Cabin Kasplat is on in vanilla"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36035}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near cabin area Jetbarrel"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36036}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Tiny's 5DC room"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36037}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near 5DC Tag Barrel"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36038}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Diddy's upper 5DC room"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36039}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Also near Diddy's upper 5DC room, closer to door"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36041}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 1 at igloos"
        region="Caves Igloo"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36043}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 2 at DK's rotating cabin"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36044}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 3 at igloos"
        region="Caves Igloo"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36048}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 5 at 5DC"
        region="Caves Cabins"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={36050}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Behind DK's 5DI maze"
        region="Caves Igloo"
        canGetLogic={canReachIgloo.in && hasBongoes && hasShockwave}
        canGetBreak={canReachIgloo.out && hasBongoes && hasShockwave}
      />
      <CavesCheck
        id={36051}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In Diddy's 5DI room"
        region="Caves Igloo"
        canGetLogic={canReachIgloo.in && hasGuitar && hasShockwave}
        canGetBreak={canReachIgloo.out && hasGuitar && hasShockwave}
      />
      <CavesCheck
        id={36052}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: A high platform in Lanky's 5DI room"
        region="Caves Igloo"
        canGetLogic={canDoLanky5DI.in && hasShockwave}
        canGetBreak={canDoLanky5DI.out && hasShockwave}
      />
      <CavesCheck
        id={36053}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Opposite Tiny's 5DI room entrance"
        region="Caves Igloo"
        canGetLogic={canReachIgloo.in && hasSax && hasShockwave}
        canGetBreak={canReachIgloo.out && hasSax && hasShockwave}
      />
      <CavesCheck
        id={36054}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Opposite DK's 5DC room entrance"
        region="Caves Cabins"
        canGetLogic={hasBongoes && hasShockwave}
      />
      <CavesCheck
        id={36055}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In the back left corner of Chunky's 5DC room"
        region="Caves Cabins"
        canGetLogic={canDoChunky5DC.in && hasShockwave}
        canGetBreak={hasTriangle && hasShockwave}
      />
      <CavesCheck
        id={36056}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Inside Tiny's 5DC room"
        region="Caves Cabins"
        canGetLogic={hasSax && hasShockwave}
      />
      <CavesCheck
        id={36057}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Inside Diddy's upper 5DC room"
        region="Caves Cabins"
        canGetLogic={hasGuitar && hasShockwave}
      />
      <CavesCheck
        id={36058}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Called to the carpet of Lanky's cabin"
        region="Caves Cabins"
        canGetLogic={hasBalloon && hasTrombone && hasShockwave}
        canGetBreak={hasJetbarrel && hasTrombone && hasShockwave}
      />
    </RainbowCoinPool>
  )
}

export default ShuffledDirt
