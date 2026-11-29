import FairyPool from '@renderer/components/pools/Fairies'
import { useShuffleFairies } from '@renderer/hooks/settings'
import { useForestFairy } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const ForestLobbyFairy: React.FC = () => {
const canDo = useForestFairy()
return (
  <FairyPool>
      <IslesCheck
        id={82}
        checkType="Fairy"
        name="The Dreaded Forest Lobby Fairy"
        region="Japes-Forest Lobbies"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </FairyPool>
)
}

const Shuffled: React.FC = () => {
const canDo = useForestFairy()
return (
  <FairyPool>
    <IslesCheck
      id={40003}
      checkType="Fairy"
      name="Shuffled Fairy: Vanilla Location #4 (my condolences...)"
      region="Japes-Forest Lobbies"
      canGetLogic={canDo.in}
      canGetBreak={canDo.out}
    />
  </FairyPool>
)
}

export const ForestLobbyFairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default ForestLobbyFairy
