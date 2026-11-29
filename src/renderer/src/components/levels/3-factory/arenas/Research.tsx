import ArenaPool from '@renderer/components/pools/Arenas'
import { useArena } from '@renderer/hooks/factory'
import FactoryCheck from '../check'

const RNDArena: React.FC = () => {
const canDo = useArena()
return (
  <ArenaPool>
      <FactoryCheck
        id={3090}
        checkType="Crown"
        name="Arena (Under Grate)"
        region="R&D Room"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </ArenaPool>
)
}

export default RNDArena
