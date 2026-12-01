import GBPool from '@renderer/components/pools/GB'
import { useDiddyRaftersGb } from '@renderer/hooks/forest'
import ForestCheck from '../../check'

const DarkRafters: React.FC = () => {
  const raftersGb = useDiddyRaftersGb()
  return (
  <GBPool>
    <ForestCheck
      id={5013}
      checkType="Golden Banana"
      name="Diddy's Dark Rafters"
      region="Forest Area 1"
      canGetLogic={raftersGb.in}
      canGetBreak={raftersGb.out}
    />
    </GBPool>
  )
}

export default DarkRafters
