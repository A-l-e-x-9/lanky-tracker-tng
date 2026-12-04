// https://stackoverflow.com/a/42021203
type Enumerate<N extends number, Acc extends number[] = []> = Acc['length'] extends N
  ? Acc[number]
  : Enumerate<N, [...Acc, Acc['length']]>

type IntRange<F extends number, T extends number> = Exclude<Enumerate<T>, Enumerate<F>>

export type PearlRange = IntRange<0, 6>
type BlueprintRange = IntRange<0, 9>
export type CrownRange = IntRange<0, 11>
type FairyRange = IntRange<0, 21>
export type ColoredBananaRange = IntRange<0, 101>
export type GoldBananaRange = IntRange<0, 202>
type BananaMedalRange = IntRange<0, 41>
type RainbowCoinRange = IntRange<0, 17>
export type SlamRange = IntRange<0, 4>
export type BananaportRange = IntRange<0, 3>
export type KongRange = IntRange<0, 5>
export type RoolRange = IntRange<0, 13>
type TroffAndScoffRange = IntRange<0, 501>
//type UltimateColoredBananaRange = IntRange<0, 3501>

export const nameof = <T>(name: Extract<keyof T, string>): string => name

//#region Moves
interface MoveCollection {
  /**
   * Was Donkey Kong found?
   */
  dk: boolean
  /**
   * Was Diddy Kong found?
   */
  diddy: boolean
  /**
   * Was Lanky Kong found?
   */
  lanky: boolean
  /**
   * Was Tiny Kong found?
   */
  tiny: boolean
  /**
   * Was Chunky Kong found?
   */
  chunky: boolean
  /**
   * Was the Coconut Gun found?
   */
  coconut: boolean
  /**
   * Was the Peanut Popguns found?
   */
  peanut: boolean
  /**
   * Was the Grape Shooter found?
   */
  grape: boolean
  /**
   * Was the Feather Bow found?
   */
  feather: boolean
  /**
   * Was the Pineapple Launcher found?
   */
  pineapple: boolean
  /**
   * Was the Bongo Blast found?
   */
  bongos: boolean
  /**
   * Was the Guitar Gazump found?
   */
  guitar: boolean
  /**
   * Was the Trombone Tremor found?
   */
  trombone: boolean
  /**
   * Was the Saxophone Slam found?
   */
  sax: boolean
  /**
   * Was the Triangle Trample found?
   */
  triangle: boolean
  /**
   * Was the Gorilla Grab found?
   */
  grab: boolean
  /**
   * Was the Chimpy Charge found?
   */
  charge: boolean
  /**
   * Was the Orangstand found?
   */
  stand: boolean
  /**
   * Was Pony Tail Twirl found?
   */
  twirl: boolean
  /**
   * Was the Primate Punch found?
   */
  punch: boolean
  /**
   * Was the Strong Kong found?
   */
  strong: boolean
  /**
   * Was the Rocketbarrel Boost found?
   */
  rocket: boolean
  /**
   * Was Orangstand Sprint found?
   */
  sprint: boolean
  /**
   * Was Mini Monkey found?
   */
  mini: boolean
  /**
   * Was Hunky Chunky found?
   */
  hunky: boolean
  /**
   * Was Baboon Blast found?
   *
   * Some call it Barrel Blast.
   */
  blast: boolean
  /**
   * Was Simian Spring found?
   */
  spring: boolean
  /**
   * Was Baboon Balloon found?
   */
  balloon: boolean
  /**
   * Was Monkeyport found?
   */
  port: boolean
  /**
   * Was Gorilla Gone found?
   */
  gone: boolean
  /**
   * Was diving underwater found?
   */
  dive: boolean
  /**
   * Was orange throwing found?
   */
  orange: boolean
  /**
   * Was barrel throwing found?
   */
  barrel: boolean
  /**
   * Was vine swinging found?
   */
  vine: boolean
  /**
   * Was Climbing found?
   */
  climbing: boolean
  /**
   * Was the sniper scope found?
   */
  sniper: boolean
  /**
   * Was homing ammo found?
   */
  homing: boolean
  /**
   * Was the camera found?
   */
  camera: boolean
  /**
   * Was the shockwave found?
   */
  shockwave: boolean
  /**
   * Were any slams found?
   *
   * These are progressive: value of 2 covers values of 1, and 3 covers 1 & 2.
   */
  slam: SlamRange
  cranky: boolean
  funky: boolean
  candy: boolean
  snide: boolean
  cannons: boolean
}

export interface MoveState {
  moves: MoveCollection
}

interface MoveActions {
  setMove: (item: string, val: boolean) => void
  setSlam: (val: number) => void
}

export type MoveSlice = MoveState & MoveActions
//#endregion

//#region Consumables
interface ConsumablesCollection {
  /**
   * How many pearls were found?
   */
  pearls: PearlRange
  /**
   * How many crowns were found?
   */
  crowns: CrownRange
  /**
   * Was the Rareware Coin found?
   */
  rareCoin: boolean
  /**
   * Was the Nintendo Coin found?
   */
  nintendoCoin: boolean
  /**
   * How many banana fairies were found?
   */
  fairies: FairyRange
  /**
   * How many golden bananas were found?
   */
  goldBananas: GoldBananaRange
  /**
   * How many Banana Medals were found?
   */
  bananaMedals: BananaMedalRange
  /**
   * How many Rainbow Coins were found?
   */
  rainbowCoins: RainbowCoinRange
  /**
   * Was the bean found?
   *
   * This is a memetic item, but it has its use.
   */
  bean: boolean
  dkBp: BlueprintRange
  diddyBp: BlueprintRange
  lankyBp: BlueprintRange
  tinyBp: BlueprintRange
  chunkyBp: BlueprintRange
}

