import CratePool from '@renderer/components/pools/Crates'
import { useGalleonLighthousePlatform, useGalleonSeasickShip, useGalleonLighthouseInside } from '@renderer/hooks/galleon'
import { useShuffleCrates } from '@renderer/hooks/settings'
import { useDive, useLanky, usePunch, useClimbing } from '@renderer/hooks/kongs'
import GalleonCheck from '../check'

const Shuffled: React.FC = () => {
const canReachLighthouseOuter = useGalleonLighthousePlatform()
const canReachLighthouse = useGalleonLighthouseInside()
const canReachChunkyShip = useGalleonSeasickShip()
const hasDiving = useDive()
const hasLanky = useLanky()
const hasPrimatePunch = usePunch()
const hasClimbing = useClimbing()
  return (
    <CratePool>
      <GalleonCheck
        id={24001}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Bottom of the Lighthouse"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouse.in}
        canGetBreak={canReachLighthouse.out}
      />
      <GalleonCheck
        id={24017}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near Diddy's barrel on the Lighthouse"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouseOuter.in}
        canGetBreak={canReachLighthouseOuter.out}
      />
      <GalleonCheck
        id={24018}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Near DK's pad on the Lighthouse"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouseOuter.in}
        canGetBreak={canReachLighthouseOuter.out}
      />
      <GalleonCheck
        id={24019}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Next to the ladder on the Lighthouse"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouseOuter.in}
        canGetBreak={canReachLighthouseOuter.out}
      />
      <GalleonCheck
        id={24020}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Under the Enguarde box"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouseOuter.in && hasLanky && hasDiving.in}
        canGetBreak={canReachLighthouseOuter.out && hasLanky && hasDiving.out}
      />
      <GalleonCheck
        id={24021}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In the alcove locked by an Enguarde icon"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouseOuter.in && hasLanky && hasDiving.in}
        canGetBreak={canReachLighthouseOuter.out && hasLanky && hasDiving.out}
      />
      <GalleonCheck
        id={24022}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In front of the Mermaid's house"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouseOuter.in && hasLanky && hasDiving.in}
        canGetBreak={canReachLighthouseOuter.out && hasLanky && hasDiving.out}
      />
      <GalleonCheck
        id={24023}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Underneath Diddy's barrel on the Lighthouse"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouseOuter.in}
        canGetBreak={canReachLighthouseOuter.out}
      />
      <GalleonCheck
        id={24025}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Behind Snide's"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouseOuter.in}
        canGetBreak={canReachLighthouseOuter.out}
      />
      <GalleonCheck
        id={24033}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 1, on the Lighthouse"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouseOuter.in}
        canGetBreak={canReachLighthouseOuter.out}
      />
      <GalleonCheck
        id={24037}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 3, at Snide's"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouseOuter.in}
        canGetBreak={canReachLighthouseOuter.out}
      />
      <GalleonCheck
        id={24040}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Vanilla Warp 5, on the Lighthouse"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouseOuter.in}
        canGetBreak={canReachLighthouseOuter.out}
      />
      <GalleonCheck
        id={24042}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Left of Chunky's ship exit"
        region="Lighthouse Area"
        canGetLogic={canReachChunkyShip.in}
        canGetBreak={canReachChunkyShip.out}
      />
      <GalleonCheck
        id={24043}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In front of Chunky's ship exit"
        region="Lighthouse Area"
        canGetLogic={canReachChunkyShip.in}
        canGetBreak={canReachChunkyShip.out}
      />
      <GalleonCheck
        id={24044}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Right of Chunky's ship exit"
        region="Lighthouse Area"
        canGetLogic={canReachChunkyShip.in}
        canGetBreak={canReachChunkyShip.out}
      />
      <GalleonCheck
        id={24045}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: In the corner of Chunky's ship"
        region="Lighthouse Area"
        canGetLogic={canReachChunkyShip.in}
        canGetBreak={canReachChunkyShip.out}
      />
      <GalleonCheck
        id={24046}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Behind the pyramid of non-spinning barrels"
        region="Lighthouse Area"
        canGetLogic={canReachChunkyShip.in && hasPrimatePunch}
        canGetBreak={canReachChunkyShip.out && hasPrimatePunch}
      />
      <GalleonCheck
        id={24047}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Behind the spinning barrels"
        region="Lighthouse Area"
        canGetLogic={canReachChunkyShip.in && hasPrimatePunch}
        canGetBreak={canReachChunkyShip.out && hasPrimatePunch}
      />
      <GalleonCheck
        id={24048}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Bottom left of the lighthouse"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouse.in}
        canGetBreak={canReachLighthouse.out}
      />
      <GalleonCheck
        id={24049}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Back right of the lighthouse"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouse.in}
        canGetBreak={canReachLighthouse.out}
      />
      <GalleonCheck
        id={24050}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Bottom back of the Whomp's Fortress ripoff area"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouse.in && hasClimbing}
        canGetBreak={canReachLighthouse.out && hasClimbing}
      />
      <GalleonCheck
        id={24051}
        checkType="Melon Crate"
        name="Shuffled Melon Crate: Top of the Whomp's Fortress ripoff area"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouse.in && hasClimbing}
        canGetBreak={canReachLighthouse.out && hasClimbing}
      />
    </CratePool>
  )
}

const LighthouseCrates: React.FC = () => (useShuffleCrates() ? <Shuffled /> : null)
export default LighthouseCrates
