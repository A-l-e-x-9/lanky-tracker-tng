import FairyPool from '@renderer/components/pools/Fairies'
import { useShipFairy } from '@renderer/hooks/galleon'
import GalleonCheck from '../check'

const ShipFairy: React.FC = () => {
const canDo = useShipFairy()
return (
  <FairyPool>
      <GalleonCheck
        id={4081}
        checkType="Fairy"
        name="Fairy in Tiny's 5 Door Ship"
        region="5 Door Ship"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </FairyPool>
)
}

export default ShipFairy
