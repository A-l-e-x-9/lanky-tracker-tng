import CratePool from '@renderer/components/pools/Crates'
import { useGeneralOutskirts } from '@renderer/hooks/galleon'
import GalleonCheck from '../check'

const CactusCrate: React.FC = () => {
const canDo = useGeneralOutskirts()
return (
  <CratePool>
      <GalleonCheck
        id={4060}
        checkType="Melon Crate"
        name="Melon Crate in Front of Funky's"
        region="Shipyard Outskirts"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </CratePool>
)
}

export default CactusCrate
