import KasplatPool from '@renderer/components/pools/Kasplats'
import { useTinyKasplat } from '@renderer/hooks/japes'
import JapesCheck from '../check'

const TinyKasplat: React.FC = () => {
const canDo = useTinyKasplat()
return (
  <KasplatPool>
      <JapesCheck
        id={1053}
        checkType="Kasplat"
        name="Upper Kasplat at Tunnel to Hive"
        region="Hive Area"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default TinyKasplat
