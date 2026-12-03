import BreakablePool from '@renderer/components/pools/Breakable'
import { usePlayCastle } from '@renderer/hooks/castle'
import { usePunch } from '@renderer/hooks/kongs'
import CastleCheck from './check'

const ShedBox: React.FC = () => {
  const isBreathing = usePlayCastle()
  const canGetInShed = usePunch()
  return (
    <BreakablePool>
      <CastleCheck
        id={76700}
        checkType="Other Breakable"
        name="? Box holding the Gone pad in Chunky's shed"
        region="Creepy Castle Main"
        canGetLogic={isBreathing.in && canGetInShed}
        canGetBreak={isBreathing.out && canGetInShed}
      />
    </BreakablePool>
  )
}

export default ShedBox
