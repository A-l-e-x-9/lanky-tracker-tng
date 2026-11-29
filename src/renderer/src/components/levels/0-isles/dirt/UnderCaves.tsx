import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useUnderCaveDirt } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const UnderCaves: React.FC = () => {
  const dirt = useUnderCaveDirt()
  return (
    <RainbowCoinPool>
        <IslesCheck
          id={73}
          checkType="Rainbow Coin"
          name="Dirt Under Caves Lobby"
          region="DK Island"
          canGetLogic={dirt.in}
          canGetBreak={dirt.out}
        />
    </RainbowCoinPool>
  )
}

export default UnderCaves
