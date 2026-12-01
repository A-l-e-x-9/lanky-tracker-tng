import KasplatPool from '@renderer/components/pools/Kasplats'
import { useNightKasplat } from '@renderer/hooks/forest'
import ForestCheck from '../check'

const ChunkyKasplat: React.FC = () => {
const canDo = useNightKasplat()
return (
  <KasplatPool>
      <ForestCheck
        id={5054}
        checkType="Kasplat"
        name="Kasplat Beyond the Giant Mushroom's Night Door"
        region="Forest Area 3"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default ChunkyKasplat