export interface ConsumablesState {
  consumables: ConsumablesCollection
}

interface ConsumablesActions {
  setConsumable: (item: string, val: boolean | number) => void
}

export type ConsumablesSlice = ConsumablesState & ConsumablesActions
//#endregion

//Begin Forest Time region, to be used only in Season 6+ seeds where time of day is in the rotation
interface ForestTimeCollection {
  day: boolean
  night: boolean
}

export interface ForestTimeState {
  forestTime: ForestTimeCollection
}

interface ForestTimeActions {
  setForestTime: (item: string, val: boolean) => void
}

export type ForestTimeSlice = ForestTimeState & ForestTimeActions
//#endregion

//#region Checks
export interface CheckState {
  /**
   * Which checks have been found at this point?
   */
  checks: Record<number | 'default', boolean>
}

interface CheckActions {
  setCheck: (id: number, val: 'default' | boolean) => void
}

export type CheckSlice = CheckState & CheckActions
//#endregion

//#region Switchsanity
export interface SwitchsanitySwitches {
  freeDiddy: IntRange<0, 6>
  freeLanky: PearlRange // always need music instrument to start.
  freeTiny: IntRange<0, 2>
  /**
   * What instrument is needed to reveal the Rocket barrel in Isles?
   */
  islesTrombone: PearlRange
  /**
   * What instrument is needed to open the hint room in the Aztec Lobby?
   *
   * This is only relevant in kasplat or hint shuffle I think.
   */
  islesAztec: PearlRange
  /**
   * What gun is needed to reveal the banana fairy in the Forest lobby?
   */
  islesForest: PearlRange
  /**
   * What pad move is needed to get to the very top of Krem Isle?
   * 0: Monkeyport
   * 1: Baboon Blast
   * 2: Baboon Balloon
   */
  islesMonkeyport: BananaportRange
  /**
   * What move or instrument is needed to reveal the vines to access Helm? (Superfluous since roughly start of 2025 if Bananaports are pre-activated for Isles.)
   */
  islesHelm: IntRange<0, 8>
  /**
   * What gun is needed to access the hive area?
   *
   * If all bananaports are pre-activated, this check is superfluous.
   */
  japesHive: PearlRange
  /**
   * What gun is needed to access the Rambi cage?
   */
  japesRambi: PearlRange
  /**
   * What gun is needed to access the Painting Room?
   */
  japesPainting: PearlRange
  /**
   * What gun is needed to access the side room in the Tunnel?
   */
  japesSide: PearlRange
  /**
   * What gun is needed to access the early Kasplat?
   */
  aztecBlueprint: PearlRange
  /**
   * What is the 1st possible gun to access the Llama Temple?
   */
  aztecLlama1: PearlRange
  /**
   * What is the 2nd possible gun to access the Llama Temple?
   */
  aztecLlama2: PearlRange
  /**
   * What is the 3rd possible gun to access the Llama Temple?
   */
  aztecLlama3: PearlRange
  /**
   * Which Kong is necessary to access the Dead End tunnel in the back of Aztec?
   */
  aztecDeadEnd: KongRange
  /**
   * Which instrument is needed to access the back half of Aztec?
   */
  aztecBack: PearlRange
  /**
   * Which gun is needed to access the lighthouse area in Galleon?
   */
  galleonLighthouse: PearlRange
  /**
   * Which gun is needed to access the outskirts area in Galleon?
   */
  galleonOutskirts: PearlRange
  /**
   * Which gun is needed to access the cannon game in Galleon?
   */
  galleonCannon: PearlRange
  /**
   * Which gun is needed to access the Owl Tree area in Forest?
   */
  forestOwlTree: PearlRange
  /**
   * What is the first gun needed to access the Beanstalk area in Forest?
   *
   * If all bananawarps are pre-activated, this check is pointless.
   */
  forestBean1: PearlRange
  /**
   * What is the second gun needed to access the Beanstalk area in Forest?
   *
   * If all bananawarps are pre-activated, this check is pointless.
   */
  forestBean2: PearlRange
  //New to Season 6: Who takes down the gongs in Aztec Lobby for a Bonus Barrel check there (irrelevant if Auto-Finish Bonuses is on)
  islesAztecGongs: IntRange<0, 2>
  //How about the left wall in Caves Lobby?
  islesCavesLeft: IntRange<0, 2>  
  //Or the right?
  islesCavesRight: IntRange<0, 2>
  //Who can take down the gongs in Aztec itself, to reveal the stupid fucking beetle race?
  aztecGongs: IntRange<0, 2>
  //Who can take down the various grates in Factory?
  factoryDarkRoom: IntRange<0, 2>
  factoryArcade: IntRange<0, 2>
  factoryToyMonster: IntRange<0, 2>
  //Who can take down the ice walls in Caves, assuming they weren't pre-shattered by the appropriate Fast Barrier setting?
  cavesGone: IntRange<0, 2>
  cavesSnide: IntRange<0, 2>
  cavesBoulder: IntRange<0, 2>  
}

export interface SwitchState {
  /**
   * The collection of switches that can be randomized.
   *
   * These are pre-filled with the normal values to keep the logic sane.
   */
  switchsanitySwitches: SwitchsanitySwitches
}

