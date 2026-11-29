import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useLighthouseDirt } from '@renderer/hooks/galleon'
import GalleonCheck from '../check'

const VanillaLighthouseDirt: React.FC = () => {
  const dirt = useLighthouseDirt()
  return (
    <RainbowCoinPool>
        <GalleonCheck
          id={4070}
          checkType="Rainbow Coin"
          name="Dirt in the Lighthouse"
          region="Lighthouse Area"
          canGetLogic={dirt.in}
          canGetBreak={dirt.out}
        />
    </RainbowCoinPool>
  )
}

export default VanillaLighthouseDirt
