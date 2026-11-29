import KasplatPool from '@renderer/components/pools/Kasplats'
import { useProductionTopKasplat, useUpperProdPortal } from '@renderer/hooks/factory'
import FactoryCheck from '../check'

const DkKasplat: React.FC = () => {
const canDo = useProductionTopKasplat()
const DKPortal = useUpperProdPortal()
return (
  <KasplatPool>
      <FactoryCheck
        id={3050}
        checkType="Kasplat"
        name="Kasplat at Upper Production Pipe"
        region="Prod Room"
        canGetLogic={canDo.in || DKPortal}
        canGetBreak={canDo.out || DKPortal}
      />
  </KasplatPool>
)
}

export default DkKasplat
