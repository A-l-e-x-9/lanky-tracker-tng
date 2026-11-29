import DropPool from '@renderer/components/pools/Drops'
import { usePlayLobby } from '@renderer/hooks/isles'
import { useDefeatToughEnemy } from '@renderer/hooks/enemies'
import { useAnyKong } from '@renderer/hooks/kongs'
import IslesCheck from '../check'

const CastleLobbyEnemies: React.FC = () => {
  const playCastle = usePlayLobby('Creepy Castle')
  const anyKong = useAnyKong()
  const kosha = useDefeatToughEnemy()
  return (
    <DropPool>
      <IslesCheck
        id={315}
        checkType="Enemy"
        name="Castle Lobby Left Enemy"
        region="Caves-Helm Lobbies"
        canGetLogic={anyKong && playCastle.in && kosha}
        canGetBreak={anyKong && playCastle.out && kosha}
      />
      <IslesCheck
        id={316}
        checkType="Enemy"
        name="Castle Lobby Near Right Enemy"
        region="Caves-Helm Lobbies"
        canGetLogic={anyKong && playCastle.in && kosha}
        canGetBreak={anyKong && playCastle.out && kosha}
      />
      <IslesCheck
        id={317}
        checkType="Enemy"
        name="Castle Lobby Far Right Enemy"
        region="Caves-Helm Lobbies"
        canGetLogic={anyKong && playCastle.in && kosha}
        canGetBreak={anyKong && playCastle.out && kosha}
      />
    </DropPool>
  )
}

export default CastleLobbyEnemies
