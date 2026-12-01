import GBPool from '@renderer/components/pools/GB'
import { useChunkyFaceGb } from '@renderer/hooks/forest'
import ForestCheck from '../../check'

const ChunkyFace: React.FC = () => {
const canDo = useChunkyFaceGb()
return (
<GBPool>
  <ForestCheck
    id={5041}
    checkType="Golden Banana"
    name="Chunky's Face Puzzle"
    region="Inside the Giant Mushroom"
    canGetLogic={canDo.in}
    canGetBreak={canDo.out}
  />
  </GBPool>
)
}

export default ChunkyFace
