import KasplatPool from '@renderer/components/pools/Kasplats'
import { useDkKasplat } from '@renderer/hooks/japes'
import JapesCheck from '../check'

const DkKasplat: React.FC = () => {
const canDo = useDkKasplat()
return (
  <KasplatPool>
      <JapesCheck
        id={1050}
        checkType="Kasplat"
        name="Lower Kasplat at Tunnel to Hive"
        region="Hive Area"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default DkKasplat
