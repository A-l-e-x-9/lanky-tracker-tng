import { useShallow } from 'zustand/react/shallow'

import useDonkStore from '@renderer/store'
import { BananaportRange } from '@renderer/store/common'
import GeneratorSettings from './GeneratorSettings'
import { useForestTime, useGalleonTideStartHigh, useForestTimeSwitches } from '@renderer/hooks/settings'
import ShuffledShops from './ShuffledShops'
import SlamShuffler from './ProgressiveSlams'
import ShuffledDKPortals from './ShuffledDKPortals'
import LoadingZoneRandomizer from './LZR'
import LockedWrinklyDoors from './locked-wrinkly-doors'

const timeToString = (time: BananaportRange): string => {
  switch (time) {
    case -1:
      return 'X'
    case 0:
      return '☼'
    case 1:
      return '☽'
    default:
      return '☼☽'
  }
}

const nextTime = (time: BananaportRange): BananaportRange => {
  switch (time) {
    case 0:
      return 1
    case 1:
      return 2
    default:
      return 0
  }
}

const prevTime = (time: BananaportRange): BananaportRange => {
  switch (time) {
    case 0:
      return 2
    case 1:
      return 0
    default:
      return 1
  }
}

const RuntimeSettings: React.FC = () => {
  const forestTime = useForestTime()
  const galleonHighTide = useGalleonTideStartHigh()
  const [setSetting, activeForestTimeSwitches] = useDonkStore(useShallow((state) => [state.setSetting, state.forestTime]))

  const handleClick = (): void => {
    setSetting('forestTime', nextTime(forestTime))
  }
  const handleContextClick = (e: React.MouseEvent<HTMLSpanElement, MouseEvent>): void => {
    e.preventDefault()
    setSetting('forestTime', prevTime(forestTime))
  }

  const handleWheel = (e: React.WheelEvent<HTMLImageElement>): void => {
    if (e.deltaY >= 0) {
      setSetting('forestTime', nextTime(forestTime))
    } else {
      setSetting('forestTime', prevTime(forestTime))
    }
  }

  const shopShuffler = useDonkStore(useShallow((state) => state.settings.shuffleShops)) ? '' : 'shop-shuffler'
  const portalShuffler = useDonkStore(useShallow((state) => state.settings.shuffleDKPortals)) ? '' : 'portal-shuffler'
  const lzrShuffler = useDonkStore(useShallow((state) => state.settings.shuffleLoadingZones)) ? '' : 'lzr-shuffler'
  const slamShuffler = useDonkStore(useShallow((state) => state.settings.progressiveSlams)) ? '' : 'slam-shuffler'
  const wrinklyDoorShuffler = useDonkStore(useShallow((state) => state.settings.lockedWrinklyDoors)) ? '' : 'locked-wrinkly'
  const forestTimeInRotation = useForestTimeSwitches()
  
  if (forestTimeInRotation) {
    switch (activeForestTimeSwitches) {
      case activeForestTimeSwitches.day && !activeForestTimeSwitches.night:
        forestTime = 0
      case !activeForestTimeSwitches.day && activeForestTimeSwitches.night:
        forestTime = 1
      case activeForestTimeSwitches.day && activeForestTimeSwitches.night:
        forestTime = 2
      default:
        forestTime = -1
      
    }
  }

  return (
    <section className="runtime-settings">
      <div>
        <h4>Settings</h4>
        <GeneratorSettings />
        <p>Current Galleon Tide:</p>
        <span className="check-icon" onClick={() => setSetting('galleonHighTide', !galleonHighTide)} title={galleonHighTide ? "High: The Cannon Game, Lighthouse, Seal Race, and Gold Towers are available, as is Snide's" : "Low: Diddy's, Lanky's, and Chunky's 5DS rooms can be reached, as can Kevin"}>
          {galleonHighTide ? '🠱' : '🠳'}
        </span>
        <p className={forestTimeInRotation ? "foolish" : ""}>Current Forest Time:</p>
        <span className={forestTimeInRotaton ? "foolish dont-click" : "check-icon"} onClick={forestTimeInRotation ? handleClick} onContextMenu={forestTimeInRotation ? handleContextClick : } onWheel={forestTimeInRotation ? handleWheel : } title={forestTime === -1 ? 'All time-specific barriers are closed. Only available if Forest time is in the rotation.' : forestTime === 0 ? "Day: The Main Mill of Area 1 is available, as are Snide's and the Rabbit" : forestTime === 1 ? "Night: Area 1's smaller mill rooms and Thornvine Barn are open, as are Chunky's Kasplat and the Owl Race" : "Dusk: All time-specific barriers are open."}>
          {timeToString(forestTime)}
        </span>
        <p className={`${shopShuffler}`}>Shuffled Shops:</p>
        <ShuffledShops />
        <p className={`${slamShuffler}`}>Progressive Slams:</p>
        <SlamShuffler />
        <p className={`${portalShuffler}`}>Shuffled DK Portals:</p>
        <ShuffledDKPortals />
        <p className={`${lzrShuffler}`}>Loading Zone Randomizer:</p>
        <LoadingZoneRandomizer />
        <p className={`${wrinklyDoorShuffler}`}>Wrinkly Doors:</p>
        <LockedWrinklyDoors />
      </div>
    </section>
  )
}

export default RuntimeSettings
