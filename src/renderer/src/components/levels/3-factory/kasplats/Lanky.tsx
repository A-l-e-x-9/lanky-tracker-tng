import KasplatPool from '@renderer/components/pools/Kasplats'
import { useResearchKasplat } from '@renderer/hooks/factory'
import FactoryCheck from '../check'

const LankyKasplat: React.FC = () => {
const canDo = useResearchKasplat()
return (
  <KasplatPool>
      <FactoryCheck
        id={3052}
        checkType="Kasplat"
        name="Kasplat in R&D"
        region="R&D Room"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default LankyKasplat
