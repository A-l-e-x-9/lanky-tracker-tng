import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useIslandDirt } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const CabinIsleDirt: React.FC = () => (
  <RainbowCoinPool>
      <IslesCheck
        id={75}
        checkType="Rainbow Coin"
        name="Dirt Patch on Forest Lobby Island"
        region="Outer Isles"
        canGetLogic={useIslandDirt()}
      />
  </RainbowCoinPool>
)

export default CabinIsleDirt
