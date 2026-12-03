import FairyPool from '@renderer/components/pools/Fairies'
import { useHelmDoors, useHelmEnter, useHelmMachine, useEOHDoor1, useEOHDoor2 } from '@renderer/hooks/helm'
import { useShuffleFairies } from '@renderer/hooks/settings'
import { useCamera, useStand, useRocket } from '@renderer/hooks/kongs'
import HelmCheck from '../check'

const Shuffled: React.FC = () => {
  const hasCam = useCamera()
  const hasOStand = useStand()
  const canEnterHelm = useHelmEnter()
  const canReachEndOfHelm = useHelmDoors()
  const canGetPastDoor1 = useEOHDoor1()
  const canGetPastDoor2 = useEOHDoor2()
  const canReachBlastOMatic = useHelmMachine()
  const hasJetbarrel = useRocket()
  return (
    <FairyPool>
      <HelmCheck
        id={48000}
        checkType="Fairy"
        name="Shuffled Fairy: Vanilla Location #1 (Key 8 room)"
        region="Hideout Helm"
        canGetLogic={canReachEndOfHelm.in && canGetPastDoor1.in && canGetPastDoor2.in && hasCam}
        canGetBreak={canReachEndOfHelm.out && canGetPastDoor1.out && hasCam}
      />
      <HelmCheck
        id={48001}
        checkType="Fairy"
        name="Shuffled Fairy: Vanilla Location #2 (also Key 8 room)"
        region="Hideout Helm"
        canGetLogic={canReachEndOfHelm.in && canGetPastDoor1.in && canGetPastDoor2.in && hasCam}
        canGetBreak={canReachEndOfHelm.out && canGetPastDoor1.out && hasCam}
      />
      <HelmCheck
        id={48002}
        checkType="Fairy"
        name="Shuffled Fairy: To the Pineapple Switch"
        region="Hideout Helm"
        canGetLogic={canEnterHelm && hasOStand && hasCam}
        canGetBreak={canEnterHelm && hasCam}
      />
      <HelmCheck
        id={48003}
        checkType="Fairy"
        name="Shuffled Fairy: Under Chunky's machine room"
        region="Hideout Helm"
        canGetLogic={canReachBlastOMatic.in && hasCam}
        canGetBreak={canReachBlastOMatic.out && hasCam}
      />
      <HelmCheck
        id={48004}
        checkType="Fairy"
        name="Shuffled Fairy: Above the Blast-O-Matic itself"
        region="Hideout Helm"
        canGetLogic={canReachBlastOMatic.in && hasJetbarrel && hasCam}
        canGetBreak={canReachBlastOMatic.out && hasJetbarrel && hasCam}
      />
      <HelmCheck
        id={48005}
        checkType="Fairy"
        name="Shuffled Fairy: In the Nav Room"
        region="Hideout Helm"
        canGetLogic={canReachEndOfHelm.in && hasCam}
        canGetBreak={canReachEndOfHelm.out && hasCam}
      />
    </FairyPool>
  )
}

const ShuffledFairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default ShuffledFairies
