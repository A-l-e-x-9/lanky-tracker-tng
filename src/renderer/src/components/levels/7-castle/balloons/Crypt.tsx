import BalloonPool from '@renderer/components/pools/Balloons'
import { useGeneralThing, useOpenCrypt, useDKCryptPortal, useCryptOutsidePortal, useDiddyCryptGb, useMausoleumPortal } from '@renderer/hooks/castle'
import { useClimbing, useCoconut, usePeanut, useGrape, useFeather, useCharge, useSprint, useDk } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const CryptBalloons: React.FC = () => {
const isBreathing = useGeneralThing()
const hasClimbing = useClimbing()
const hasCoconuts = useCoconut()
const hasPeanuts = usePeanut()
const hasGrapes = useGrape()
const hasFeathers = useFeather()
const cryptPreOpened = useOpenCrypt()
const DKPortal = useDKCryptPortal()
const DKPortal2 = useCryptOutsidePortal()
const DKPortal3 = useMausoleumPortal()
const canReachDiddyCrypt = useDiddyCryptGb()
const hasCharge = useCharge()
const hasSprint = useSprint()
const hasDK = useDk()
  return (
    <BalloonPool>
      <CastleCheck
        id={76900}
        checkType="Balloon"
        name="DK's balloon in front of his minecart entrance"
        region="Castle Crypt"
        canGetLogic={((isBreathing.in && hasClimbing) || DKPortal2) && (hasCoconuts || cryptPreOpened || DKPortal) && hasCoconuts}
        canGetBreak={isBreathing.out && (hasCoconuts || cryptPreOpened || DKPortal) && hasCoconuts}
      />
      <CastleCheck
        id={76903}
        checkType="Balloon"
        name="Diddy's balloon in a coffin"
        region="Castle Crypt"
        canGetLogic={canReachDiddyCrypt.in && hasCharge && hasPeanuts && hasClimbing}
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
        canGetLogic={((isBreathing.in && hasClimbing) || DKPortal2) && (hasFeathers || hasGrapes || cryptPreOpened || DKPortal3) && hasSprint && hasGrapes}
        canGetBreak={isBreathing.out && (hasFeathers || hasGrapes || cryptPreOpened || DKPortal3) && (hasSprint || hasDK) && hasGrapes}
      />
      <CastleCheck
        id={76911}
        checkType="Balloon"
        name="Tiny's balloon near Funky's"
        region="Castle Crypt"
        canGetLogic={isBreathing.in && hasFeathers && hasClimbing}
        canGetBreak={isBreathing.out && hasFeathers}
      />
    </BalloonPool>
  )
}

export default CryptBalloons