interface SwitchActions {
  setSwitchsanity: (id: keyof SwitchsanitySwitches, val: number) => void
}

export type SwitchSlice = SwitchState & SwitchActions
//#endregion

//#region Fast Checks
interface FastCheckCollection {
  /**
   * Can the arcade game be skipped for Round 1?
  **/
  factoryArcade: boolean
  /**
    How many Pearls are needed for the Mermaid's reward?
  */
  galleonMermaid: PearlRange
}

export interface FastCheckState {
  fastChecks: FastCheckCollection
}

interface FastCheckActions {
  setFastCheck: (id: string, val: boolean | number) => void
}

export type FastCheckSlice = FastCheckState & FastCheckActions

//#endregion

//#region Barriers to Remove
interface RemoveBarriers {
  /**
   * Are the gates leading to the hillside tunnels already opened?
   */
  japesCoconutGates: boolean
  /**
   * Is the gate leading to the hive opened?
   */
  japesHiveGate: boolean
  /*Has the ice in Tiny Temple been pre-melted?*/
  aztecIce: boolean
  /**
   * Is the back of Aztec available without needing an instrument?
   */
  aztecBack: boolean
  /**
   * Is the 5 door temple already opened without feeding a totem?
   */
  aztec5DoorTemple: boolean
  /**
   * Is the Llama temple available for the three chosen Kongs?
   */
  aztecLlamaTemple: boolean
  /**
   * Is the Production room already turned on?
   */
  factoryProduction: boolean
  /**
   * Can you immediately go into Testing?
   */
  factoryTesting: boolean
  /**
   * Is accessing the Lighthouse already possible?
   */
  galleonLighthouse: boolean
  /**
   * Are the Galleon Outskirts already opened?
   */
  galleonOutskirts: boolean
  /**
   * Is the lighthouse pre-activated and is the Galleon Seasick ship already out?
   */
  galleonSeasick: boolean
  /*Has Galleon's Treasure Room been opened without the need for Lanky as Enguarde to go through a DK Star? (Superfluous if Bananaports are pre-activated for Galleon)*/
  galleonTreasureRoom: boolean
  /**
   * Is planting the bean immediately possible?
   */
  forestBeanstalk: boolean
  /**
   * Is the owl tree gate opened immediately?
   */
  forestOwlTree: boolean
  /**
   * Is the igloo open for music instruments right away?
   *
   * If not, Rocket is required.
   */
  cavesIgloo: boolean
  /*Have the Primate Punchable ice walls in Caves been pre-Punched?*/
  cavesWalls: boolean
  /*Have the doors to the Crypt and Mausoleum in Castle, as well as the doors to each Kong's crypt in the former, been pre-opened, eliminating the need for the Kongs to have their guns to access those two areas?*/
  castleCrypt: boolean
  helmDKStarGates: boolean
  helmPunchGates: boolean
}

export interface BarrierState {
  /**
   * Are any barriers removed before the seed starts?
   */
  removeBarriers: RemoveBarriers
}

interface BarrierActions {
  setBarrier: (id: string, val: boolean) => void
}

export type BarrierSlice = BarrierState & BarrierActions
//#endregion

