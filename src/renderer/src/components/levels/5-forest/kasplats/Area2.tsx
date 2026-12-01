import KasplatPool from '@renderer/components/pools/Kasplats'
import { useForestBean } from '@renderer/hooks/forest'
import { useShuffleKasplats } from '@renderer/hooks/settings'
import ForestCheck from '../check'

const Shuffled: React.FC = () => {
const canPlantTheBean = useForestBean()
  return (
    <KasplatPool>
      <ForestCheck
        id={55006}
        checkType="Kasplat"
        name="Shuffled Kasplat: Trying to plant The Bean™"
        region="Forest Area 2"
        canGetLogic={canPlantTheBean.in}
        canGetBreak={canPlantTheBean.out}
      />
    </KasplatPool>
  )
}

const Area2Kasplats: React.FC = () => (useShuffleKasplats() ? <Shuffled /> : null)
export default Area2Kasplats
