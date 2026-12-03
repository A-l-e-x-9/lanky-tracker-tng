import { useShallow } from 'zustand/react/shallow'

import useDonkStore from '@renderer/store'
import ItemCheck, { LevelCheckProps } from '../ItemCheck'

const HelmCheck: React.FC<LevelCheckProps> = (props) => {
  const checks = useDonkStore(useShallow((state) => state.checks))
  return (
    <>
      <ItemCheck
        id={props.id}
        checkType={props.checkType}
        checkType2={props.checkType2}
        name={props.name}
        level="Hideout Helm"
        region="Hideout Helm"
        canGetLogic={props.canGetLogic}
        canGetBreak={props.canGetBreak}
        done={checks[props.id]}
      />
    </>
  )
}

export default HelmCheck
