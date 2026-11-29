import DropPool from '@renderer/components/pools/Drops'
import { usePlayCastle, useSlamCastle } from '@renderer/hooks/castle'
import { useDefeatZinger, useDefeatToughEnemy } from '@renderer/hooks/enemies'
import {
  useAnyKong,
  useDiddy,
  useDk
} from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const UpperCaveEnemies: React.FC = () => {
  const inStage = usePlayCastle()
  const canSlam = useSlamCastle()
  const anyKong = useAnyKong()
  const diddy = useDiddy()
  const dk = useDk()
  const kosha = useDefeatToughEnemy()
  const bat = useDefeatZinger()
  return (
    <DropPool>
      <CastleCheck
        id={7348}
        checkType="Enemy"
        name="Enemy at Upper Cave Dungeon Entrance"
        region="Castle Dungeon"
        canGetLogic={inStage.in && anyKong && bat.in}
        canGetBreak={inStage.out && anyKong && bat.out}
      />
      <CastleCheck
        id={7350}
        checkType="Enemy"
        name="Enemy at Upper Cave Lower Warp 1 Entrance"
        region="Castle Dungeon"
        canGetLogic={inStage.in && anyKong && bat.in}
        canGetBreak={inStage.out && anyKong && bat.out}
      />
      <CastleCheck
        id={7351}
        checkType="Enemy"
        name="Enemy at Upper Cave Central Warp Area Entrance"
        region="Castle Dungeon"
        canGetLogic={inStage.in && anyKong}
      />
      <CastleCheck
        id={7319}
        checkType="Enemy"
        name="Enemy in DK's Face Dungeon"
        region="Castle Dungeon"
        canGetLogic={inStage.in && dk && canSlam}
      />
      <CastleCheck
        id={7320}
        checkType="Enemy"
        name="Enemy in Diddy's Chair Dungeon"
        region="Castle Dungeon"
        canGetLogic={inStage.in && diddy && canSlam && kosha}
        canGetBreak={inStage.out && diddy && canSlam && kosha}
      />
      <CastleCheck
        id={7321}
        checkType="Enemy"
        name="Enemy Outside Lanky's Acid Dungeon"
        region="Castle Dungeon"
        canGetLogic={inStage.in && anyKong && kosha}
        canGetBreak={inStage.out && anyKong && kosha}
      />
    </DropPool>
  )
}

export default UpperCaveEnemies
