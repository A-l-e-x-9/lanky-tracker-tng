import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useBeanDirt } from '@renderer/hooks/forest'
import ForestCheck from '../check'

const BeanstalkDirt: React.FC = () => {
const canDo = useBeanDirt()
return (
  <RainbowCoinPool>
      <ForestCheck
        id={5070}
        checkType="Rainbow Coin"
        name="Dirt in front of The Bean's patch"
        region="Forest Area 2"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </RainbowCoinPool>
)
}

export default BeanstalkDirt
