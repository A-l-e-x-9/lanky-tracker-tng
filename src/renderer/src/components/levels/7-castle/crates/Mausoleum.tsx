import CratePool from '@renderer/components/pools/Crates'
import { useCrate } from '@renderer/hooks/castle'
import CastleCheck from '../check'

const MausoleumCrate: React.FC = () => {
const canDoCheck = useCrate()
return (
  <CratePool>
      <CastleCheck
        id={7060}
        checkType="Melon Crate"
        name="Melon Crate Behind Mausoleum"
        region="Castle Crypt"
        canGetLogic={canDoCheck.in}
        canGetBreak={canDoCheck.out}
      />
  </CratePool>
)
}

export default MausoleumCrate
