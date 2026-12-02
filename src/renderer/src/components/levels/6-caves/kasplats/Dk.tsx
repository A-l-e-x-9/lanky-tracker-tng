import KasplatPool from '@renderer/components/pools/Kasplats'
import { useIceCastleKasplat } from '@renderer/hooks/caves'
import CavesCheck from '../check'

const DkKasplat: React.FC = () => {
const canDo = useIceCastleKasplat()
return (
  <KasplatPool>
      <CavesCheck
        id={6050}
        checkType="Kasplat"
        name="Kasplat Near the Ice Castle"
        region="Crystal Caves Main"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default DkKasplat
