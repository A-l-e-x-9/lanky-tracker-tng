import CratePool from '@renderer/components/pools/Crates'
import { useForestOwl } from '@renderer/hooks/forest'
import ForestCheck from '../check'

const OwlCrate: React.FC = () => {
const canDo = useForestOwl()
return (
  <CratePool>
      <ForestCheck
        id={5061}
        checkType="Melon Crate"
        name="Melon Crate in grass near big tree"
        region="Forest Area 4"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </CratePool>
)
}

export default OwlCrate
