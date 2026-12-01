import CratePool from '@renderer/components/pools/Crates'
import { useGeneralThing } from '@renderer/hooks/forest'
import ForestCheck from '../check'

const RaftersCrate: React.FC = () => {
const canDo = useGeneralThing()
return (
  <CratePool>
      <ForestCheck
        id={5060}
        checkType="Melon Crate"
        name="Melon Crate behind Diddy's dark rafter barn"
        region="Forest Area 1"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </CratePool>
)
}

export default RaftersCrate
