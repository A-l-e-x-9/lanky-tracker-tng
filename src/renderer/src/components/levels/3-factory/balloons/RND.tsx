import BalloonPool from '@renderer/components/pools/Balloons'
import FactoryCheck from '../check'
import { useFactoryTesting, useChunkyKaijuGb } from '@renderer/hooks/factory'
import { useGuitar, useTrombone, useCoconut, usePeanut, useGrape, usePineapple } from '@renderer/hooks/kongs'

const RNDBalloons: React.FC = () => {
const canReachTesting = useFactoryTesting()
const hasGuitar = useGuitar()
const hasTrombone = useTrombone()
const canReachToyMonster = useChunkyKaijuGb()
const hasCoconuts = useCoconut()
const hasPeanuts = usePeanut()
const hasGrapes = useGrape()
const hasPineapples = usePineapples()
  return (
    <BalloonPool>
      <FactoryCheck
        id={36902}
        checkType="Balloon"
        name="DK's balloon at the hatch to his power hut"
        region="R&D Room"
        canGetLogic={canReachTesting.in && hasCoconuts}
        canGetBreak={canReachTesting.out && hasCoconuts}
      />
      <FactoryCheck
        id={36903}
        checkType="Balloon"
        name="Diddy's balloon 0 in his pincode room"
        region="R&D Room"
        canGetLogic={canReachTesting.in && hasGuitar && hasPeanuts}
        canGetBreak={canReachTesting.out && hasGuitar && hasPeanuts}
      />
      <FactoryCheck
        id={36904}
        checkType="Balloon"
        name="Diddy's balloon 1 in his pincode room"
        region="R&D Room"
        canGetLogic={canReachTesting.in && hasGuitar && hasPeanuts}
        canGetBreak={canReachTesting.out && hasGuitar && hasPeanuts}
      />
      <FactoryCheck
        id={36905}
        checkType="Balloon"
        name="Diddy's balloon 2 in his pincode room"
        region="R&D Room"
        canGetLogic={canReachTesting.in && hasGuitar && hasPeanuts}
        canGetBreak={canReachTesting.out && hasGuitar && hasPeanuts}
      />
      <FactoryCheck
        id={36906}
        checkType="Balloon"
        name="Lanky's balloon at that damn piano game"
        region="R&D Room"
        canGetLogic={canReachTesting.in && hasTrombone && hasGrapes}
        canGetBreak={canReachTesting.out && hasTrombone && hasGrapes}
      />
      <FactoryCheck
        id={36914}
        checkType="Balloon"
        name="Chunky's balloon in the Toy Monster's room"
        region="R&D Room"
        canGetLogic={canReachToyMonster.in && hasPineapples}
        canGetBreak={canReachToyMonster.out && hasPineapples}
      />
    </BalloonPool>
  )
}

export default RNDBalloons
