import GBPool from '@renderer/components/pools/GB'
import { useCheckTinyGalleonLobby } from '@renderer/hooks/isles'
import IslesCheck from '../../check'

const GalleonSwim: React.FC = () => {
  const checkTinyGalleon = useCheckTinyGalleonLobby()
  return (
  <GBPool>
    <IslesCheck
      id={33}
      checkType="Golden Banana"
      name="Tiny's Galleon Lobby Swimming Banana"
      region="Japes-Forest Lobbies"
      canGetLogic={checkTinyGalleon.in}
      canGetBreak={checkTinyGalleon.out}
    />
    </GBPool>
  )
}

export default GalleonSwim
