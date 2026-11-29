import KasplatPool from '@renderer/components/pools/Kasplats'
import { useBlockKasplat } from '@renderer/hooks/factory'
import FactoryCheck from '../check'

const ChunkyKasplat: React.FC = () => {
const canDo = useBlockKasplat()
return (
  <KasplatPool>
      <FactoryCheck
        id={3054}
        checkType="Kasplat"
        name="Kasplat near the Block Tower"
        region="Testing Room"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default ChunkyKasplat
