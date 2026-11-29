import GBPool from '@renderer/components/pools/GB'
import { useChunkyProductionGb } from '@renderer/hooks/factory'
import FactoryCheck from '../../check'

const ChunkyProduction: React.FC = () => {
const canDo = useChunkyProductionGb()
return (
<GBPool>
  <FactoryCheck
    id={3043}
    checkType="Golden Banana"
    name="Chunky's Production Timer"
    region="Prod Room"
    canGetLogic={canDo.in}
    canGetBreak={canDo.out}
  />
  </GBPool>
)
}

export default ChunkyProduction
