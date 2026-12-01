import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import VanillaDirt from '@renderer/components/pools/VanillaDirt'
import ForestCheck from '../check'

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
