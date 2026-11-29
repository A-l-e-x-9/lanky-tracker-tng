import KasplatPool from '@renderer/components/pools/Kasplats'
import { useProductionBaseKasplat } from '@renderer/hooks/factory'
import FactoryCheck from '../check'

const DiddyKasplat: React.FC = () => {
const canDo = useProductionBaseKasplat()
return (
  <KasplatPool>
      <FactoryCheck
        id={3051}
        checkType="Kasplat"
        name="Kasplat at Prod Room Base"
        region="Prod Room"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default DiddyKasplat
