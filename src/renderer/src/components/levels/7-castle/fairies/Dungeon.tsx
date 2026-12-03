import FairyPool from '@renderer/components/pools/Fairies'
import { useLankyDungeonGb, useDkDungeonGb } from '@renderer/hooks/castle'
import { useShuffleFairies } from '@renderer/hooks/settings'
import { useCamera } from '@renderer/hooks/kongs'
import CastleCheck from '../check'

const Shuffled: React.FC = () => {
  const hasCam = useCamera()
  const canReachLankyDungeon = useLankyDungeonGb()
  const canReachDKDungeon = useDkDungeonGb()
  return (
    <FairyPool>
      <CastleCheck
        id={47009}
        checkType="Fairy"
        name="Shuffled Fairy: In Lanky's dungeon room"
        region="Castle Dungeon"
        canGetLogic={canReachLankyDungeon.in && hasCam}
        canGetBreak={canReachLankyDungeon.out && hasCam}
      />
      <CastleCheck
        id={47010}
        checkType="Fairy"
        name="Shuffled Fairy: In DK's dungeon room"
        region="Castle Dungeon"
        canGetLogic={canReachDKDungeon.in && hasCam}
        canGetBreak={canReachDKDungeon.out && hasCam}
      />
    </FairyPool>
  )
}

const DungeonFairies: React.FC = () => (useShuffleFairies() ? <Shuffled /> : null)
export default DungeonFairies
