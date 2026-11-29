import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useGeneralDirt } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const PrisonDirt: React.FC = () => {
  const dirt = useGeneralDirt()
  return (
    <RainbowCoinPool>
        <IslesCheck
          id={72}
          checkType="Rainbow Coin"
          name="Dirt in K. Lumsy's Prison"
          region="K. Rool's Island"
          canGetLogic={dirt}
        />
    </RainbowCoinPool>
  )
}

export default PrisonDirt
