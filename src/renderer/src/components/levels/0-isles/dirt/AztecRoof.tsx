import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useAztecDirt } from '@renderer/hooks/isles'
import IslesCheck from '../check'

/**
 * The standard dirt location on top of the Aztec roof.
 * @returns The dirt check element if it is necessary.
 */
const AztecRoof: React.FC = () => {
  const dirt = useAztecDirt()

  return (
    <RainbowCoinPool>
        <IslesCheck
          id={74}
          checkType="Rainbow Coin"
          name="Aztec Lobby Roof Dirt"
          region="DK Island"
          canGetLogic={dirt.in}
          canGetBreak={dirt.out}
        />
    </RainbowCoinPool>
  )
}

export default AztecRoof
