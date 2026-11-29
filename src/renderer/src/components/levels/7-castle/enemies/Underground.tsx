import DropPool from '@renderer/components/pools/Drops'
import { usePlayCastle, useOpenCrypt, useCryptOutsidePortal } from '@renderer/hooks/castle'
import { useDefeatZinger, useDefeatToughEnemy } from '@renderer/hooks/enemies'
import {
  useAnyKong,
  useCharge,
  useCoconut,
  useFeather,
  useGrape,
  usePeanut,
  usePineapple,
  useSlam,
  useClimbing,
  useChunky
} from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const UndergroundEnemies: React.FC = () => {
  const inStage = usePlayCastle()
  const anyKong = useAnyKong()
  const kosha = useDefeatToughEnemy()
  const bat = useDefeatZinger()
  const peanut = usePeanut()
  const charge = useCharge()
  const pineapple = usePineapple()
  const coconut = useCoconut()
  const slam = useSlam()
  const grape = useGrape()
  const feather = useFeather()
  const hasClimbing = useClimbing()
  const preOpenedCrypt = useOpenCrypt()
  const hasChunky = useChunky()
  const DKPortal = useCryptOutsidePortal()
  return (
    <DropPool>
      <CastleCheck
        id={7327}
        checkType="Enemy"
        name="Enemy in front of Crypt"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && anyKong && kosha}
        canGetBreak={inStage.out && anyKong && kosha}
      />
      <CastleCheck
        id={7328}
        checkType="Enemy"
        name="Enemy at the Right Stairs to Crypt"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && anyKong && kosha}
        canGetBreak={inStage.out && anyKong && kosha}
      />
      <CastleCheck
        id={7329}
        checkType="Enemy"
        name="Enemy at the Left Stairs to Crypt"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && anyKong}
        canGetBreak={inStage.out && anyKong}
      />
      <CastleCheck
        id={7330}
        checkType="Enemy"
        name="Enemy Guarding the Mausoleum"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && anyKong && bat.in}
        canGetBreak={inStage.out && anyKong && bat.out}
      />
      <CastleCheck
        id={7331}
        checkType="Enemy"
        name="Enemy Guarding Funky's"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && anyKong && bat.in}
        canGetBreak={inStage.out && anyKong && bat.out}
      />
      <CastleCheck
        id={7332}
        checkType="Enemy"
        name="Enemy Between Funky's and Nearby Tag Barrel"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && anyKong && bat.in}
        canGetBreak={inStage.out && anyKong && bat.out}
      />
      <CastleCheck
        id={7333}
        checkType="Enemy"
        name="Enemy 0 inside Diddy's Coffins"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && (peanut || preOpenedCrypt) && charge}
        canGetBreak={inStage.out && (peanut || preOpenedCrypt) && charge}
      />
      <CastleCheck
        id={7334}
        checkType="Enemy"
        name="Enemy 1 inside Diddy's Coffins"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && (peanut || preOpenedCrypt) && charge}
        canGetBreak={inStage.out && (peanut || preOpenedCrypt) && charge}
      />
      <CastleCheck
        id={7335}
        checkType="Enemy"
        name="Enemy 2 inside Diddy's Coffins"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && (peanut || preOpenedCrypt) && charge}
        canGetBreak={inStage.out && (peanut || preOpenedCrypt) && charge}
      />
      <CastleCheck
        id={7336}
        checkType="Enemy"
        name="Enemy 3 inside Diddy's Coffins"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && (peanut || preOpenedCrypt) && charge}
        canGetBreak={inStage.out && (peanut || preOpenedCrypt) && charge}
      />
      <CastleCheck
        id={7337}
        checkType="Enemy"
        name="Enemy 0 inside Chunky's Coffin"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && (pineapple || preOpenedCrypt) && hasChunky && slam}
        canGetBreak={inStage.out && (pineapple || preOpenedCrypt) && hasChunky && slam}
      />
      <CastleCheck
        id={7338}
        checkType="Enemy"
        name="Enemy 1 inside Chunky's Coffin"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && (pineapple || preOpenedCrypt) && hasChunky && slam}
        canGetBreak={inStage.out && (pineapple || preOpenedCrypt) && hasChunky && slam}
      />
      <CastleCheck
        id={7339}
        checkType="Enemy"
        name="Enemy 2 inside Chunky's Coffin"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && (pineapple || preOpenedCrypt) && hasChunky && slam}
        canGetBreak={inStage.out && (pineapple || preOpenedCrypt) && hasChunky && slam}
      />
      <CastleCheck
        id={7340}
        checkType="Enemy"
        name="Enemy 3 inside Chunky's Coffin"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && (pineapple || preOpenedCrypt) && hasChunky && slam}
        canGetBreak={inStage.out && (pineapple || preOpenedCrypt) && hasChunky && slam}
      />
      <CastleCheck
        id={7341}
        checkType="Enemy"
        name="Enemy at DK's Minecart Entry"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && (coconut || preOpenedCrypt)}
        canGetBreak={inStage.out && (coconut || preOpenedCrypt)}
      />
      <CastleCheck
        id={7342}
        checkType="Enemy"
        name="Enemy at Fork to DK and Diddy's Crypts"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && (coconut || peanut || pineapple || preOpenedCrypt)}
        canGetBreak={inStage.out && (coconut || peanut || pineapple || preOpenedCrypt)}
      />
      <CastleCheck
        id={7343}
        checkType="Enemy"
        name="Enemy Outside Diddy's Crypt"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && (coconut || peanut || pineapple || preOpenedCrypt)}
        canGetBreak={inStage.out && (coconut || peanut || pineapple || preOpenedCrypt)}
      />
      <CastleCheck
        id={7344}
        checkType="Enemy"
        name="Enemy Outside Chunky's Crypt"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && (coconut || peanut || pineapple || preOpenedCrypt)}
        canGetBreak={inStage.out && (coconut || peanut || pineapple || preOpenedCrypt)}
      />
      <CastleCheck
        id={7345}
        checkType="Enemy"
        name="Enemy Outside Tiny's Mausoleum Room"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && (feather || grape || preOpenedCrypt)}
        canGetBreak={inStage.out && (feather || grape || preOpenedCrypt)}
      />
      <CastleCheck
        id={7346}
        checkType="Enemy"
        name="Enemy on Lanky's Mausolem Path, at Switch"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && (feather || grape || preOpenedCrypt)}
        canGetBreak={inStage.out && (feather || grape || preOpenedCrypt)}
      />
      <CastleCheck
        id={7347}
        checkType="Enemy"
        name="Enemy near Lanky's Mausoleum Gate"
        region="Castle Crypt"
        canGetLogic={((inStage.in && hasClimbing) || DKPortal) && (feather || grape || preOpenedCrypt)}
        canGetBreak={inStage.out && (feather || grape || preOpenedCrypt)}
      />
    </DropPool>
  )
}

export default UndergroundEnemies
