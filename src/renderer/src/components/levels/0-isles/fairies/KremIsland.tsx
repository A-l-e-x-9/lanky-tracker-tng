import IslesCheck from '../check'
import FairyPool from '@renderer/components/pools/Fairies'
import { useShuffleFairies } from '@renderer/hooks/settings'
import { useGeneralFairy, useIslesKremAscent, useKremFairy, useIslesFungiIsland, useIslesRocket } from '@renderer/hooks/isles'
import { useCamera, useRocket } from '@renderer/hooks/kongs'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralFairy()
const canReachFactoryLobby = useIslesKremAscent()
const vanillaFairy2 = useKremFairy()
const hasCam = useCamera()
const canReachForestLobby = useIslesFungiIsland()
const canUseJetbarrel = useIslesRocket()
const hasJetbarrel = useRocket()
  return (
    <FairyPool>
      <IslesCheck
        id={40001}
        checkType="Fairy"
        name="Shuffled Fairy: Vanilla Location #2 (top of K. Rool's Island)"
        region="K. Rool's Island"
        canGetLogic={vanillaFairy2}
      />
      <IslesCheck
        id={40007}
        checkType="Fairy"
        name="Shuffled Fairy: Near Factory Lobby entrance"
        region="K. Rool's Island"
        canGetLogic={canReachFactoryLobby && hasCam}
      />
      <IslesCheck
        id={40008}
        checkType="Fairy"
        name="Shuffled Fairy: Over K. Lumsy's Island"
        region="K. Rool's Island"
        canGetLogic={canReachForestLobby && canUseJetbarrel && hasJetbarrel && hasCam}
        canGetBreak={isBreathing}
      />
      <IslesCheck
        id={40009}
        checkType="Fairy"
        name="Shuffled Fairy: Bottom of K. Rool's Island"
        region="K. Rool's Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={40014}
        checkType="Fairy"
        name="Shuffled Fairy: In Snide's room"
        region="K. Rool's Island"
        canGetLogic={canReachFactoryLobby && hasCam}
      />
    </FairyPool>
  )
}

const KremIslandFairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default KremIslandFairies
