import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import BossCheck from '../boss'
import ChunkyMedal from '../medals/ChunkyMedal'
import DiddyMedal from '../medals/DiddyMedal'
import DkMedal from '../medals/DkMedal'
import LankyMedal from '../medals/LankyMedal'
import TinyMedal from '../medals/TinyMedal'
import ShopLocations from '../shops'
import BallroomChecks from './Ballroom'
import MuseumChecks from './Museum'
import RoomsChecks from './Rooms'
import RoomArenas from '../arenas/Rooms'
import RoomCrates from '../crates/Rooms'
import RoomDirt from '../dirt/Rooms'
import ShuffledRoomFairies from '../fairies/room-shuffled'
import RoomKasplats from '../kasplats/Rooms'
import SurroundingsChecks from './Surroundings'
import TreeChecks from './Tree'
import MainArenas from '../arenas/Main'
import CastleMainCrates from '../crates/Main'
import MainDirt from '../dirt/Main'
import MainFairies from '../fairies/Main'
import CastleMainKasplats from '../kasplats/CastleMain'
import UndergroundChecks from './Underground'
import MainBalloons from '../balloons/Main'
import RoomBalloons from '../balloons/Rooms'
import { useKRoolKontracts } from '@renderer/hooks/isles'

const CastleRegionChecks: React.FC = () => {
const isFairySeed = useKRoolKontracts('Fairies') ? 'foolish' : ''
const isBlueprintSeed = useKRoolKontracts('Blueprints') ? 'foolish' : ''
const isKRoolChallengeSeed = useDonkStore(useShallow((state) => state.winCondition.kRoolChallenge)) ? 'foolish' : ''
const fairiesInRotation = useDonkStore(useShallow((state) => state.settings.poolFairies)) ? '' : 'foolish'
const kasplatsInRotation = useDonkStore(useShallow((state) => state.settings.poolBlueprints)) ? '' : 'foolish'
return (
<>
  <p className="not-available"><strong>WARNING:</strong> If you don't have Climbing, any check in the Crypt area is yellow because you won't be able to get back up without killing your Kong, pause-exiting/re-entering, or abusing high-grabs on the gravestones.</p>
  <div className="grid">
    <DkMedal />
    <DiddyMedal />
    <LankyMedal />
    <TinyMedal />
    <ChunkyMedal />
  </div>
    <TreeChecks />
    <SurroundingsChecks />
  <div className="grid">
    <MainArenas />
    <MainBalloons />
    <CastleMainCrates />
    <MainDirt />
  </div>
  <div className={`grid ${(isFairySeed && fairiesInRotation)}`}>
    <MainFairies />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <CastleMainKasplats />
  </div>
  <div className="grid">
    <MuseumChecks />
  </div>
    <BallroomChecks />
  <div className="grid">
    <RoomsChecks />
    <RoomArenas />
    <RoomBalloons />
    <RoomCrates />
    <RoomDirt />
  </div>
  <div className={`grid ${(isFairySeed && fairiesInRotation)}`}>
    <ShuffledRoomFairies />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <RoomKasplats />
  </div>
    <UndergroundChecks />
  <div className="grid">
    <ShopLocations />
    <BossCheck />
  </div>
</>
)
}

export default CastleRegionChecks
