import KasplatPool from '@renderer/components/pools/Kasplats'
import { useOwlKasplat } from '@renderer/hooks/forest'
import ForestCheck from '../check'

const LankyKasplat: React.FC = () => {
const canDo = useOwlKasplat()
return (
  <KasplatPool>
      <ForestCheck
        id={5052}
        checkType="Kasplat"
        name="Kasplat in the big tree's tunnel"
        region="Forest Area 4"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default LankyKasplat
