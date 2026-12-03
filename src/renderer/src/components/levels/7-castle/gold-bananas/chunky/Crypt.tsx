import GBPool from '@renderer/components/pools/GB'
import { useChunkyCryptGb } from '@renderer/hooks/castle'
import CastleCheck from '../../check'

const ChunkyCrypt: React.FC = () => {
const canDoCheck = useChunkyCryptGb()
return (
<GBPool>
  <CastleCheck
    id={7043}
    checkType="Bonus Barrel"
    name="Chunky's Crypt Bonus Barrel"
    region="Castle Crypt"
    canGetLogic={canDoCheck.in}
    canGetBreak={canDoCheck.out}
  />
  </GBPool>
)
}

export default ChunkyCrypt
