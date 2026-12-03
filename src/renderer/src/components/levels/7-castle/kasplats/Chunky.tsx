import KasplatPool from '@renderer/components/pools/Kasplats'
import { useDungeonKasplat } from '@renderer/hooks/castle'
import CastleCheck from '../check'

const ChunkyKasplat: React.FC = () => {
const canDo = useDungeonKasplat()
return (
  <KasplatPool>
      <CastleCheck
        id={7054}
        checkType="Kasplat"
        name="Kasplat in Front of Candy's"
        region="Castle Dungeon"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </KasplatPool>
)
}

export default ChunkyKasplat
