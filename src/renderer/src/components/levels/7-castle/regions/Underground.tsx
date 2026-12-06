import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import MausoleumCrate from '../crates/Mausoleum'
import UndergroundEnemies from '../enemies/Underground'
import ChunkyCrypt from '../gold-bananas/chunky/Crypt'
import DiddyCrypt from '../gold-bananas/diddy/Crypt'
import DiddyDungeon from '../gold-bananas/diddy/Dungeon'
import DkDungeon from '../gold-bananas/dk/Dungeon'
import DkMinecart from '../gold-bananas/dk/Minecart'
import LankyDungeon from '../gold-bananas/lanky/Dungeon'
import LankyMausoleum from '../gold-bananas/lanky/Mausoleum'
import TinyChasm from '../gold-bananas/tiny/Chasm'
import TinyMausoleum from '../gold-bananas/tiny/Mausoleum'
import ChunkyKasplat from '../kasplats/Chunky'
import DiddyKasplat from '../kasplats/Diddy'
import UpperCaveEnemies from '../enemies/UpperCave'
import DungeonArenas from '../arenas/Dungeon'
import DungeonBalloons from '../balloons/Dungeon'
import DungeonCrates from '../crates/Dungeon'
import DungeonDirt from '../dirt/Dungeon'
import DungeonFairies from '../fairies/Dungeon'
import DungeonKasplats from '../kasplats/Dungeon'
import CryptArenas from '../arenas/Crypt'
import CryptBalloons from '../balloons/Crypt'
import CryptCrates from '../crates/Crypt'
import CryptDirt from '../dirt/Crypt'
import CryptFairies from '../fairies/Crypt'
import CryptKasplats from '../kasplats/Crypt'
import { useKRoolKontracts } from '@renderer/hooks/isles'

const UndergroundChecks: React.FC = () => {
const isBlueprintSeed = useKRoolKontracts('Blueprints') ? 'foolish' : ''
const isFairySeed = useKRoolKontracts('Fairies') ? 'foolish' : ''
const isKRoolChallengeSeed = useDonkStore(useShallow((state) => state.winCondition.kRoolChallenge)) ? 'foolish' : ''
const kasplatsInRotation = useDonkStore(useShallow((state) => state.settings.poolBlueprints)) ? '' : 'foolish'
const fairiesInRotation = useDonkStore(useShallow((state) => state.settings.poolFairies)) ? '' : 'foolish'
return (
  <>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <DiddyKasplat />
  </div>
  <div className="grid">
    <DkMinecart />
    <DiddyCrypt />
    <ChunkyCrypt />
    <MausoleumCrate />
    <LankyMausoleum />
    <TinyMausoleum />
    <UndergroundEnemies />
    <CryptArenas />
    <CryptBalloons />
    <CryptCrates />
    <CryptDirt />
  </div>
  <div className={`grid ${(isFairySeed && fairiesInRotation)}`}>
    <CryptFairies />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <CryptKasplats />
  </div>
  <div className="grid">
    <TinyChasm />
    <DkDungeon />
    <DiddyDungeon />
    <LankyDungeon />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <ChunkyKasplat />
  </div>
  <div className="grid">
    <UpperCaveEnemies />
    <DungeonArenas />
    <DungeonBalloons />
    <DungeonCrates />
    <DungeonDirt />
  </div>
  <div className={`grid ${(isFairySeed && fairiesInRotation)}`}>
    <DungeonFairies />
  </div>
  <div className={`grid ${((isBlueprintSeed || isKRoolChallengeSeed) && kasplatsInRotation)}`}>
    <DungeonKasplats />
  </div>
  </>
)
}

export default UndergroundChecks
