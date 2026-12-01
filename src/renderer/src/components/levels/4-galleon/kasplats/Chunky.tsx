import KasplatPool from '@renderer/components/pools/Kasplats'
import { useCactusKasplat } from '@renderer/hooks/galleon'
import GalleonCheck from '../check'

const ChunkyKasplat: React.FC = () => {
const canDo = useCactusKasplat()
return (
  <KasplatPool>
      <GalleonCheck
        id={4054}
        checkType="Kasplat"
        name="Kasplat on the 'Cactus' Near Funky's"
        region="Shipyard Outskirts"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default ChunkyKasplat
