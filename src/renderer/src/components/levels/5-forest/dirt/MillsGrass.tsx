import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import ForestCheck from '../check'
import { useGeneralDirt } from '@renderer/hooks/forest'

const MillsGrassDirt: React.FC = () => {
const canDo = useGeneralDirt()
return (
  <RainbowCoinPool>
      <ForestCheck
        id={5071}
        checkType="Rainbow Coin"
        name="The infamous Mills Grass dirt patch!"
        region="Forest Area 1"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </RainbowCoinPool>
)
}

export default MillsGrassDirt
