import FairyPool from '@renderer/components/pools/Fairies'
import { useCabinFairy } from '@renderer/hooks/caves'
import CavesCheck from '../check'

const CabinFairy: React.FC = () => {
  const cabin = useCabinFairy()
  return (
    <FairyPool>
        <CavesCheck
          id={6081}
          checkType="Fairy"
          name="Diddy Upper Cabin Fairy"
          region="Caves Cabins"
          canGetLogic={cabin.in}
          canGetBreak={cabin.out}
        />
    </FairyPool>
  )
}

export default CabinFairy
