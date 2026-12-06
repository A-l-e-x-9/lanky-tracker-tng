import ArenaPool from '@renderer/components/pools/Arenas'
import { useGeneralThing, useOpenCrypt } from '@renderer/hooks/castle'
import { useShuffledArenas } from '@renderer/hooks/settings'
import { useClimbing, useDk, useCoconut, usePeanut, usePineapple, useGrape, useFeather, useSprint } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
const isBreathing = useGeneralThing()
const hasClimbing = useClimbing()
const hasDK = useDk()
const hasCoconuts = useCoconut()
const hasPeanuts = usePeanut()
const hasPineapples = usePineapple()
const cryptPreOpened = useOpenCrypt()
const hasGrapes = useGrape()
const hasFeathers = useFeather()
const hasSprint = useSprint()
  return (
    <ArenaPool>
      <CastleCheck
        id={76900}
        checkType="Balloon"
        name="DK's balloon in front of his minecart entrance"
        region="Castle Crypt"
        canGetLogic={canReachDKCrypt.in && hasCoconuts}
        canGetBreak={canReachDKCrypt.out && hasCoconuts}
      />
      <CastleCheck
        id={76903}
        checkType="Balloon"
        name="Diddy's balloon in a coffin"
        region="Castle Crypt"
        canGetLogic={canReachDiddyCrypt.in && hasCharge && hasPeanuts}
        canGetBreak={canReachDiddyCrypt.out && hasCharge && hasPeanuts}
      />
      <CastleCheck
        id={76905}
        checkType="Balloon"
        name="Diddy's balloon over the Crypt's entrance"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasPeanuts && hasClimbing}
        canGetBreak={isBreathing.out && hasPeanuts}
      />
      <CastleCheck
        id={76907}
        checkType="Balloon"
        name="Lanky's balloon in his Mausoleum room"
        region="Castle Crypt"
        canGetLogic={canReachLankyMauso.in && hasGrapes}
        canGetBreak={canReachLankyMauso.out && hasGrapes}
      />
      <CastleCheck
        id={76911}
        checkType="Balloon"
        name="Tiny's balloon near Funky's"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasFeathers && hasClimbing}
        canGetBreak={isBreathing.out && hasFeathers}
      />
    </ArenaPool>
  )
}

const CryptArenas: React.FC = () => (useShuffledArenas() ? <Shuffled /> : null)
export default CryptArenas
