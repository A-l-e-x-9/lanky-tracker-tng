import DropPool from '@renderer/components/pools/Drops'
import { useDefeatToughEnemy, useDefeatZinger } from '@renderer/hooks/enemies'
import { useJapesMine, useSlamJapes } from '@renderer/hooks/japes'
import { useCharge } from '@renderer/hooks/kongs'
import JapesCheck from '../check'

const CaveEnemies: React.FC = () => {
  const canSlam = useSlamJapes()
  const mine = useJapesMine()
  const klump = useDefeatToughEnemy()
  const charge = useCharge()
  const isZinger = useDefeatZinger()
  return (
    <DropPool>
      <JapesCheck
        id={1325}
        checkType="Enemy"
        name="Diddy's Mountain Start Area Enemy 0"
        region="Japes Caves and Mines"
        canGetLogic={mine.in}
        canGetBreak={mine.out}
      />
      <JapesCheck
        id={1326}
        checkType="Enemy"
        name="Diddy's Mountain Start Area Enemy 1"
        region="Japes Caves and Mines"
        canGetLogic={mine.in}
        canGetBreak={mine.out}
      />
      <JapesCheck
        id={1327}
        checkType="Enemy"
        name="Diddy's Mountain Start Area Enemy 2"
        region="Japes Caves and Mines"
        canGetLogic={mine.in}
        canGetBreak={mine.out}
      />
      <JapesCheck
        id={1328}
        checkType="Enemy"
        name="Diddy's Mountain Start Area Enemy 3"
        region="Japes Caves and Mines"
        canGetLogic={mine.in && isZinger.in}
        canGetBreak={mine.out && isZinger.out}
      />
      <JapesCheck
        id={1329}
        checkType="Enemy"
        name="Diddy's Mountain Start Area Enemy 4"
        region="Japes Caves and Mines"
        canGetLogic={mine.in && isZinger.in}
        canGetBreak={mine.out && isZinger.out}
      />
      <JapesCheck
        id={1330}
        checkType="Enemy"
        name="Diddy's Mountain Enemy 0 at the Gate"
        region="Japes Caves and Mines"
        canGetLogic={mine.in && isZinger.in}
        canGetBreak={mine.out && isZinger.out}
      />
      <JapesCheck
        id={1331}
        checkType="Enemy"
        name="Diddy's Mountain Enemy 1 at the Gate"
        region="Japes Caves and Mines"
        canGetLogic={mine.in && isZinger.in}
        canGetBreak={mine.out && isZinger.out}
      />
      <JapesCheck
        id={1332}
        checkType="Enemy"
        name="Diddy's Mountain Enemy at the Conveyor Belt Controls"
        region="Japes Caves and Mines"
        canGetLogic={mine.in && charge && klump}
        canGetBreak={mine.out && charge && klump}
      />
      <JapesCheck
        id={1333}
        checkType="Enemy"
        name="Diddy's Mountain Enemy 0 in the Conveyor Area"
        region="Japes Caves and Mines"
        canGetLogic={mine.in && canSlam && klump}
        canGetBreak={mine.out && canSlam && klump}
      />
      <JapesCheck
        id={1334}
        checkType="Enemy"
        name="Diddy's Mountain Enemy 1 in the Conveyor Area"
        region="Japes Caves and Mines"
        canGetLogic={mine.in && canSlam && klump}
        canGetBreak={mine.out && canSlam && klump}
      />
    </DropPool>
  )
}

export default CaveEnemies
