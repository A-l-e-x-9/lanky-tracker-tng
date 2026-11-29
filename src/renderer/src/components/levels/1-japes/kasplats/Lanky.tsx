import KasplatPool from '@renderer/components/pools/Kasplats'
import { useLankyKasplat } from '@renderer/hooks/japes'
import JapesCheck from '../check'

const LankyKasplat: React.FC = () => {
const canDo = useLankyKasplat()
return (
  <KasplatPool>
      <JapesCheck
        id={1052}
        checkType="Kasplat"
        name="Kasplat at Lanky's Slope Barrel"
        region="Stormy Area"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default LankyKasplat
