import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useGeneralDirt } from '@renderer/hooks/castle'
import { useShuffleDirt } from '@renderer/hooks/settings'
import { useShockwave, useClimbing, useRocket, usePunch, useMini, useBlast } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralDirt()
const hasShockwave = useShockwave()
const hasClimbing = useClimbing()
const hasJetbarrel = useRocket()
const hasPunch = usePunch()
const hasMini = useMini()
const hasBlast = useBlast()
  return (
    <RainbowCoinPool>
      <CastleCheck
        id={37001}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Location (behind Snide's)"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37003}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the big tree"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37004}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Next to lowest Troff 'n' Scoff"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37005}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Right of crypt area entrance"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37006}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Lowest ledge near a ladder"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37007}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Graveyard, behind &quot;useless&quot; stone"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37008}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Tiny's Kasplat"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37009}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near crypt entrance"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37010}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: On the &quot;useless&quot; stone"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37011}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near steps to lower dungeon entrance"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37012}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the lower dungeon entrance"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37013}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: On a square stone"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37014}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the lower Jetbarrel"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37015}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the central area's Tag Barrel"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37016}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the headphones"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37017}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the drawbridge"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37018}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Cranky's"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37019}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Chunky's shed"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37020}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Next to Lanky's greenhouse"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37021}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Next to Lanky's wind tunnel"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37022}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near fence at the top of the Castle"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37023}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Snide's"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37024}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: On top of Lanky's wind tunnel"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasJetbarrel}
        canGetBreak={isBreathing.out && hasJetbarrel}
      />
      <CastleCheck
        id={37025}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 1, central area"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37026}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 1, dungeon lower entrance"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37027}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 2, central area"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37028}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 2 at halfway point"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37029}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 3, central area"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37030}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 3, in front of Cranky's"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37031}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 4, central area"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37032}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 4, in front of the greenhouse and shed"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37033}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 5, central area"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37034}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 5, top of the Castle"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={37042}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In the shed"
        region="Creepy Castle Main"
        canGetLogic={hasPunch && hasShockwave}
      />
      <CastleCheck
        id={37068}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Inside the trash can"
        region="Creepy Castle Main"
        canGetLogic={hasMini && hasShockwave}
      />
      <CastleCheck
        id={37069}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Starting tree room"
        region="Creepy Castle Main"
        canGetLogic={hasBlast && hasShockwave}
      />
    </RainbowCoinPool>
  )
}

const MainDirt: React.FC = () => (useShuffleDirt() ? <Shuffled /> : null)
export default MainDirt
