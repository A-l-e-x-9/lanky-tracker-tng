import GBPool from '@renderer/components/pools/GB'
import { useDkBlastGb } from '@renderer/hooks/forest'
import ForestCheck from '../../check'

const ForestBlast: React.FC = () => {
const canDo = useDkBlastGb()
return (
<GBPool>
    <ForestCheck
      id={5001}
      checkType="Bonus Barrel"
      name="Baboon Blast Barrel"
      region="Forest Area 3"
      canGetLogic={canDo.in}
      canGetBreak={canDo.out}
    />
    </GBPool>
)
}

export default ForestBlast
