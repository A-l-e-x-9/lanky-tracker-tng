import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useKoshaDirt } from '@renderer/hooks/caves'
import CavesCheck from '../check'

const KoshaDirt: React.FC = () => {
  const dirt = useKoshaDirt()
  return (
    <RainbowCoinPool>
        <CavesCheck
          id={6070}
          checkType="Rainbow Coin"
          name="The Giant Kosha's Dirt"
          region="Caves Igloo"
          canGetLogic={dirt.in}
          canGetBreak={dirt.out}
        />
    </RainbowCoinPool>
  )
}

export default KoshaDirt
