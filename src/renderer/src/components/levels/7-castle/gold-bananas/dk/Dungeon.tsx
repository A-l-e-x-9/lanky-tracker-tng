import GBPool from '@renderer/components/pools/GB'
import { useDkDungeonGb } from '@renderer/hooks/castle'
import CastleCheck from '../../check'

const DkDungeon: React.FC = () => {
const canDo = useDkDungeonGb()
return (
<GBPool>
  <CastleCheck
    id={7004}
    checkType="Golden Banana"
    name="DK's Face Puzzle"
    region="Castle Dungeon"
    canGetLogic={canDo.in}
    canGetBreak={canDo.out}
  />
  </GBPool>
)
}

export default DkDungeon
