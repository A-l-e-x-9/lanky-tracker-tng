import GBPool from '@renderer/components/pools/GB'
import { useCheckLankyMusicPad } from '@renderer/hooks/isles'
import IslesCheck from '../../check'

const TrombonePad: React.FC = () => {
  const music = useCheckLankyMusicPad()
  return (
  <GBPool>
    <IslesCheck
      id={22}
      checkType="Golden Banana"
      name="Trombone Pad in Japes Lobby"
      region="Japes-Forest Lobbies"
      canGetLogic={music.in}
      canGetBreak={music.out}
    />
    </GBPool>
  )
}

export default TrombonePad
