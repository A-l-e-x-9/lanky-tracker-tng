import FairyPool from '@renderer/components/pools/Fairies'
import { useRambiFairy } from '@renderer/hooks/japes'
import JapesCheck from '../check'

const RambiFairy: React.FC = () => {
const canDo = useRambiFairy()
return (
  <FairyPool>
      <JapesCheck
        id={1080}
        checkType="Fairy"
        name="Fairy at Pool in Rambi's Area"
        region="Stormy Area"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </FairyPool>
)
}

export default RambiFairy
