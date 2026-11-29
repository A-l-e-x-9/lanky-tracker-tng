import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { usePaintingDirt } from '@renderer/hooks/japes'
import JapesCheck from '../check'

const PaintingHillDirt: React.FC = () => {
  const dirt = usePaintingDirt()
  return (
    <RainbowCoinPool>
        <JapesCheck
          id={1070}
          checkType="Rainbow Coin"
          name="Dirt in front of Lanky's Painting Room"
          region="Japes Hillside"
          canGetLogic={dirt.in}
          canGetBreak={dirt.out}
        />
    </RainbowCoinPool>
  )
}

export default PaintingHillDirt
