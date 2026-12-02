import ArenaPool from '@renderer/components/pools/Arenas'
import { useGeneralThing, useChunkyClearGb, useTinyIglooGb, useCavesIgloo, useLankyIglooGb, useIceWalls } from '@renderer/hooks/caves'
import { useMonkeyport, useRocket, useTwirl, useBongos, useSax, usePunch, useChunky, useBarrels } from '@renderer/hooks/kongs'
import { useShuffledArenas } from '@renderer/hooks/settings'
import CavesCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const canDoKoshaGB = useChunkyClearGb()
const hasMonkeyport = useMonkeyport()
const canDoTinyIglooGB = useTinyIglooGb()
const hasJetbarrel = useRocket()
const isHinaKagiyama = useTwirl()
const hasBongoes = useBongos()
const canReachIgloo = useCavesIgloo()
const canDoLanky5DI = useLankyIglooGb()
const hasSax = useSax()
const hasPunch = usePunch()
const canGetPastIceWalls = useIceWalls()
const hasChunky = useChunky()
const hasBarrels = useBarrels()
  return (
    <ArenaPool>
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Under igloo area's Tag Barrel"
        region="Caves Igloo"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 1 at igloos"
        region="Caves Igloo"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 3 at igloos"
        region="Caves Igloo"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: In the Giant Kosha's area"
        region="Caves Igloo"
        canGetLogic={canDoKoshaGB.in && hasMonkeyport}
        canGetBreak={canDoKoshaGB.out && hasMonkeyport}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: In Tiny's Monkeyport igloo"
        region="Caves Igloo"
        canGetLogic={canDoTinyIglooGB.in}
        canGetBreak={canDoTinyIglooGB.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: In the Giant Kosha igloo"
        region="Caves Igloo"
        canGetLogic={canDoKoshaGB.in}
        canGetBreak={canDoKoshaGB.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: On a pillar near the Monkeyport igloo"
        region="Caves Igloo"
        canGetLogic={hasJetbarrel || isHinaKagiyama}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Behind DK's 5DI maze"
        region="Caves Igloo"
        canGetLogic={canReachIgloo.in && hasBongoes}
        canGetBreak={canReachIgloo.out && hasBongoes}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: A high platform in Lanky's 5DI room"
        region="Caves Igloo"
        canGetLogic={canDoLanky5DI.in}
        canGetBreak={canDoLanky5DI.out}
      />
      <CavesCheck
        id={16000}
        checkType="Crown"
        name="Shuffled Battle Arena: Opposite Tiny's 5DI room entrance"
        region="Caves Igloo"
        canGetLogic={canReachIgloo.in && hasSax}
        canGetBreak={canReachIgloo.out && hasSax}
      />
    </ArenaPool>
  )
}

const IglooArenas: React.FC = () => (useShuffledArenas() ? <Shuffled /> : null)
export default IglooArenas
