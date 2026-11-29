import CratePool from '@renderer/components/pools/Crates'
import { useRambiCrate } from '@renderer/hooks/japes'
import JapesCheck from '../check'

const RambiCrate: React.FC = () => {
const canDo = useRambiCrate()
return (
  <CratePool>
      <JapesCheck
        id={1061}
        checkType="Melon Crate"
        name="Melon Crate in Rambi's Cave"
        region="Stormy Area"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </CratePool>
)
}

export default RambiCrate
