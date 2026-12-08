import BalloonPool from '@renderer/components/pools/Balloons'
import JapesCheck from '../check'
import { useTinyStumpGb } from '@renderer/hooks/japes'
import { useFeather } from '@renderer/hooks/kongs'

const TinyHiveBalloon: React.FC = () => {
const canGetInHive = useTinyStumpGb()
const hasAGun = useFeather()
  return (
    <BalloonPool>
      <JapesCheck
        id={16914}
        checkType="Balloon"
        name="Tiny balloon in the Hive's first room"
        region="Hive Area"
        canGetLogic={canGetInHive.in && hasAGun}
        canGetBreak={canGetInHive.out && hasAGun}
      />
    </BalloonPool>
  )
}

export default TinyHiveBalloon
