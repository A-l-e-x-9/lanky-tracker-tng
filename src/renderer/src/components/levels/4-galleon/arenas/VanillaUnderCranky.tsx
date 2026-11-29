import ArenaPool from '@renderer/components/pools/Arenas'
import { useArena } from '@renderer/hooks/galleon'
import GalleonCheck from '../check'

const CavernArena: React.FC = () => {
const canDo = useArena()
return (
  <ArenaPool>
      <GalleonCheck
        id={4090}
        checkType="Crown"
        name="Battle Arena (under Cranky's)"
        region="Galleon Caves"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </ArenaPool>
)
}

export default CavernArena
