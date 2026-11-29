import FairyPool from '@renderer/components/pools/Fairies'
import { useBarnFairy } from '@renderer/hooks/forest'
import ForestCheck from '../check'

const BarnFairy: React.FC = () => {
  const barn = useBarnFairy()
  return (
    <FairyPool>
        <ForestCheck
          id={5081}
          checkType="Fairy"
          name="Thornvine Barn Fairy"
          region="Forest Area 1"
          canGetLogic={barn.in}
          canGetBreak={barn.out}
        />
    </FairyPool>
  )
}

export default BarnFairy
