import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useGeneralDirt } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const TrainingRear: React.FC = () => {
  const dirt = useGeneralDirt()
  return (
    <RainbowCoinPool>
        <IslesCheck
          id={70}
          checkType="Rainbow Coin"
          name="Dirt Near Cranky's"
          region="DK Island"
          canGetLogic={dirt}
        />
    </RainbowCoinPool>
  )
}

export default TrainingRear
