import FairyPool from '@renderer/components/pools/Fairies'
import { useGeneralFairy } from '@renderer/hooks/castle'
import { useShuffleFairies } from '@renderer/hooks/settings'
import { useClimbing } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
  const isBreathing = useGeneralFairy()
  const hasClimbing = useClimbing()
  return (
    <FairyPool>
      <CastleCheck
        id={47011}
        checkType="Fairy"
        name="Shuffled Fairy: Over the Mausoleum"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={47012}
        checkType="Fairy"
        name="Beloved Tomboyish Shuffled Fairy, New (what a) Funky Mode"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
      <CastleCheck
        id={47013}
        checkType="Fairy"
        name="Shuffled Fairy: Over the Crypt entrance"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasClimbing}
        canGetBreak={isBreathing.out}
      />
    </FairyPool>
  )
}

const CryptFairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default CryptFairies
