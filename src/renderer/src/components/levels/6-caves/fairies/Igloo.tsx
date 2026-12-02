import FairyPool from '@renderer/components/pools/Fairies'
import { useIglooFairy } from '@renderer/hooks/caves'
import CavesCheck from '../check'

const IglooFairy: React.FC = () => {
const canDo = useIglooFairy()
return (
  <FairyPool>
      <CavesCheck
        id={6080}
        checkType="Fairy"
        name="Fairy in Tiny's 5-Door Igloo"
        region="Caves Igloo"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </FairyPool>
)
}

export default IglooFairy
