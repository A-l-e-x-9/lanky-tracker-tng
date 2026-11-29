import GBPool from '@renderer/components/pools/GB'
import { useLankyGateGb } from '@renderer/hooks/japes'
import JapesCheck from '../../check'

const GrapeGate: React.FC = () => {
const canDo = useLankyGateGb()
return (
<GBPool>
  <JapesCheck
    id={1021}
    checkType="Bonus Barrel"
    name="Lanky's Grape Gate Barrel"
    region="Japes Lowlands"
    canGetLogic={canDo.in}
    canGetBreak={canDo.out}
  />
  </GBPool>
)
}

export default GrapeGate
