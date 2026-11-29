import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useTempleDirt } from '@renderer/hooks/aztec'
import AztecCheck from '../check'

const TempleDirt: React.FC = () => {
  const door = useTempleDirt()
  return (
    <RainbowCoinPool>
        <AztecCheck
          id={2071}
          checkType="Rainbow Coin"
          name="Dirt Patch in Chunky's Room"
          region="5 Door Temple"
          canGetLogic={door.in}
          canGetBreak={door.out}
        />
    </RainbowCoinPool>
  )
}

export default TempleDirt
