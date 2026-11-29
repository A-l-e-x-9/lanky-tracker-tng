import FairyPool from '@renderer/components/pools/Fairies'
import { usePaintingFairy } from '@renderer/hooks/japes'
import JapesCheck from '../check'

const PaintingFairy: React.FC = () => {
  const painting = usePaintingFairy()
  return (
    <FairyPool>
        <JapesCheck
          id={1081}
          checkType="Fairy"
          name="Fairy in the Painting Room"
          region="Japes Caves and Mines"
          canGetLogic={painting}
        />
    </FairyPool>
  )
}

export default PaintingFairy
