import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useHoardDirt } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const Hoard: React.FC = () => (
  <RainbowCoinPool>
      <IslesCheck
        id={71}
        checkType="Rainbow Coin"
        name="Dirt Inside Banana Hoard"
        region="DK Island"
        canGetLogic={useHoardDirt()}
      />
  </RainbowCoinPool>
)

export default Hoard
