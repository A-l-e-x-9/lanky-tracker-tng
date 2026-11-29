import FairyPool from '@renderer/components/pools/Fairies'
import { useDartFairy } from '@renderer/hooks/factory'
import FactoryCheck from '../check'

const FunkyFairy: React.FC = () => (
  <FairyPool>
      <FactoryCheck
        id={3081}
        checkType="Fairy"
        name="Fairy from the Dartboard GB, at Funky's"
        region="Testing Room"
        canGetLogic={useDartFairy()}
      />
  </FairyPool>
)

export default FunkyFairy
