import KasplatPool from '@renderer/components/pools/Kasplats'
import { useStorageKasplat } from '@renderer/hooks/factory'
import FactoryCheck from '../check'

const TinyKasplat: React.FC = () => {
const canDo = useStorageKasplat()
return (
  <KasplatPool>
      <FactoryCheck
        id={3053}
        checkType="Kasplat"
        name="Kasplat at Pole to Arcade"
        region="Storage and Arcade Area"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default TinyKasplat
