import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useGeneralDirt } from '@renderer/hooks/forest'
import { useShuffleDirt } from '@renderer/hooks/settings'
import ForestCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralDirt()
  return (
    <RainbowCoinPool>
      <ForestCheck
        id={35004}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Behind the clock"
        region="Forest Central Area"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35005}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: In front of the clock"
        region="Forest Central Area"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35006}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the blue tunnel to Area 1"
        region="Forest Central Area"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35044}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 1, central area"
        region="Forest Central Area"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35046}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 2, central area"
        region="Forest Central Area"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35048}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 3, central area"
        region="Forest Central Area"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <ForestCheck
        id={35050}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 4, central area"
        region="Forest Central Area"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
    </RainbowCoinPool>
  )
}

const CentralDirt: React.FC = () => (useShuffleDirt() ? <Shuffled /> : null)
export default CentralDirt
