import CratePool from '@renderer/components/pools/Crates'
import { useGeneralTest } from '@renderer/hooks/factory'
import FactoryCheck from '../check'

const FunkyCrate: React.FC = () => {
const canDo = useGeneralTest()
return (
  <CratePool>
      <FactoryCheck
        id={3061}
        checkType="Melon Crate"
        name="Crate Near Funky's"
        region="Testing Room"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </CratePool>
)
}

export default FunkyCrate
