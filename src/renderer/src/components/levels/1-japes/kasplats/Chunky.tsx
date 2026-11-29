import KasplatPool from '@renderer/components/pools/Kasplats'
import { useChunkyKasplat } from '@renderer/hooks/japes'
import JapesCheck from '../check'

const ChunkyKasplat: React.FC = () => {
  const under = useChunkyKasplat()
  return (
    <KasplatPool>
        <JapesCheck
          id={1054}
          checkType="Kasplat"
          name="Kasplat in Chunky's Cave"
          region="Japes Caves and Mines"
          canGetLogic={under.in}
          canGetBreak={under.out}
        />
    </KasplatPool>
  )
}

export default ChunkyKasplat
