import KasplatPool from '@renderer/components/pools/Kasplats'
import { useMushExteriorKasplat } from '@renderer/hooks/forest'
import ForestCheck from '../check'

const TinyKasplat: React.FC = () => {
const canDo = useMushExteriorKasplat()
return (
  <KasplatPool>
      <ForestCheck
        id={5053}
        checkType="Kasplat"
        name="Kasplat at the middle of the Mushroom"
        region="Forest Area 3"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default TinyKasplat
