import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'

import { useIsSwitchsanity } from '@renderer/hooks/settings'
import SwitchsanitySwitch from './SwitchsanitySwitch'

import chunkyKongIcon from '../../assets/images/chunky.png'
import chunkyGunIcon from '../../assets/images/chunky_gun.png'
import chunkyMoveIcon from '../../assets/images/chunky_move.png'
import chunkyMusicIcon from '../../assets/images/chunky_inst.png'
import chunkyPadIcon from '../../assets/images/chunkypad.png'
import diddyKongIcon from '../../assets/images/diddy.png'
import diddyGunIcon from '../../assets/images/diddy_gun.png'
import diddyMusicIcon from '../../assets/images/diddy_inst.png'
import diddyMoveIcon from '../../assets/images/diddy_move.png'
import dkKongIcon from '../../assets/images/dk.png'
import dkGunIcon from '../../assets/images/dk_gun.png'
import dkMusicIcon from '../../assets/images/dk_inst.png'
import dkMoveIcon from '../../assets/images/dk_move.png'
import dkPadIcon from '../../assets/images/dkpad.png'
import lankyKongIcon from '../../assets/images/lanky.png'
import lankyGunIcon from '../../assets/images/lanky_gun.png'
import lankyMusicIcon from '../../assets/images/lanky_inst.png'
import lankyPadIcon from '../../assets/images/lankypad.png'
import tinyKongIcon from '../../assets/images/tiny.png'
import tinyGunIcon from '../../assets/images/tiny_gun.png'
import tinyMusicIcon from '../../assets/images/tiny_inst.png'
import tinyPadIcon from '../../assets/images/tinypad.png'
import anyGunIcon from '../../assets/images/hard_shoot.png'
import anyInstIcon from '../../assets/images/candy.png'

const allKong = [dkKongIcon, diddyKongIcon, lankyKongIcon, tinyKongIcon, chunkyKongIcon]
const allGun = [dkGunIcon, diddyGunIcon, lankyGunIcon, tinyGunIcon, chunkyGunIcon, anyGunIcon]
const allMusic = [dkMusicIcon, diddyMusicIcon, lankyMusicIcon, tinyMusicIcon, chunkyMusicIcon, anyInstIcon]
const freeTiny = [diddyMoveIcon, chunkyMoveIcon]

