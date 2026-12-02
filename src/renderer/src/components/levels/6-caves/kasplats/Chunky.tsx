import KasplatPool from '@renderer/components/pools/Kasplats'
import { useIglooKasplat } from '@renderer/hooks/caves'
import CavesCheck from '../check'

const ChunkyKasplat: React.FC = () => {
const canDo = useIglooKasplat()
return (
  <KasplatPool>
      <CavesCheck
        id={6054}
        checkType="Kasplat"
        name="Kasplat On Top of 5-Door Igloo"
        region="Caves Igloo"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default ChunkyKasplat
