import CratePool from '@renderer/components/pools/Crates'
import { useMtnCrate } from '@renderer/hooks/japes'
import JapesCheck from '../check'

const MountainCrate: React.FC = () => {
const canDo = useMtnCrate()
return (
  <CratePool>
      <JapesCheck
        id={1060}
        checkType="Melon Crate"
        name="Melon Crate Behind the Mountain"
        region="Japes Hillside"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </CratePool>
)
}

export default MountainCrate
