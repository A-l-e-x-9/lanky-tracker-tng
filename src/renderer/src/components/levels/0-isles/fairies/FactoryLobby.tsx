import FairyPool from '@renderer/components/pools/Fairies'
import { useShuffleFairies } from '@renderer/hooks/settings'
import { useFactoryFairy } from '@renderer/hooks/isles'
import IslesCheck from '../check'

const FactoryLobbyFairy: React.FC = () => {
const canDo = useFactoryFairy()
return (
  <FairyPool>
      <IslesCheck
        id={81}
        checkType="Fairy"
        name="Factory Lobby Fairy"
        region="Japes-Forest Lobbies"
        canGetLogic={canDo.in}
        canGetBreak={canDo.out}
      />
  </FairyPool>
)
}

const Shuffled: React.FC = () => {
const canDo = useFactoryFairy()
return (
  <FairyPool>
    <IslesCheck
      id={40002}
      checkType="Fairy"
      name="Shuffled Fairy: Vanilla Location #3 (crate inside Factory Lobby)"
      region="Japes-Forest Lobbies"
      canGetLogic={canDo.in}
      canGetBreak={canDo.out}
    />
  </FairyPool>
)
}

export const FactoryLobbyFairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default FactoryLobbyFairy