//#region General Settings
interface SettingCollection {
  /**
   * Is Switchsanity turned on? Do we have to worry about this complex logic?
   */
  isSwitchsanity: boolean
  /**
   * How many colored bananas to get the medal check?
   */
  cbCount: ColoredBananaRange
  /**
   * How many banana medals for the jetpac check?
   */
  jetpacCount: BananaMedalRange
  /**
   * How many fairies for the banana fairy island check?
   */
  fairyCount: FairyRange
  /**
   * Which bananaports are open at the start?
   * 0: None
   * 1: Isles
   * 2: All
   * ALEX EDIT: TO DO: At some point in Season 4 or 5's development, "Isles" was split into "Isles" and "Isles with Helm Lobby". The Isles option currently includes Helm Lobby. Should probably make an option to exclude...
   */
  bananaportOpen: BananaportRange
  /**
   * What time do we start in forest?
   *-1: We're playing a Season 6 seed, Time of Day is in the rotation, and we have neither Day nor Night, closing all time barriers.
   * 0: Day
   * 1: Night
   * 2: Dusk (power of both Day and Night)
   */
  forestTime: BananaportRange
  /**
   * What is the starting tide in Galleon?
   *
   * Note that this can be a random check.
   */
  galleonHighTide: boolean
  /**
   * How far do we start in Helm?
   * 0: "Vanilla" setting in Randomizer (back of the level)
   * 1: "Skip Start" (start at the Blast-O-Matic's room. The doors to each Kong's section were pre-opened and the Primate Punch gates taken down until sometime in Season 5, when those became barrier options.)
   * 2: "Skip All" (Blast-O-Matic is already deactivated and you start at the nav room/Crown Door area)
   */
  helmAccess: BananaportRange
  /**
   * Are the slam switch strengths progressive based on the shuffled lobby location?
   */
  progressiveSlams: boolean
  /**
   * Are the shops contents shuffled?
   */
  poolShops: boolean
  /**
   * Are the shop locations shuffled?
   */
  shuffleShops: boolean
  /**
   * Are the colored bananas shuffled?
   */
  shuffleColoredBananas: boolean
  /**
   * Are the rainbow coins that come from dirt patches shuffled?
   */
  poolRainbowCoins: boolean
  /**
   * Are the banana medal rewards for collecting enough colored bananas shuffled?
   */
  poolBananaMedals: boolean
  /*Are Half-Medals in the pool?*/
  poolHalfMedals: boolean
  /**
   * Are the dirt patches shuffled elsewhere in the levels?
   */
  shuffleDirt: boolean
  /**
   * Are the crowns won from the arenas shuffled?
   */
  poolCrowns: boolean
  /**
   * Are pearls shuffled?
   */
  poolPearls: boolean
  /**
   * Is The Bean™ shuffled?
   */
  poolBean: boolean
  /**
   * Are the melon crate contents shuffled?
   */
  poolCrates: boolean
  /**
   * Are the physical melon crates themselves shuffled?
   */
  shuffleCrates: boolean
  /**
   * Are the arena pads shuffled elsewhere in the level?
   */
  shuffleArenas: boolean
  /**
   * Are the golden bananas shuffled?
   *
   * This does not include the tough golden bananas.
   */
  poolGoldBananas: boolean
  /**
   * Are the golden bananas considered to be tougher than normal shuffled?
   */
  poolToughBananas: boolean
  poolMiniboss: boolean
  /**
   * Are the blueprints held by kasplats shuffled?
   */
  poolBlueprints: boolean
  /**
   * Are the locations of kasplats shuffled?
   */
  shuffleKasplats: boolean
  /**
   * Are the items on fairies shuffled?
   */
  poolFairies: boolean
  /**
   * Are the locations of fairies shuffled?
   */
  shuffleFairies: boolean
  /**
   * Are bonus barrels automatically completed?
   */
  autoBonus: boolean
  /**
   * Are the Nintendo Coin and Rareware Coin in the shuffle?
   */
  poolNintendoCoin: boolean
  poolRarewareCoin: boolean
  /**
   * Are the boss keys shuffled?
   */
  poolKeys: boolean
  /**
   * Are enemy drops in the pool?
   */
  poolDrops: boolean
  /**
   * Are the enemies shuffled amongst themselves?
   */
  shuffleEnemies: boolean
  /**
   * Are hard shooting checks enabled?
   */
  hardShooting: boolean
  /**
   * Are the lobbies already opened without needing to find a key?
   */
  openLobbies: boolean
  /**
   * Does the DK Phase of the K. Rool fight require Barrel Blast? (Known as "Balanced K. Rool Phases" in Season 3, but in Season 4, the Blast requirement became a separate thing and it became possible to require any of all three Slams for Chunky's phase.)
   */
  balancedRoolPhases: boolean
  //What's the Simian Slam level for Chunky Phase of K. Rool?
  chunkySlamLevel: SlamRange
  //Are Wrinkly's doors shuffled? (TO DO: Implement locking them.)
  poolWrinkly: boolean
  //Are the Boulders in the pool?
  poolBoulders: boolean
  //Are Kong cage checks in the pool?
  poolKongs: boolean
  //Are Isles Banana Medals in the pool?
  poolIslesMedals: boolean
  //Is Lanky required to shoot a balloon for his phase of K. Rool rather than play his Trombone?
  betaLankyPhase: boolean
  //Does the water in the game act like lava, slowly damaging all who swim in it?
  waterIsLava: boolean
  //Is "Angry Caves" on, or are you playing the vanilla game/is "Calm Caves" off and you haven't yet killed the giant Kosha?
  angyKosha: boolean
  //What locks the door to K. Rool's throne?
  helmItem1: CrownRange
  //How much of that item do you need?
  helmItemNum1: GoldBananaRange
  //What locks the door to Key 8?
  helmItem2: CrownRange
  //How much of that item do you need?
  helmItemNum2: GoldBananaRange
  //What percentage of a full Medal is a Half-Medal?
  halfMedalCount: ColoredBananaRange
  //Are DK Portals shuffled?
  shuffleDKPortals: boolean
  //Is the dreaded Loading Zone Randomizer on?
  shuffleLoadingZones: boolean
  //Are Wrinkly Kong's doors locked by some item for your seed?
  lockedWrinklyDoors: boolean
  //What item locks them?
  wrinklyDoorItem: BlueprintRange
  //Is the time of day in Forest in the pool?
  poolTime: boolean
  //Are the various miscellaneous breakable things in the pool?
  poolBreakable: boolean
  //Are balloons in the pool?
  poolBalloons: boolean
}

export interface SettingState {
  settings: SettingCollection
}

interface SettingActions {
  setSetting: (id: string, val: boolean | number) => void
}

export type SettingSlice = SettingState & SettingActions
//#endregion

//#region Hints
export interface HintState {
  /**
   * The collection of foolish hints identified within the game.
   */
  foolish: Record<string, SelectableRegionValues>
  hoard: Record<string, SelectableRegionValues>
}

interface HintActions {
  setFool: (id: string, region: SelectableRegionValues) => void
  setHoard: (id: string, region: SelectableRegionValues) => void
  clearRegion: (id: string) => void
}

export type HintSlice = HintState & HintActions
//#endregion

//#region Ending
export interface EndingState {
  helm1: PearlRange
  helm2: PearlRange
  helm3: PearlRange
  helm4: PearlRange
  helm5: PearlRange
}

interface EndingActions {
  setEnd: (id: keyof EndingState, val: PearlRange) => void
}

export type EndingSlice = EndingState & EndingActions

export interface endingPhase {
  rool1: RoolRange
  rool2: RoolRange
  rool3: RoolRange
  rool4: RoolRange
  rool5: RoolRange
}

