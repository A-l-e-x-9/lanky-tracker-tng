import BalloonPool from '@renderer/components/pools/Balloons'
import CavesCheck from '../check'
import { useCavesIgloo } from '@renderer/hooks/caves'
import { useBongos, useGuitar, useTrombone, useSax, useTriangle, useCoconut, usePeanut, useGrape, useFeather, usePineapple, useBalloon } from '@renderer/hooks/kongs'

const IglooBalloons: React.FC = () => {
const canGetInto5DI = useCavesIgloo()
const hasBongoes = useBongos()
const hasCoconuts = useCoconut()
const hasGuitar = useGuitar()
const hasPeanuts = usePeanut()
const hasTrombone = useTrombone()
const hasGrapes = useGrape()
const hasBalloon = useBalloon()
const hasSax = useSax()
const hasFeathers = useFeather()
const hasTriangle = useTriangle()
const hasPineapples = usePineapple()
  return (
    <BalloonPool>
      <CavesCheck
        id={66902}
        checkType="Balloon"
        name="DK's balloon in his 5DI room"
        region="Caves Igloo"
        canGetLogic={canGetInto5DI.in && hasBongoes && hasCoconuts}
        canGetBreak={canGetInto5DI.out && hasBongoes && hasCoconuts}
      />
      <CavesCheck
        id={66905}
        checkType="Balloon"
        name="Diddy's balloon in his 5DI room"
        region="Caves Igloo"
        canGetLogic={canGetInto5DI.in && hasGuitar && hasPeanuts}
        canGetBreak={canGetInto5DI.out && hasGuitar && hasPeanuts}
      />
      <CavesCheck
        id={66907}
        checkType="Balloon"
        name="Lanky's balloon in his 5DI room"
        region="Caves Igloo"
        canGetLogic={canGetInto5DI.in && hasTrombone && hasBalloon && hasGrapes}
        canGetBreak={canGetInto5DI.out && hasTrombone && hasGrapes}
      />
      <CavesCheck
        id={66911}
        checkType="Balloon"
        name="Tiny's balloon in her 5DI room"
        region="Caves Igloo"
        canGetLogic={canGetInto5DI.in && hasSax && hasFeathers}
        canGetBreak={canGetInto5DI.out && hasSax && hasFeathers}
      />
      <CavesCheck
        id={66915}
        checkType="Balloon"
        name="Chunky's balloon in his 5DI room (being driven by VerdantAsh to drink...)"
        region="Caves Igloo"
        canGetLogic={canGetInto5DI.in && hasTriangle && hasPineapples}
        canGetBreak={canGetInto5DI.out && hasTriangle && hasPineapples}
      />
    </BalloonPool>
  )
}

export default IglooBalloons
