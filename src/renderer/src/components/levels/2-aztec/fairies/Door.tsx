import FairyPool from '@renderer/components/pools/Fairies'
import { useTinyFairy } from '@renderer/hooks/aztec'
import AztecCheck from '../check'

const DoorFairy: React.FC = () => {
  const door = useTinyFairy()
  return (
    <FairyPool>
        <AztecCheck
          id={2081}
          checkType="Fairy"
          name="Fairy in Tiny's 5-Door Temple"
          region="5 Door Temple"
          canGetLogic={door.in}
          canGetBreak={door.out}
        />
    </FairyPool>
  )
}

export default DoorFairy
