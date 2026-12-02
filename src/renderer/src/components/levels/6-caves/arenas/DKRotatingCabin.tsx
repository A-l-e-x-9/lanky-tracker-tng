import ArenaPool from '@renderer/components/pools/Arenas'
import { useDkRotateGb } from '@renderer/hooks/caves'
import CavesCheck from '../check'

const CabinArena: React.FC = () => {
const canDo = useDkRotateGb()
return (
  <ArenaPool>
      <CavesCheck
        id={6090}
        checkType="Crown"
        name="Battle Arena (in DK's rotating cabin)"
        region="Caves Cabins"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </ArenaPool>
)
}

export default CabinArena
