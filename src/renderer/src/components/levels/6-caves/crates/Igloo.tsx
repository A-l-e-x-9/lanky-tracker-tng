import CratePool from '@renderer/components/pools/Crates'
import { useGeneralThing, useCavesIgloo, useLankyIglooGb, useChunkyClearGb, useTinyPortGb } from '@renderer/hooks/caves'
import { useShuffleCrates } from '@renderer/hooks/settings'
import { useBongos, useSax, useGuitar, useMonkeyport } from '@renderer/hooks/kongs'
import CavesCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const canReachIgloo = useCavesIgloo()
const hasBongoes = useBongos()
const hasSax = useSax()
const hasGuitar = useGuitar()
const canDoLanky5DI = useLankyIglooGb()
const canDoKoshaGB = useChunkyClearGb()
const hasMonkeyport = useMonkeyport()
const canDoTinyIglooGB = useTinyPortGb()
  return (
    <CratePool>
      <CavesCheck
        id={26001}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In the Giant Kosha's area"
        region="Caves Igloo"
        canGetLogic={canDoKoshaGB.in && hasMonkeyport}
        canGetBreak={canDoKoshaGB.out && hasMonkeyport}
      />
      <CavesCheck
        id={26002}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In Tiny's Monkeyport igloo"
        region="Caves Igloo"
        canGetLogic={canDoTinyIglooGB.in}
        canGetBreak={canDoTinyIglooGB.out}
      />
      <CavesCheck
        id={26003}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In the Giant Kosha igloo"
        region="Caves Igloo"
        canGetLogic={canDoKoshaGB.in}
        canGetBreak={canDoKoshaGB.out}
      />
      <CavesCheck
        id={26007}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In front of the 5DI"
        region="Caves Igloo"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26041}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 1 at igloos"
        region="Caves Igloo"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26044}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 3 at igloos"
        region="Caves Igloo"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={26050}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Behind DK's 5DI maze"
        region="Caves Igloo"
        canGetLogic={canReachIgloo.in && hasBongoes}
        canGetBreak={canReachIgloo.out && hasBongoes}
      />
      <CavesCheck
        id={26051}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In Diddy's 5DI room"
        region="Caves Igloo"
        canGetLogic={canReachIgloo.in && hasGuitar}
        canGetBreak={canReachIgloo.out && hasGuitar}
      />
      <CavesCheck
        id={26052}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: A high platform in Lanky's 5DI room"
        region="Caves Igloo"
        canGetLogic={canDoLanky5DI.in}
        canGetBreak={canDoLanky5DI.out}
      />
      <CavesCheck
        id={26053}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Opposite Tiny's 5DI room entrance"
        region="Caves Igloo"
        canGetLogic={canReachIgloo.in && hasSax}
        canGetBreak={canReachIgloo.out && hasSax}
      />
    </CratePool>
  )
}

const IglooCrates: React.FC = () => (useShuffleCrates() ? <Shuffled /> : null)
export default IglooCrates
