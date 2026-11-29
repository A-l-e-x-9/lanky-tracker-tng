import ArenaPool from '@renderer/components/pools/Arenas'
import { useForestArena } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const GoneArena: React.FC = () => {
const canDo = useForestArena()
return (
  <ArenaPool>
      <IslesCheck
        id={91}
        checkType="Crown"
        name="Battle Arena 2 (Check of Legends 2 in Forest Lobby)"
        region="Japes-Forest Lobbies"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </ArenaPool>
)
}

export default GoneArena