const SwitchsanitySelector: React.FC = () => {
  const [switches] = useDonkStore(useShallow((state) => [state.switchsanitySwitches]))
  const isSwitchsanity = useIsSwitchsanity()
  if (isSwitchsanity) {
  return (
    <details id="switchsanity-settings" open="open">
    <summary>Switchsanity</summary>
    <details open="open">
    <summary>Isles:</summary>
    <section>
      <p>To activate the Diddy Barrel in Isles:</p>
      <SwitchsanitySwitch
        currValue={switches.islesTrombone}
        storeKey="islesTrombone"
        images={allMusic}
      />
      <p>To take down the gongs in Aztec Lobby (only relevant if Auto-Finish Bonus Barrels is off):</p>
      <SwitchsanitySwitch
        currValue={switches.islesAztecGongs}
        storeKey="islesAztecGongs"
        images={freeTiny}
      />
      <p>To get Chunky's hint in Aztec Lobby:</p>
      <SwitchsanitySwitch
        currValue={switches.islesAztec}
        storeKey="islesAztec"
        images={allGun}
      />
      <p>To get the infamous Forest Lobby fairy:</p>
      <SwitchsanitySwitch currValue={switches.islesForest} storeKey="islesForest" images={allGun} />
      <p>To take down the wall with Lanky's Kasplat in Caves Lobby:</p>
      <SwitchsanitySwitch
        currValue={switches.islesCavesLeft}
        storeKey="islesCavesLeft"
        images={freeTiny}
      />
      <p>To take down the wall with the lava room in Caves Lobby:</p>
      <SwitchsanitySwitch
        currValue={switches.islesCavesRight}
        storeKey="islesCavesRight"
        images={freeTiny}
      />
      <p>To reach the top of Krem Isle:</p>
      <SwitchsanitySwitch
        currValue={switches.islesMonkeyport}
        storeKey="islesMonkeyport"
        images={[tinyPadIcon, dkPadIcon, lankyPadIcon]}
      />
      <p>To activate the ropes in Helm Lobby:</p>
      <SwitchsanitySwitch
        currValue={switches.islesHelm}
        storeKey="islesHelm"
        images={[
          chunkyPadIcon,
          dkMoveIcon,
          diddyMoveIcon,
          dkMusicIcon,
          diddyMusicIcon,
          lankyMusicIcon,
          tinyMusicIcon,
          chunkyMusicIcon
        ]}
      />
    </section>
    </details>
    <details open="open">
    <summary>Japes:</summary>
    <section>
      <p>To open Diddy's early tunnel:</p>
      <SwitchsanitySwitch currValue={switches.japesSide} storeKey="japesSide" images={allGun} />
      <p>To free Diddy:</p>
      <SwitchsanitySwitch currValue={switches.freeDiddy} storeKey="freeDiddy" images={allGun} />
      <p>To open the Painting Room:</p>
      <SwitchsanitySwitch
        currValue={switches.japesPainting}
        storeKey="japesPainting"
        images={allGun}
      />
      <p>To open the Hive Area:</p>
      <SwitchsanitySwitch currValue={switches.japesHive} storeKey="japesHive" images={allGun} />
      <p>To open the Rambi Cage:</p>
      <SwitchsanitySwitch currValue={switches.japesRambi} storeKey="japesRambi" images={allGun} />
    </section>
    </details>
    <details open="open">
    <summary>Aztec:</summary>
    <section>
      <p>To get DK's Kasplat:</p>
      <SwitchsanitySwitch
        currValue={switches.aztecBlueprint}
        storeKey="aztecBlueprint"
        images={allGun}
      />
      <p>To free Tiny:</p>
      <SwitchsanitySwitch currValue={switches.freeTiny} storeKey="freeTiny" images={freeTiny} />
      <p>To gain access to the second half:</p>
      <SwitchsanitySwitch currValue={switches.aztecBack} storeKey="aztecBack" images={allMusic} />
      <p>To reveal the Gong Tower:</p>
      <SwitchsanitySwitch
        currValue={switches.aztecGongs}
        storeKey="aztecGongs"
        images={freeTiny}
      />
      <p>To enter Llama Temple 1:</p>
      <SwitchsanitySwitch currValue={switches.aztecLlama1} storeKey="aztecLlama1" images={allGun} />
      <p>To enter Llama Temple 2:</p>
      <SwitchsanitySwitch currValue={switches.aztecLlama2} storeKey="aztecLlama2" images={allGun} />
      <p>To enter Llama Temple 3:</p>
      <SwitchsanitySwitch currValue={switches.aztecLlama3} storeKey="aztecLlama3" images={allGun} />
      <p>To free Lanky:</p>
      <SwitchsanitySwitch currValue={switches.freeLanky} storeKey="freeLanky" images={allMusic} />
      <p>To open the quicksand tunnel:</p>
      <SwitchsanitySwitch
        currValue={switches.aztecDeadEnd}
        storeKey="aztecDeadEnd"
        images={allKong}
      />
    </section>
    </details>
    <details open="open">
    <summary>Factory:</summary>
    <section>
      <p>To reveal the Dark Room:</p>
      <SwitchsanitySwitch
        currValue={switches.factoryDarkRoom}
        storeKey="factoryDarkRoom"
        images={freeTiny}
      />
      <p>To reveal the Bonus Barrel near the arcade:</p>
      <SwitchsanitySwitch
        currValue={switches.factoryArcade}
        storeKey="factoryArcade"
        images={freeTiny}
      />
      <p>To reach the Toy Monster in R&D:</p>
      <SwitchsanitySwitch
        currValue={switches.factoryToyMonster}
        storeKey="factoryToyMonster"
        images={freeTiny}
      />
    </section>
    </details>
    <details open="open">
    <summary>Galleon:</summary>
    <section>
      <p>To open Lighthouse Area:</p>
      <SwitchsanitySwitch
        currValue={switches.galleonLighthouse}
        storeKey="galleonLighthouse"
        images={allGun}
      />
      <p>To open Outskirts Area:</p>
      <SwitchsanitySwitch
        currValue={switches.galleonOutskirts}
        storeKey="galleonOutskirts"
        images={allGun}
      />
      <p>To reach the Cannon Game:</p>
      <SwitchsanitySwitch
        currValue={switches.galleonCannon}
        storeKey="galleonCannon"
        images={allGun}
      />
    </section>
    </details>
    <details open="open">
    <summary>Forest:</summary>
    <section>
      <p>First switch to open Area 2:</p>
      <SwitchsanitySwitch currValue={switches.forestBean1} storeKey="forestBean1" images={allGun} />
      <p>Second switch to open Area 2:</p>
      <SwitchsanitySwitch currValue={switches.forestBean2} storeKey="forestBean2" images={allGun} />
      <p>To reach Area 4:</p>
      <SwitchsanitySwitch
        currValue={switches.forestOwlTree}
        storeKey="forestOwlTree"
        images={allGun}
      />
    </section>
    </details>
    <details open="open">
    <summary>Caves:</summary>
    <section>
      <p>To reach the Gone room at the start:</p>
      <SwitchsanitySwitch
        currValue={switches.cavesGone}
        storeKey="cavesGone"
        images={freeTiny}
      />
      <p>To reach Snide's:</p>
      <SwitchsanitySwitch
        currValue={switches.cavesSnide}
        storeKey="cavesSnide"
        images={freeTiny}
      />
      <p>To reach the big boulder room:</p>
      <SwitchsanitySwitch
        currValue={switches.cavesBoulder}
        storeKey="cavesBoulder"
        images={freeTiny}
      />
    </section>
    </details>
    </details>
  )
  }
}

export default SwitchsanitySelector
