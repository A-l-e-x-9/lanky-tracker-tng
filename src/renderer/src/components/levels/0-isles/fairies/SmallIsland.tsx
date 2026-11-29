import FairyPool from '@renderer/components/pools/Fairies'
import { useGeneralFairy } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const SmallIslandFairy: React.FC = () => (
  <FairyPool>
      <IslesCheck
        id={80}
        checkType="Fairy"
        name="Fairy on the Small Island near the Fairy Queen's House"
        region="Outer Isles"
        canGetLogic={useGeneralFairy()}
      />
  </FairyPool>
)

export default SmallIslandFairy