interface RoolActions {
  setRool: (id: keyof endingPhase, val: RoolRange) => void
}

export type RoolSlice = endingPhase & RoolActions

//#endregion

//#region UI
export interface UiCollection {
  groupByRegion: boolean,
  hideRed: boolean,
  hideYellow: boolean,
  hideKRool: boolean,
  konglessHintDoorsOff: boolean,
  fungiLobbyOptionOff: boolean
}

export interface UiState {
  ui: UiCollection
}

interface UiActions {
  setUi: (item: keyof UiCollection, val: boolean) => void
}

export type UiSlice = UiState & UiActions

//#endregion

export type Task =
  |''
  |'Keys'
  |'Kremling Kapture'
  |'Golden Bananas'
  |'Blueprints'
  |'Company Coins'
  |'Medals'
  |'Crowns'
  |'Fairies'
  |'Rainbow Coins'
  |'The Bean™'
  |'Pearls'
  |'Bosses'
  |'Bonus Levels'
  |'Barrel Blast Courses'
  |'Get Key 8 only'
  |'Kill the Wabbit'
  |'Complete the DK Rap'
  |'Take Down the Mechfish Agenda'
  |'Round 2 of DK Arcade'
  |'Jetpac'
  |'Defeat the Toy Monster'
  |'Get the Rareware Banana'

export type Level =
  | ''
  | 'DK Isles'
  | 'Jungle Japes'
  | 'Angry Aztec'
  | 'Frantic Factory'
  | 'Gloomy Galleon'
  | 'Fungi Forest'
  | 'Crystal Caves'
  | 'Creepy Castle'
  | 'Hideout Helm'
  | 'Krem Kapture'

export type Boss =
  | ''
  | 'Army Dillo 1'
  | 'Dogadon 1'
  | 'Mad Jack'
  | 'Puftoss'
  | 'Dogadon 2'
  | 'Army Dillo 2'
  | 'Kutout'
  | 'DK Phase of K. Rool'
  | 'Diddy Phase of K. Rool'
  | 'Lanky Phase of K. Rool'
  | 'Tiny Phase of K. Rool'
  | 'Chunky Phase of K. Rool'

export const SelectableRegions = [
  '',
  'DK Island',
  'K. Rool\'s Island',
  'Outer Isles',
  'Japes-Forest Lobbies',
  'Caves-Helm Lobbies',
  'Banana Medals',
  'Japes Lowlands',
  'Japes Hillside',
  'Japes Caves and Mines',
  'Hive Area',
  'Stormy Area',
  'Aztec Caves',
  'Aztec Main Area',
  'Tiny Temple',
  'Llama Temple',
  '5 Door Temple',
  'Factory Start Area',
  'Storage and Arcade Area',
  'Testing Room',
  'R&D Room',
  'Prod Room',
  'Galleon Caves',
  'Lighthouse Area',
  'Shipyard Outskirts',
  'Treasure Room',
  '5 Door Ship',
  'Forest Central Area',
  'Forest Area 1',
  'Forest Area 2',
  'Forest Area 3',
  'Inside the Giant Mushroom',
  'Forest Area 4',
  'Crystal Caves Main',
  'Caves Igloo',
  'Caves Cabins',
  'Creepy Castle Main',
  'Castle Crypt',
  'Castle Dungeon',
  'Various Castle Rooms',
  'Hideout Helm',
  'Bosses'
] as const

export type SelectableRegionValues = (typeof SelectableRegions)[number]

export const Checks = [
  '',
  'Golden Banana',
  'Bonus Barrel',
  'Minecart/Race',
  'Gauntlet/Miniboss',
  'Kong',
  'Shop',
  'Kasplat',
  'Medal',
  'Half-Medal',
  'Fairy',
  'Rainbow Coin',
  'Crown',
  'Wrinkly Door',
  'Boss',
  'Melon Crate',
  'Pearl',
  'The Bean™',
  'Company Coin',
  'Boulder',
  'Enemy',
  'Other Breakable',
  'Balloon'
] as const

export type selectableCheckTypes = (typeof Checks)[number]

export interface LevelState {
  level1: Level
  level2: Level
  level3: Level
  level4: Level
  level5: Level
  level6: Level
  level7: Level
  level8: Level
  key1: boolean
  key2: boolean
  key3: boolean
  key4: boolean
  key5: boolean
  key6: boolean
  key7: boolean
  key8: boolean
}

interface LevelActions {
  setLevel: (index: number, name: Level) => void
  setKey: (index: number, isSet: boolean) => void
}

export type LevelSlice = LevelState & LevelActions

export interface BossState {
  boss1: Boss
  boss2: Boss
  boss3: Boss
  boss4: Boss
  boss5: Boss
  boss6: Boss
  boss7: Boss
  state1: boolean
  state2: boolean
  state3: boolean
  state4: boolean
  state5: boolean
  state6: boolean
  state7: boolean
}

interface BossActions {
  setBoss: (index: number, name: Boss) => void
  setLogicState: (index: number, isSet: boolean) => void
}

export type BossSlice = BossState & BossActions

//#region B. Lockers and Troff 'n' Scoff
interface bLockerCollection {
  bLocker1: GoldBananaRange
  bLocker2: GoldBananaRange
  bLocker3: GoldBananaRange
  bLocker4: GoldBananaRange
  bLocker5: GoldBananaRange
  bLocker6: GoldBananaRange
  bLocker7: GoldBananaRange
  bLocker8: GoldBananaRange
}

