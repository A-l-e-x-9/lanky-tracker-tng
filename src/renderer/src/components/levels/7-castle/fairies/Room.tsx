import FairyPool from '@renderer/components/pools/Fairies'
import { useRoomFairy } from '@renderer/hooks/castle'
import CastleCheck from '../check'

const RoomFairy: React.FC = () => {
  const room = useRoomFairy()
  return (
    <FairyPool>
        <CastleCheck
          id={7081}
          checkType="Fairy"
          name="Fairy in Museum Near Car Race"
          region="Various Castle Rooms"
          canGetLogic={room.in}
          canGetBreak={room.out}
        />
    </FairyPool>
  )
}

export default RoomFairy
