import ArenaPool from '@renderer/components/pools/Arenas'
import { useArena } from '@renderer/hooks/japes'
import JapesCheck from '../check'

const FunkyArena: React.FC = () => {
const canDo = useArena()
return (
  <ArenaPool>
      <JapesCheck
        id={1090}
        checkType="Crown"
        name="Japes Arena (Near Funky)"
        region="Japes Hillside"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </ArenaPool>
)
}

export default FunkyArena
