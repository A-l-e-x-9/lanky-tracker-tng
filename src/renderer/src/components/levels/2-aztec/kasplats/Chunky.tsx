import KasplatPool from '@renderer/components/pools/Kasplats'
import { useChunkyKasplat } from '@renderer/hooks/aztec'
import AztecCheck from '../check'

const ChunkyKasplat: React.FC = () => {
  const chunky = useChunkyKasplat()
  return (
    <KasplatPool>
        <AztecCheck
          id={2054}
          checkType="Kasplat"
          name="Kasplat in Chunky's 5-Door Temple Room"
          region="5 Door Temple"
          canGetLogic={chunky.in}
          canGetBreak={chunky.out}
        />
    </KasplatPool>
  )
}

export default ChunkyKasplat
