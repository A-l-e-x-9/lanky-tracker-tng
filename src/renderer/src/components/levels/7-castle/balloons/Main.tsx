import ArenaPool from '@renderer/components/pools/Arenas'
import { useGeneralThing, useLankyGreenhouseGb, useArena } from '@renderer/hooks/castle'
import { useShuffledArenas } from '@renderer/hooks/settings'
import { useClimbing, useRocket, usePunch, useMini, useBlast } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const canReachVanillaArena = useArena()
const canDoGreenhouse = useLankyGreenhouseGb()
const hasClimbing = useClimbing()
const hasJetbarrel = useRocket()
const hasPunch = usePunch()
const hasMini = useMini()
const hasBlast = useBlast()
  return (
    <ArenaPool>
      <CastleCheck
        id={76901}
        checkType="Balloon"
        name="DK's balloon in the tree"
        region="Creepy Castle Main"
        canGetLogic={canReachTree.in && hasCoconuts}
        canGetBreak={canReachTree.out && hasCoconuts}
      />
      <CastleCheck
        id={76915}
        checkType="Balloon"
        name="Chunky's balloon in the tree"
        region="Creepy Castle Main"
        canGetLogic={canDoChunkyTreeGB.in}
        canGetBreak={canDoChunkyTreeGB.out}
      />
      <CastleCheck
        id={76916}
        checkType="Balloon"
        name="Chunky's balloon in his tool shed"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && falconPunch && hasPineapples}
        canGetBreak={isBreathing.out && falconPunch && hasPineapples}
      />
    </ArenaPool>
  )
}

const MainArenas: React.FC = () => (useShuffledArenas() ? <Shuffled /> : null)
export default MainArenas
