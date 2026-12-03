import DropPool from '@renderer/components/pools/Drops'
import { usePlayCastle } from '@renderer/hooks/castle'
import { useDefeatToughEnemy } from '@renderer/hooks/enemies'
import { useAnyKong, useClimbing } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const SurroundingsEnemies: React.FC = () => {
  const inStage = usePlayCastle()
  const anyKong = useAnyKong()
  const kosha = useDefeatToughEnemy()
  const hasClimbing = useClimbing()
  return (
    <DropPool>
      <CastleCheck
        id={7300}
        checkType="Enemy"
        name="Enemy Near Folding Bridge Over Moat"
        region="Creepy Castle Main"
        canGetLogic={inStage.in && anyKong}
        canGetBreak={inStage.out && anyKong}
      />
      <CastleCheck
        id={7301}
        checkType="Enemy"
        name="Enemy Near Bottom Wooden Extrusion"
        region="Creepy Castle Main"
        canGetLogic={inStage.in && anyKong}
        canGetBreak={inStage.out && anyKong}
      />
      <CastleCheck
        id={7302}
        checkType="Enemy"
        name="Enemy on Bottom Wooden Extrusion"
        region="Creepy Castle Main"
        canGetLogic={inStage.in && anyKong && kosha}
        canGetBreak={inStage.out && anyKong && kosha}
      />
      <CastleCheck
        id={7303}
        checkType="Enemy"
        name="Enemy on Wooden Extrusion Near Cranky's"
        region="Creepy Castle Main"
        canGetLogic={inStage.in && anyKong && kosha}
        canGetBreak={inStage.out && anyKong && kosha}
      />
      <CastleCheck
        id={7304}
        checkType="Enemy"
        name="Enemy Between Museum and Shed"
        region="Creepy Castle Main"
        canGetLogic={inStage.in && anyKong}
        canGetBreak={inStage.out && anyKong}
      />
      <CastleCheck
        id={7305}
        checkType="Enemy"
        name="Enemy Near Library Switch"
        region="Creepy Castle Main"
        canGetLogic={inStage.in && anyKong}
        canGetBreak={inStage.out && anyKong}
      />
      <CastleCheck
        id={7306}
        checkType="Enemy"
        name="Enemy Near Snide's"
        region="Creepy Castle Main"
        canGetLogic={inStage.in && anyKong && kosha}
        canGetBreak={inStage.out && anyKong && kosha}
      />
      <CastleCheck
        id={7307}
        checkType="Enemy"
        name="Enemy Between Cranky's and Museum"
        region="Creepy Castle Main"
        canGetLogic={inStage.in && anyKong}
        canGetBreak={inStage.out && anyKong}
      />
      <CastleCheck
        id={7308}
        checkType="Enemy"
        name="Enemy at Crypt Entrance"
        region="Creepy Castle Main"
        canGetLogic={inStage.in && anyKong && hasClimbing}
        canGetBreak={inStage.out && anyKong}
      />
      <CastleCheck
        id={7309}
        checkType="Enemy"
        name="Enemy Near Low Kasplat"
        region="Creepy Castle Main"
        canGetLogic={inStage.in && anyKong && hasClimbing}
        canGetBreak={inStage.out && anyKong}
      />
      <CastleCheck
        id={7310}
        checkType="Enemy"
        name="Enemy Near Lowest Troff 'n' Scoff Door"
        region="Creepy Castle Main"
        canGetLogic={inStage.in && anyKong && hasClimbing}
        canGetBreak={inStage.out && anyKong}
      />
      <CastleCheck
        id={7311}
        checkType="Enemy"
        name="Enemy Near Steps to Dungeon"
        region="Creepy Castle Main"
        canGetLogic={inStage.in && anyKong}
        canGetBreak={inStage.out && anyKong}
      />
      <CastleCheck
        id={7312}
        checkType="Enemy"
        name="Enemy Between Tree and Ladder to Headphones"
        region="Creepy Castle Main"
        canGetLogic={inStage.in && anyKong}
        canGetBreak={inStage.out && anyKong}
      />
    </DropPool>
  )
}

export default SurroundingsEnemies
