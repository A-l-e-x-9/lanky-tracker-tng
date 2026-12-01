import FairyPool from '@renderer/components/pools/Fairies'
import { useRaftersFairy } from '@renderer/hooks/forest'
import ForestCheck from '../check'

const RaftersFairy: React.FC = () => {
  const rafters = useRaftersFairy()
  return (
    <FairyPool>
        <ForestCheck
          id={5080}
          checkType="Fairy"
          name="Fairy in the Dark Rafters"
          region="Forest Area 1"
          canGetLogic={rafters.in}
          canGetBreak={rafters.out}
        />
    </FairyPool>
  )
}

export default RaftersFairy
