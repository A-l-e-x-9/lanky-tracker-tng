import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useGeneralDirt } from '@renderer/hooks/castle'
import CastleCheck from '../check'

const TopFloorDirt: React.FC = () => {
const canDo = useGeneralDirt()
return (
  <RainbowCoinPool>
      <CastleCheck
        id={7070}
        checkType="Rainbow Coin"
        name="Dirt Behind Snide's"
        region="Creepy Castle Main"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </RainbowCoinPool>
)
}

export default TopFloorDirt
