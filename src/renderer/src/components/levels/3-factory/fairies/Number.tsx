import FairyPool from '@renderer/components/pools/Fairies'
import { useNumberFairy } from '@renderer/hooks/factory'
import FactoryCheck from '../check'

const NumberFairy: React.FC = () => {
const canDo = useNumberFairy()
return (
  <FairyPool>
      <FactoryCheck
        id={3080}
        checkType="Fairy"
        name="That jumpy fairy at tunnel to DK's number game"
        region="Testing Room"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </FairyPool>
)
}

export default NumberFairy
