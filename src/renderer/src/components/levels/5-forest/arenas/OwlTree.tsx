import ArenaPool from '@renderer/components/pools/Arenas'
import { useForestOwl, useTinyAntGb } from '@renderer/hooks/forest'
import { useShuffledArenas } from '@renderer/hooks/settings'
import ForestCheck from '../check'
import { useRocket } from '@renderer/hooks/kongs'

const Shuffled: React.FC = () => {
const canReachArea4 = useForestOwl()
const canReachStump = useTinyAntGb()
const hasJetbarrel = useRocket()
  return (
    <ArenaPool>
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: Behind the Rabbit"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: Next to the Rabbit's house"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: Under the big tree"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: Also under the big tree"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near the big tree"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near the big tree's Jetbarrel"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: Grass near the big tree's Jetbarrel"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: Top of the big tree"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in && hasJetbarrel}
        canGetBreak={canReachArea4.out && hasJetbarrel}
      />
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 4, at the big tree"
        region="Forest Area 4"
        canGetLogic={canReachArea4.in}
        canGetBreak={canReachArea4.out}
      />
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: Inside the tree stump"
        region="Forest Area 4"
        canGetLogic={canReachStump.in}
        canGetBreak={canReachStump.out}
      />
    </ArenaPool>
  )
}

const OwlTreeArenas: React.FC = () => (useShuffledArenas() ? <Shuffled /> : null)
export default OwlTreeArenas