interface troffAndScoffCollection {
  troffAndScoff1: TroffAndScoffRange
  troffAndScoff2: TroffAndScoffRange
  troffAndScoff3: TroffAndScoffRange
  troffAndScoff4: TroffAndScoffRange
  troffAndScoff5: TroffAndScoffRange
  troffAndScoff6: TroffAndScoffRange
  troffAndScoff7: TroffAndScoffRange
  troffAndScoff8: TroffAndScoffRange
}

export interface bLockerState {
  bLocker: bLockerCollection
  troffAndScoff: troffAndScoffCollection
}

interface bLockerActions {
  setBLocker: (id: string, val: number) => void
  setTroffAndScoff: (id: string, val: number) => void
}

export type bLockerSlice = bLockerState & bLockerActions
//#endregion

//Begin win conditions region
interface WinConCollection {
  key3And8: boolean
  kRoolChallenge: boolean
  kontracts: boolean
}

export interface WinConState {
  winCondition: WinConCollection
}

interface WinConActions {
  // Narrowed id type to keys of WinConCollection for better type safety.
  setWinCondition: (id: string | number, val: boolean) => void
}


export type WinConSlice = WinConState & WinConActions
//#endregion

//Begin K. Rool Kontracts region
export interface taskCountCollection {
  taskCount1: TroffAndScoffRange
  taskCount2: TroffAndScoffRange
  taskCount3: TroffAndScoffRange
  taskCount4: TroffAndScoffRange
  taskCount5: TroffAndScoffRange
  taskCount6: TroffAndScoffRange
  taskCount7: TroffAndScoffRange
  taskCount8: TroffAndScoffRange
}

export interface TaskState {
  task1: Task
  task2: Task
  task3: Task
  task4: Task
  task5: Task
  task6: Task
  task7: Task
  task8: Task
  taskCount: taskCountCollection
}

interface TaskActions {
  setTask: (index: number, name: Task) => void
  setTaskCount: (id: string, val: number) => void
}

export type TaskSlice = TaskState & TaskActions
//#endregion

//Begin shuffled shop region
interface IslesShopCollection {
  islesSwitchUp: boolean
}
interface japesCranky {
  japesCrankyNoSwitch: boolean
  japesCrankyFunky: boolean
  japesCrankySnide: boolean
}
interface japesFunky {
  japesFunkyCranky: boolean
  japesFunkyNoSwitch: boolean
  japesFunkySnide: boolean
}
interface japesSnide {
  japesSnideCranky: boolean
  japesSnideFunky: boolean
  japesSnideNoSwitch: boolean
}
interface aztecCranky {
  aztecCrankyNoSwitch: boolean
  aztecCrankyFunky: boolean
  aztecCrankyCandy: boolean
  aztecCrankySnide: boolean
}
interface aztecFunky {
  aztecFunkyCranky: boolean
  aztecFunkyNoSwitch: boolean
  aztecFunkyCandy: boolean
  aztecFunkySnide: boolean
}
interface aztecCandy {
  aztecCandyCranky: boolean
  aztecCandyFunky: boolean
  aztecCandyNoSwitch: boolean
  aztecCandySnide: boolean
}
interface aztecSnide {
  aztecSnideCranky: boolean
  aztecSnideFunky: boolean
  aztecSnideCandy: boolean
  aztecSnideNoSwitch: boolean
}
interface factoryCranky {
  factoryCrankyNoSwitch: boolean
  factoryCrankyFunky: boolean
  factoryCrankyCandy: boolean
  factoryCrankySnide: boolean
}
interface factoryFunky {
  factoryFunkyCranky: boolean
  factoryFunkyNoSwitch: boolean
  factoryFunkyCandy: boolean
  factoryFunkySnide: boolean
}
interface factoryCandy {
  factoryCandyCranky: boolean
  factoryCandyFunky: boolean
  factoryCandyNoSwitch: boolean
  factoryCandySnide: boolean
}
interface factorySnide {
  factorySnideCranky: boolean
  factorySnideFunky: boolean
  factorySnideCandy: boolean
  factorySnideNoSwitch: boolean
}
interface galleonCranky {
  galleonCrankyNoSwitch: boolean
  galleonCrankyFunky: boolean
  galleonCrankyCandy: boolean
  galleonCrankySnide: boolean
}
interface galleonFunky {
  galleonFunkyCranky: boolean
  galleonFunkyNoSwitch: boolean
  galleonFunkyCandy: boolean
  galleonFunkySnide: boolean
}
interface galleonCandy {
  galleonCandyCranky: boolean
  galleonCandyFunky: boolean
  galleonCandyNoSwitch: boolean
  galleonCandySnide: boolean
}
interface galleonSnide {
  galleonSnideCranky: boolean
  galleonSnideFunky: boolean
  galleonSnideCandy: boolean
  galleonSnideNoSwitch: boolean
}
interface forestCranky {
  forestCrankyNoSwitch: boolean
  forestCrankyFunky: boolean
  forestCrankySnide: boolean
}
interface forestFunky {
  forestFunkyCranky: boolean
  forestFunkyNoSwitch: boolean
  forestFunkySnide: boolean
}
interface forestSnide {
  forestSnideCranky: boolean
  forestSnideFunky: boolean
  forestSnideNoSwitch: boolean
}
interface cavesCranky {
  cavesCrankyNoSwitch: boolean
  cavesCrankyFunky: boolean
  cavesCrankyCandy: boolean
  cavesCrankySnide: boolean
}
interface cavesFunky {
  cavesFunkyCranky: boolean
  cavesFunkyNoSwitch: boolean
  cavesFunkyCandy: boolean
  cavesFunkySnide: boolean
}
interface cavesCandy {
  cavesCandyCranky: boolean
  cavesCandyFunky: boolean
  cavesCandyNoSwitch: boolean
  cavesCandySnide: boolean
}
interface cavesSnide {
  cavesSnideCranky: boolean
  cavesSnideFunky: boolean
  cavesSnideCandy: boolean
  cavesSnideNoSwitch: boolean
}
interface castleCranky {
  castleCrankyNoSwitch: boolean
  castleCrankyFunky: boolean
  castleCrankyCandy: boolean
  castleCrankySnide: boolean
}
interface castleFunky {
  castleFunkyCranky: boolean
  castleFunkyNoSwitch: boolean
  castleFunkyCandy: boolean
  castleFunkySnide: boolean
}
interface castleCandy {
  castleCandyCranky: boolean
  castleCandyFunky: boolean
  castleCandyNoSwitch: boolean
  castleCandySnide: boolean
}
interface castleSnide {
  castleSnideCranky: boolean
  castleSnideFunky: boolean
  castleSnideCandy: boolean
  castleSnideNoSwitch: boolean
}

