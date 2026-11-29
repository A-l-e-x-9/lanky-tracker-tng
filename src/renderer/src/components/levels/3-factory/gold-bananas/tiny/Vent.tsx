import GBPool from '@renderer/components/pools/GB'
import { useTinyArcadeGb } from '@renderer/hooks/factory'
import FactoryCheck from '../../check'

const TinyVent: React.FC = () => {
const canDo = useTinyArcadeGb()
return (
<GBPool>
  <FactoryCheck
    id={3032}
    checkType="Golden Banana"
    name="Tiny's Vent Behind the Arcade"
    region="Storage and Arcade Area"
    canGetLogic={canDo.in}
    canGetBreak={canDo.out}
  />
  </GBPool>
)
}

export default TinyVent
