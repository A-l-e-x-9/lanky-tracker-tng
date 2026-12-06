import DropPool from '@renderer/components/pools/Drops'
import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import GreenhouseArena from './arenas/Greenhouse'
import BossCheck from './boss'
import MausoleumCrate from './crates/Mausoleum'
import TopFloorDirt from './dirt/TopFloor'
import EnemyLocations from './enemies'
import FairyLocations from './fairies'
import ShuffledArenas from './arenas/Shuffled'
import ShuffledCrates from './crates/Shuffled'
import ShuffledDirt from './dirt/Shuffled'
import ShuffledFairies from './fairies/Shuffled'
import ShuffledKasplats from './kasplats/Shuffled'
import ChunkyBananas from './gold-bananas/chunky'
import DiddyBananas from './gold-bananas/diddy'
import DkBananas from './gold-bananas/dk'
import LankyBananas from './gold-bananas/lanky'
import TinyBananas from './gold-bananas/tiny'
import KasplatLocations from './kasplats'
import ChunkyMedal from './medals/ChunkyMedal'
import DiddyMedal from './medals/DiddyMedal'
import DkMedal from './medals/DkMedal'
import LankyMedal from './medals/LankyMedal'
import TinyMedal from './medals/TinyMedal'
import CastleRegionChecks from './regions'
import CastleShops from './shops'
import BoulderCheck from './boulder'
import ShedBox from './shed-box'
import CastleBalloons from './balloons'
import { useKRoolKontracts } from '@renderer/hooks/isles'

const ClassicChecks: React.FC = () => {
const isFairySeed = useKRoolKontracts('Fairies') ? 'foolish' : ''
const isBlueprintSeed = useKRoolKontracts('Blueprints') ? 'foolish' : ''
const isKRoolChallengeSeed = useDonkStore(useShallow((state) => state.winCondition.kRoolChallenge)) ? 'foolish' : ''
const fairiesInRotation = useDonkStore(useShallow((state) => state.settings.poolFairies)) ? '' : 'foolish'
const kasplatsInRotation = useDonkStore(useShallow((state) => state.settings.poolBlueprints)) ? '' : 'foolish'
return (
<>
  <p className="not-available"><strong>WARNING:</strong> If you don't have Climbing, any check in the Crypt area is yellow because you won't be able to get back up without killing your Kong, pause-exiting/re-entering (assuming you didn't get a Portal in the Crypt area), or abusing high-grabs on the gravestones.</p>
  <div className="grid">
    <DkBananas />
    <DiddyBananas />
    <LankyBananas />
    <TinyBananas />
    <ChunkyBananas />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <KasplatLocations />
  </div>
  <div className="grid">
    <MausoleumCrate />
    <TopFloorDirt />
  </div>
  <div className={`grid ${isFairySeed && fairiesInRotation}`}>
    <FairyLocations />
  </div>
  <div className="grid">
    <GreenhouseArena />
    <ShedBox />
    <DkMedal />
    <DiddyMedal />
    <LankyMedal />
    <TinyMedal />
    <ChunkyMedal />
    <BoulderCheck />
    <CastleBalloons />
    <BossCheck />
    <CastleShops />
    <DropPool>
      <EnemyLocations />
    </DropPool>
    <ShuffledArenas />
    <ShuffledCrates />
    <ShuffledDirt />
  </div>
  <div className={`grid ${isFairySeed && fairiesInRotation}`}>
    <ShuffledFairies />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <ShuffledKasplats />
  </div>
</>
)
}

const CastleChecks: React.FC = () => {
  const grp = useDonkStore(useShallow((state) => state.ui.groupByRegion))
  return grp ? <CastleRegionChecks /> : <ClassicChecks />
}

export default CastleChecks