export interface ShopState {
  shuffledIslesShops: IslesShopCollection
  shuffledJapesCranky: japesCranky
  shuffledJapesFunky: japesFunky
  shuffledJapesSnide: japesSnide
  shuffledAztecCranky: aztecCranky
  shuffledAztecFunky: aztecFunky
  shuffledAztecCandy: aztecCandy
  shuffledAztecSnide: aztecSnide
  shuffledFactoryCranky: factoryCranky
  shuffledFactoryFunky: factoryFunky
  shuffledFactoryCandy: factoryCandy
  shuffledFactorySnide: factorySnide
  shuffledGalleonCranky: galleonCranky
  shuffledGalleonFunky: galleonFunky
  shuffledGalleonCandy: galleonCandy
  shuffledGalleonSnide: galleonSnide
  shuffledForestCranky: forestCranky
  shuffledForestFunky: forestFunky
  shuffledForestSnide: forestSnide
  shuffledCavesCranky: cavesCranky
  shuffledCavesFunky: cavesFunky
  shuffledCavesCandy: cavesCandy
  shuffledCavesSnide: cavesSnide
  shuffledCastleCranky: castleCranky
  shuffledCastleFunky: castleFunky
  shuffledCastleCandy: castleCandy
  shuffledCastleSnide: castleSnide
}

interface ShopActions {
  setIslesShops: (id: string, val: boolean) => void
  setJapesCranky: (id: string, val: boolean) => void
  setJapesFunky: (id: string, val: boolean) => void
  setJapesSnide: (id: string, val: boolean) => void
  setAztecCranky: (id: string, val: boolean) => void
  setAztecFunky: (id: string, val: boolean) => void
  setAztecCandy: (id: string, val: boolean) => void
  setAztecSnide: (id: string, val: boolean) => void
  setFactoryCranky: (id: string, val: boolean) => void
  setFactoryFunky: (id: string, val: boolean) => void
  setFactoryCandy: (id: string, val: boolean) => void
  setFactorySnide: (id: string, val: boolean) => void
  setGalleonCranky: (id: string, val: boolean) => void
  setGalleonFunky: (id: string, val: boolean) => void
  setGalleonCandy: (id: string, val: boolean) => void
  setGalleonSnide: (id: string, val: boolean) => void
  setForestCranky: (id: string, val: boolean) => void
  setForestFunky: (id: string, val: boolean) => void
  setForestSnide: (id: string, val: boolean) => void
  setCavesCranky: (id: string, val: boolean) => void
  setCavesFunky: (id: string, val: boolean) => void
  setCavesCandy: (id: string, val: boolean) => void
  setCavesSnide: (id: string, val: boolean) => void
  setCastleCranky: (id: string, val: boolean) => void
  setCastleFunky: (id: string, val: boolean) => void
  setCastleCandy: (id: string, val: boolean) => void
  setCastleSnide: (id: string, val: boolean) => void
}

export type ShopSlice = ShopState & ShopActions
//#endregion

