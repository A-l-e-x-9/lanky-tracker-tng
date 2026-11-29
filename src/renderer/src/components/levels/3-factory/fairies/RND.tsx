import FairyPool from '@renderer/components/pools/Fairies'
import { useShuffleFairies, useBananaportAll } from '@renderer/hooks/settings'
import FactoryCheck from '../check'
import { useFactoryTesting } from '@renderer/hooks/factory'
import { useCamera, useClimbing, useGuitar, usePunch, useTriangle, useHighGrab } from '@renderer/hooks/kongs'

const Shuffled: React.FC = () => {
  const hasCam = useCamera()
  const canDoTesting = useFactoryTesting()
  const hasClimbing = useClimbing()
  const hasBananaports = useBananaportAll()
  const hasGuitar = useGuitar()
  const hasPrimatePunch = usePunch()
  const hasTriangle = useTriangle()
  const highGrab = useHighGrab()
  return (
    <FairyPool>
      <FactoryCheck
        id={43014}
        checkType="Fairy"
        name="Shuffled Fairy: In Diddy's Pincode Room"
        region="R&D Room"
        canGetLogic={canDoTesting.in && hasCam && (hasClimbing || hasBananaports) && hasGuitar}
        canGetBreak={canDoTesting.out && hasCam && (hasClimbing || hasBananaports) && hasGuitar}
      />
      <FactoryCheck
        id={43015}
        checkType="Fairy"
        name="Shuffled Fairy: Tunnel to Tiny's Car Race"
        region="R&D Room"
        canGetLogic={canDoTesting.in && hasCam && (hasClimbing || hasBananaports)}
        canGetBreak={canDoTesting.out && hasCam && (hasClimbing || hasBananaports)}
      />
      <FactoryCheck
        id={43016}
        checkType="Fairy"
        name="Shuffled Fairy: In Chunky's Toy Monster Room"
        region="R&D Room"
        canGetLogic={canDoTesting.in && hasCam && (hasClimbing || hasBananaports) && hasPrimatePunch && hasTriangle}
        canGetBreak={canDoTesting.out && hasCam && (hasClimbing || hasBananaports) && highGrab && hasPrimatePunch && hasTriangle}
      />
      <FactoryCheck
        id={43017}
        checkType="Fairy"
        name="Shuffled Fairy: At the chute to the Storage Room"
        region="R&D Room"
        canGetLogic={canDoTesting.in && hasCam && (hasClimbing || hasBananaports)}
        canGetBreak={canDoTesting.out && hasCam && (hasClimbing || hasBananaports)}
      />
    </FairyPool>
  )
}

const RNDFairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default RNDFairies
