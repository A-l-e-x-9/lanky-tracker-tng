import FairyPool from '@renderer/components/pools/Fairies'
import { useGeneralFairy, useTreeFairy } from '@renderer/hooks/castle'
import { useShuffleFairies } from '@renderer/hooks/settings'
import { useRocket } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
  const isBreathing = useGeneralFairy()
  const vanillaFairy1 = useTreeFairy()
  const hasJetbarrel = useRocket()
  return (
    <FairyPool>
      <CastleCheck
        id={47000}
        checkType="Fairy"
        name="Shuffled Fairy: Vanilla Location #1 (DK's tree Banana)"
        region="Creepy Castle Main"
        canGetLogic={vanillaFairy1.in}
        canGetBreak={vanillaFairy1.out}
      />
      <CastleCheck
        id={47002}
        checkType="Fairy"
        name="Shuffled Fairy: At vanilla level start"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={47003}
        checkType="Fairy"
        name="Shuffled Fairy: At the tree"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={47004}
        checkType="Fairy"
        name="Shuffled Fairy: Over the moat"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={47005}
        checkType="Fairy"
        name="Shuffled Fairy: Locked out of DK's library"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={47006}
        checkType="Fairy"
        name="Shuffled Fairy: Trying to dump her Blueprints"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={47007}
        checkType="Fairy"
        name="Shuffled Fairy: Top of the Wind Tunnel"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && hasJetbarrel}
        canGetBreak={isBreathing.out}
      />
    </FairyPool>
  )
}

const MainFairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default MainFairies
