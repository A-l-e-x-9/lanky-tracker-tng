import BalloonPool from '@renderer/components/pools/Balloons'
import GalleonCheck from '../check'
import { useGalleonLighthouseArea, useGalleonLighthouseInside, useGalleonLowTide, useGalleonHighTide, useGalleonSeasickShip } from '@renderer/hooks/galleon'
import { useCannons, useVine, useSniper, useCoconut, usePeanut, useRocket, useFeather, useHighGrab } from '@renderer/hooks/kongs'
import { useBananaportAll } from '@renderer/hooks/settings'

const LighthouseBalloons: React.FC = () => {
const canReachLighthouseArea = useGalleonLighthouseArea()
const canGetInLighthouse = useGalleonLighthouseInside()
const hasAllBananaports = useBananaportAll()
const lowTide = useGalleonLowTide()
const highTide = useGalleonHighTide()
const hasChunkyShip = useGalleonSeasickShip()
const hasCannons = useCannons()
const hasVines = useVine()
const hasSniper = useSniper()
const hasCoconuts = useCoconut()
const hasPeanuts = usePeanut()
const hasJetbarrel = useRocket()
const hasFeathers = useFeather()
const highGrab = useHighGrab()
  return (
    <BalloonPool>
      <GalleonCheck
        id={46900}
        checkType="Balloon"
        name="DK's balloon outside the Lighthouse"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouseArea.in && hasCoconuts}
        canGetBreak={canReachLighthouseArea.out && hasCoconuts}
      />
      <GalleonCheck
        id={46902}
        checkType="Balloon"
        name="DK's balloon in the Lighthouse"
        region="Lighthouse Area"
        canGetLogic={canGetInLighthouse.in && hasCoconuts}
        canGetBreak={canGetInLighthouse.out && hasCoconuts}
      />
      <GalleonCheck
        id={46904}
        checkType="Balloon"
        name="Diddy's balloon over the Seal's cage"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouseArea.in && (hasJetbarrel || hasSniper) && hasPeanuts}
        canGetBreak={canReachLighthouseArea.out && hasPeanuts}
      />
      <GalleonCheck
        id={46909}
        checkType="Balloon"
        name="Kevin's balloon"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouseArea.in && lowTide && hasFeathers}
        canGetBreak={canReachLighthouseArea.out && hasChunkyShip && hasFeathers} //A trick shot off Chunky's ship can do it, too!
      />
      <GalleonCheck
        id={46910}
        checkType="Balloon"
        name="Tiny's balloon in front of Snide's"
        region="Lighthouse Area"
        canGetLogic={canReachLighthouseArea.in && (highTide || (hasAllBananaports && hasCannons && hasVines) && hasFeathers)}
        canGetBreak={canReachLighthouseArea.out && (highGrab || hasJetbarrel || hasChunkyShip) && hasFeathers)}
      />
    </BalloonPool>
  )
}

export default LighthouseBalloons
