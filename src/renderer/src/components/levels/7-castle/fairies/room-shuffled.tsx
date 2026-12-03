import FairyPool from '@renderer/components/pools/Fairies'
import { useGeneralFairy, useRoomFairy, useSlamCastle, useDkRoomGb } from '@renderer/hooks/castle'
import { useShuffleFairies } from '@renderer/hooks/settings'
import { useCamera, useDiddy, useLanky } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
  const hasCam = useCamera()
  const isBreathing = useGeneralFairy()
  const vanillaFairy2 = useRoomFairy()
  const hasSlam = useSlamCastle()
  const hasDiddy = useDiddy()
  const hasLanky = useLanky()
  const canReachLibrary = useDkRoomGb()
  return (
    <FairyPool>
      <CastleCheck
        id={47001}
        checkType="Fairy"
        name="Shuffled Fairy: Vanilla Location #2 (exhibit in Chunky's museum)"
        region="Various Castle Rooms"
        canGetLogic={vanillaFairy2.in}
        canGetBreak={vanillaFairy2.out}
      />
      <CastleCheck
        id={47008}
        checkType="Fairy"
        name="Shuffled Fairy: Gonna swing from the chandelier in the Ballroom"
        region="Various Castle Rooms"
        canGetLogic={isBreathing.in && hasDiddy && hasSlam}
        canGetBreak={isBreathing.out && hasDiddy && hasSlam}
      />
      <CastleCheck
        id={47014}
        checkType="Fairy"
        name="Shuffled Fairy: Inside Lanky's Wind Tunnel"
        region="Various Castle Rooms"
        canGetLogic={isBreathing.in && hasLanky && hasSlam}
        canGetBreak={isBreathing.out && hasLanky && hasSlam}
      />
      <CastleCheck
        id={47015}
        checkType="Fairy"
        name="Shuffled Fairy: Voilé, DK's magic library"
        region="Various Castle Rooms"
        canGetLogic={canReachLibrary.in && hasCam}
        canGetBreak={canReachLibrary.out && hasCam}
      />
    </FairyPool>
  )
}

const ShuffledRoomFairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default ShuffledRoomFairies
