import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import CentralDirt from './Central'
import Area1Dirt from './Area1'
import Area2Dirt from './Area2'
import Area3Dirt from './Area3'
import MushInteriorDirt from './Area3Inside'
import Area4Dirt from './Area4'

const ShuffledDirt: React.FC = () => {
  return (
    <RainbowCoinPool>
      <CentralDirt />
      <Area1Dirt />
      <Area2Dirt />
      <Area3Dirt />
      <MushInteriorDirt />
      <Area4Dirt />
    </RainbowCoinPool>
  )
}

export default ShuffledDirt
