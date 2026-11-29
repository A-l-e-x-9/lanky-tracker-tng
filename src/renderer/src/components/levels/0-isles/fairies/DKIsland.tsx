import IslesCheck from '../check'
import FairyPool from '@renderer/components/pools/Fairies'
import { useShuffleFairies } from '@renderer/hooks/settings'
import { useGeneralFairy, useIslesUpper } from '@renderer/hooks/isles'
import { useClimbing, useCamera } from '@renderer/hooks/kongs'

const Shuffled: React.FC = () => {
  const isBreathing = useGeneralFairy()
  const canReachAztecLobby = useIslesUpper()
  const hasClimbing = useClimbing()
  const hasCam = useCamera()
    return (
    <FairyPool>
      <IslesCheck
        id={40004}
        checkType="Fairy"
        name="Shuffled Fairy: Aztec Roof"
        region="DK Island"
        canGetLogic={canReachAztecLobby.in && hasCam}
        canGetBreak={canReachAztecLobby.out && hasCam}
      />
      <IslesCheck
        id={40015}
        checkType="Fairy"
        name="Shuffled Fairy: At the exit to DK's Treehouse area"
        region="DK Island"
        canGetLogic={isBreathing}
      />
      <IslesCheck
        id={40016}
        checkType="Fairy"
        name="Shuffled Fairy: 'Hidden mountain' in between Training Grounds and Cranky's"
        region="DK Island"
        canGetLogic={hasClimbing && hasCam}
        canGetBreak={isBreathing}
      />
      <IslesCheck
        id={40017}
        checkType="Fairy"
        name="Shuffled Fairy: Looking out the windows in DK's Treehouse"
        region="DK Island"
        canGetLogic={hasClimbing && hasCam}
      />
    </FairyPool>
    )
}

const DKIslandFairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default DKIslandFairies
