import FairyPool from '@renderer/components/pools/Fairies'
import { useGeneralFairy, useIglooFairy, useChunkyIglooGb, useCavesIgloo } from '@renderer/hooks/caves'
import { useShuffleFairies } from '@renderer/hooks/settings'
import { useCamera, useGuitar } from '@renderer/hooks/kongs'
import CavesCheck from '../check'

const Shuffled: React.FC = () => {
  const hasCam = useCamera()
  const isBreathing = useGeneralFairy()
  const vanillaFairy2 = useIglooFairy()
  const spearAndMagicHelmet = useChunkyIglooGb()
  const canReachIgloo = useCavesIgloo()
  const hasGuitar = useGuitar()
  return (
    <FairyPool>
      <CavesCheck
        id={46001}
        checkType="Fairy"
        name="Shuffled Fairy: Vanilla Location #2 (Tiny's 5DI room)"
        region="Caves Igloo"
        canGetLogic={vanillaFairy2.in}
        canGetBreak={vanillaFairy2.out}
      />
      <CavesCheck
        id={46009}
        checkType="Fairy"
        name="Shuffled Fairy: Over the 5-Door Igloo"
        region="Caves Igloo"
        canGetLogic={isBreathing.in}
        canGetBreak={isBreathing.out}
      />
      <CavesCheck
        id={46016}
        checkType="Fairy"
        name="Shuffled Fairy: Twying to KILL THE WABBIT again"
        region="Caves Igloo"
        canGetLogic={spearAndMagicHelmet.in && hasCam}
        canGetBreak={spearAndMagicHelmet.out && hasCam}
      />
      <CavesCheck
        id={46017}
        checkType="Fairy"
        name="Shuffled Fairy: Fretting over Diddy's barrel puzzle"
        region="Caves Igloo"
        canGetLogic={canReachIgloo.in && hasGuitar && hasCam}
        canGetBreak={canReachIgloo.out && hasGuitar && hasCam}
      />
      <CavesCheck
        id={46018}
        checkType="Fairy"
        name="Shuffled Fairy: Over DK's ice wall maze"
        region="Caves Igloo"
        canGetLogic={canReachIgloo.in && hasGuitar && hasCam}
        canGetBreak={canReachIgloo.out && hasGuitar && hasCam}
      />
    </FairyPool>
  )
}

const IglooFairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default IglooFairies