//Begin shuffled DK Portal region
interface japesPortals {
  vanilla: boolean
  blastPortal: boolean
  portalNearDiddy: boolean
  outsidePaintingPortal: boolean
  stormyPortal: boolean
  rambiPortal: boolean
  hiveOutsidePortal: boolean
  portalInDiddyMine: boolean
  paintingRoomPortal: boolean
  portalInChunkyMine: boolean
}
interface aztecPortals {
  vanilla: boolean
  firstHalfPortal: boolean
  tinyTempleTopPortal: boolean
  tinyTempleFrontPortal: boolean
  tinyTempleIcePortal: boolean
  tinyTemplePoolPortal: boolean
  secondHalfPortal: boolean
  DK5DTPortal: boolean
  diddy5DTPortal: boolean
  tiny5DTPortal: boolean
  chunky5DTPortal: boolean
  llamaPortal: boolean
  matchGame64Portal: boolean
  quicksandTunnelPortal: boolean
}
interface factoryPortals {
  vanilla: boolean
  portalInRAndD: boolean
  storagePortal: boolean
  powerHutPortal: boolean
  upperProdPortal: boolean
  crusherPortal: boolean
  freeChunkyPortal: boolean
  arcadePortal: boolean
}
interface galleonPortals {
  vanilla: boolean
  underwater: boolean
  tinyKasplatPortal: boolean
  lighthousePortal: boolean
  whompsFortressPortal: boolean
  chunkyShipPortal: boolean
  lanky5DSPortal: boolean
}
interface forestPortals {
  vanilla: boolean
  millTopPortal: boolean
  frontMillPortal: boolean
  backMillPortal: boolean
  thornvineTopPortal: boolean
  area2Portal: boolean
  shroomLevel2Portal: boolean
  shroomTopPortal: boolean
  lankyShroomTopPortal: boolean
  area4Portal: boolean
}
interface cavesPortals {
  vanilla: boolean
  gonePortal: boolean
  bigRockPortal: boolean
  DK5DIPortal: boolean
  tiny5DIPortal: boolean
  DK5DCPortal: boolean
  tiny5DCPortal: boolean
  diddyUpperCabinPortal: boolean
}
interface castlePortals {
  vanilla: boolean
  treePortal: boolean
  treeChunkyPortal: boolean
  cryptOutsidePortal: boolean
  DKCryptPortal: boolean
  diddyCryptPortal: boolean
  chunkyCryptPortal: boolean
  mausoleumPortal: boolean
  museumPortal: boolean
  ballroomPortal: boolean
  libraryBackPortal: boolean
  windTunnelPortal: boolean
}

export interface PortalState {
  shuffledJapesPortals: japesPortals
  shuffledAztecPortals: aztecPortals
  shuffledFactoryPortals: factoryPortals
  shuffledGalleonPortals: galleonPortals
  shuffledForestPortals: forestPortals
  shuffledCavesPortals: cavesPortals
  shuffledCastlePortals: castlePortals
}

interface PortalActions {
  setJapesPortal: (id: string, val: boolean) => void
  setAztecPortal: (id: string, val: boolean) => void
  setFactoryPortal: (id: string, val: boolean) => void
  setGalleonPortal: (id: string, val: boolean) => void
  setForestPortal: (id: string, val: boolean) => void
  setCavesPortal: (id: string, val: boolean) => void
  setCastlePortal: (id: string, val: boolean) => void
}

export type PortalSlice = PortalState & PortalActions
//#endregion

//Begin shuffled Simian Slam region
interface japesSlam {
  noSlam: boolean
  greenSlam: boolean
  blueSlam: boolean
  redSlam: boolean
}
interface aztecSlam {
  noSlam: boolean
  greenSlam: boolean
  blueSlam: boolean
  redSlam: boolean
}
interface factorySlam {
  noSlam: boolean
  greenSlam: boolean
  blueSlam: boolean
  redSlam: boolean
}
interface galleonSlam {
  noSlam: boolean
  greenSlam: boolean
  blueSlam: boolean
  redSlam: boolean
}
interface forestSlam {
  noSlam: boolean
  greenSlam: boolean
  blueSlam: boolean
  redSlam: boolean
}
interface cavesSlam {
  noSlam: boolean
  greenSlam: boolean
  blueSlam: boolean
  redSlam: boolean
}
interface castleSlam {
  noSlam: boolean
  greenSlam: boolean
  blueSlam: boolean
  redSlam: boolean
}

export interface SlamState {
  japesSlam: japesSlam
  aztecSlam: aztecSlam
  factorySlam: factorySlam
  galleonSlam: galleonSlam
  forestSlam: forestSlam
  cavesSlam: cavesSlam
  castleSlam: castleSlam
}

interface SlamActions {
  setJapesSlam: (id: string, val: boolean) => void
  setAztecSlam: (id: string, val: boolean) => void
  setFactorySlam: (id: string, val: boolean) => void
  setGalleonSlam: (id: string, val: boolean) => void
  setForestSlam: (id: string, val: boolean) => void
  setCavesSlam: (id: string, val: boolean) => void
  setCastleSlam: (id: string, val: boolean) => void
}

export type SlamSlice = SlamState & SlamActions
//#endregion

//Begin locked Wrinkly Kong doors region.
interface WrinklyDoorCollection {
  jungleJapes: TroffAndScoffRange
  angryAztec: TroffAndScoffRange
  franticFactory: TroffAndScoffRange
  gloomyGalleon: TroffAndScoffRange
  fungiForest: TroffAndScoffRange
  crystalCaves: TroffAndScoffRange
  creepyCastle: TroffAndScoffRange
}

export interface WrinklyDoorState {
  wrinklyDoors: WrinklyDoorCollection
}

interface WrinklyDoorActions {
  setWrinklyDoorCount: (id: string, val: number) => void
}

export type WrinklyDoorSlice = WrinklyDoorState & WrinklyDoorActions
//#endregion

export type AllSlice = CheckSlice &
  MoveSlice &
  ConsumablesSlice &
  ForestTimeSlice &
  SwitchSlice &
  BarrierSlice &
  SettingSlice &
  LevelSlice &
  bLockerSlice &
  BossSlice &
  HintSlice &
  FastCheckSlice &
  EndingSlice &
  RoolSlice &
  UiSlice &
  WinConSlice &
  ShopSlice &
  PortalSlice &
  SlamSlice &
  WrinklyDoorSlice &
  TaskSlice

export const donkResetFns = new Set<() => void>()

export const resetAllSlices = (): void => {
  donkResetFns.forEach((resetFn) => {
    resetFn()
  })
}
