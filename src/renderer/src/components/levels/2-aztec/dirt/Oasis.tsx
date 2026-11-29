import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useGeneralDirt, useAztecFront, useQuicksandPortal } from '@renderer/hooks/aztec'
import AztecCheck from '../check'

const OasisDirt: React.FC = () => {
  const thing = useGeneralDirt()
  const canReachOasis = useAztecFront()
  const qsPortal = useQuicksandPortal()
  return (
    <RainbowCoinPool>
        <AztecCheck
          id={2070}
          checkType="Rainbow Coin"
          name="Oasis Dirt"
          region="Aztec Main Area"
          canGetLogic={thing.in && (canReachOasis.in || qsPortal.in)}
          canGetBreak={thing.out && (canReachOasis.out || qsPortal.out)}
        />
    </RainbowCoinPool>
  )
}

export default OasisDirt
