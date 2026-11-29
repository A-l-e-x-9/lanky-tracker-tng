import CratePool from '@renderer/components/pools/Crates'
import { useGeneralThing } from '@renderer/hooks/factory'
import FactoryCheck from '../check'

const CandyCrate: React.FC = () => {
const canDo = useGeneralThing()
return (
  <CratePool>
      <FactoryCheck
        id={3060}
        checkType="Melon Crate"
        name="Melon Crate in front of Candy"
        region="Storage and Arcade Area"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </CratePool>
)
}

export default CandyCrate
