import FairyPool from '@renderer/components/pools/Fairies'
import { useShuffleFairies } from '@renderer/hooks/settings'
import FactoryCheck from '../check'
import { useGeneralFairy, useFactoryProductionEnabled, useFactoryProductionTop, useDkProdGb } from '@renderer/hooks/factory'
import { useCamera, useClimbing } from '@renderer/hooks/kongs'

const Shuffled: React.FC = () => {
  const hasCam = useCamera()
  const hasClimbing = useClimbing()
  const isBreathing = useGeneralFairy()
  const prodRoomOn = useFactoryProductionEnabled()
  const prodRoomTop = useFactoryProductionTop()
  const crusher = useDkProdGb()
  return (
    <FairyPool>
      <FactoryCheck
        id={43003}
        checkType="Fairy"
        name="Shuffled Fairy: Down the pole to the Prod Room"
        region="Prod Room"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <FactoryCheck
        id={43004}
        checkType="Fairy"
        name="Shuffled Fairy: Bottom of Prod Room"
        region="Prod Room"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <FactoryCheck
        id={43005}
        checkType="Fairy"
        name="Shuffled Fairy: Middle of Prod Room"
        region="Prod Room"
        canGetLogic={prodRoomOn.in && hasClimbing && hasCam}
        canGetBreak={prodRoomOn.out && hasCam}
      />
      <FactoryCheck
        id={43006}
        checkType="Fairy"
        name="Shuffled Fairy: Top of Prod Room"
        region="Prod Room"
        canGetLogic={prodRoomTop.in && hasCam}
        canGetBreak={prodRoomTop.out && hasCam}
      />
      <FactoryCheck
        id={43019}
        checkType="Fairy"
        name="Shuffled Fairy: In the Crusher"
        region="Prod Room"
        canGetLogic={crusher.in && hasCam}
        canGetBreak={crusher.out && hasCam}
      />
    </FairyPool>
  )
}

const ProdRoomFairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default ProdRoomFairies
