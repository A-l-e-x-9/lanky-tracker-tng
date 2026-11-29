import FairyPool from '@renderer/components/pools/Fairies'
import { useTreeFairy } from '@renderer/hooks/castle'
import CastleCheck from '../check'

const TreeFairy: React.FC = () => {
const canDo = useTreeFairy()
return (
  <FairyPool>
      <CastleCheck
        id={7080}
        checkType="Fairy"
        name="Fairy in the Tree"
        region="Creepy Castle Main"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </FairyPool>
)
}

export default TreeFairy
