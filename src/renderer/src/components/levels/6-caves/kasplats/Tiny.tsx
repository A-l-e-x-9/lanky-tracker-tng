import KasplatPool from '@renderer/components/pools/Kasplats'
import { useCabinKasplat } from '@renderer/hooks/caves'
import CavesCheck from '../check'

const TinyKasplat: React.FC = () => {
const canDo = useCabinKasplat()
return (
  <KasplatPool>
      <CavesCheck
        id={6053}
        checkType="Kasplat"
        name="Kasplat in the Cabins Area"
        region="Caves Cabins"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default TinyKasplat
