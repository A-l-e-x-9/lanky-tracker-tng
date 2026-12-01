import ArenaPool from '@renderer/components/pools/Arenas'
import { useArena } from '@renderer/hooks/forest'
import ForestCheck from '../check'

const MushroomArena: React.FC = () => {
const canDo = useArena()
return (
  <ArenaPool>
      <ForestCheck
        id={5090}
        checkType="Crown"
        name="Battle Arena at Mushroom Top"
        region="Forest Area 3"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </ArenaPool>
)
}

export default MushroomArena
