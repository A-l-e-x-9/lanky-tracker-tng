import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useFactoryDirt } from '@renderer/hooks/factory'
import FactoryCheck from '../check'

const DarkRoomDirt: React.FC = () => {
const canDo = useFactoryDirt()
return (
  <RainbowCoinPool>
      <FactoryCheck
        id={3070}
        checkType="Rainbow Coin"
        name="Dark Room Dirt"
        region="Storage and Arcade Area"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </RainbowCoinPool>
)
}

export default DarkRoomDirt
