import FairyPool from '@renderer/components/pools/Fairies'
import { useChestFairy } from '@renderer/hooks/galleon'
import GalleonCheck from '../check'

const ChestFairy: React.FC = () => {
const canDo = useChestFairy()
return (
  <FairyPool>
      <GalleonCheck
        id={4080}
        checkType="Fairy"
        name="Fairy in Chunky's Left Chest"
        region="Galleon Caves"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </FairyPool>
)
}

export default ChestFairy
