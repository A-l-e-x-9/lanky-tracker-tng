import CratePool from '@renderer/components/pools/Crates'
import { useGeneralThing, useLankyGreenhouseGb } from '@renderer/hooks/castle'
import { useShuffleCrates } from '@renderer/hooks/settings'
import { useRocket, useClimbing, usePunch, useMini, useBlast } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const canDoGreenhouse = useLankyGreenhouseGb()
const hasJetbarrel = useRocket()
const hasClimbing = useClimbing()
const hasPunch = usePunch()
const hasMini = useMini()
const hasBlast = useBlast()
  return (
    <CratePool>
      <CastleCheck
        id={27000}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In Lanky's greenhouse"
        region="Creepy Castle Main"
        canGetLogic={canDoGreenhouse.in}
        canGetBreak={canDoGreenhouse.out}
      />
      <CastleCheck
        id={27001}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Behind Snide's"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27002}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Where the Banana spawns in the Greenhouse"
        region="Creepy Castle Main"
        canGetLogic={canDoGreenhouse.in}
        canGetBreak={canDoGreenhouse.out}
      />
      <CastleCheck
        id={27003}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near the big tree"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27004}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Next to lowest Troff 'n' Scoff"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27005}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Right of crypt area entrance"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27006}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Lowest ledge near a ladder"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27007}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Graveyard, behind &quot;useless&quot; stone"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27008}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Tiny's Kasplat"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27009}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near crypt entrance"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27010}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: On the &quot;useless&quot; stone"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27011}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near steps to lower dungeon entrance"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27012}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near the lower dungeon entrance"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27013}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: On a square stone"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27014}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near the lower Jetbarrel"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27015}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near the central area's Tag Barrel"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27016}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near the headphones"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27017}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near the drawbridge"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27018}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Cranky's"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27019}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Chunky's shed"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27020}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Next to Lanky's greenhouse"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27021}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Next to Lanky's wind tunnel"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27022}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near fence at the top of the Castle"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27023}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Snide's"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27024}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: On top of Lanky's wind tunnel"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasJetbarrel}
        canGetBreak={isBreathing.out && hasJetbarrel}
      />
      <CastleCheck
        id={27025}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 1, central area"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27026}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 1, dungeon lower entrance"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27027}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 2, central area"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27028}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 2 at halfway point"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27029}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 3, central area"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27030}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 3, in front of Cranky's"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27031}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 4, central area"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27032}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 4, in front of the greenhouse and shed"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27033}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 5, central area"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27034}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 5, top of the Castle"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={27042}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In the shed"
        region="Creepy Castle Main"
        canGetLogic={hasPunch}
      />
      <CastleCheck
        id={27068}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Inside the trash can"
        region="Creepy Castle Main"
        canGetLogic={hasMini}
      />
      <CastleCheck
        id={27069}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Starting tree room"
        region="Creepy Castle Main"
        canGetLogic={hasBlast}
      />
    </CratePool>
  )
}

const CastleMainCrates: React.FC = () => (useShuffleCrates() ? <Shuffled /> : null)
export default CastleMainCrates
