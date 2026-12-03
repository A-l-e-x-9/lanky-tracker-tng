import BananaMedalPool from '@renderer/components/pools/BananaMedals'
import { useHelmMachine } from '@renderer/hooks/helm'
import {
  useBongos,
  useGuitar,
  useRocket,
  useSax,
  useTriangle,
  useTrombone
} from '@renderer/hooks/kongs'
import HelmCheck from '../check'

const MedalLocations: React.FC = () => {
  const helmMachine = useHelmMachine()
  const bongos = useBongos()
  const guitar = useGuitar()
  const rocket = useRocket()
  const trombone = useTrombone()
  const sax = useSax()
  const triangle = useTriangle()
  return (
    <BananaMedalPool>
      <HelmCheck id={8100}
        checkType="Bonus Barrel"
        checkType2="Medal"
        name="Shutting Off the Blast-o-Matic: DK" canGetLogic={helmMachine.in && bongos} canGetBreak={helmMachine.out && bongos} />
      <HelmCheck
        id={8101}
        checkType="Bonus Barrel"
        checkType2="Medal"
        name="Shutting Off the Blast-o-Matic: Diddy"
        canGetLogic={helmMachine.in && guitar && rocket}
        canGetBreak={helmMachine.out && guitar && rocket}
      />
      <HelmCheck id={8102}
        checkType="Bonus Barrel"
        checkType2="Medal"
        name="Shutting Off the Blast-o-Matic: Lanky" canGetLogic={helmMachine.in && trombone} canGetBreak={helmMachine.out && trombone} />
      <HelmCheck id={8103}
        checkType="Bonus Barrel"
        checkType2="Medal"
        name="Shutting Off the Blast-o-Matic: Tiny" canGetLogic={helmMachine.in && sax} canGetBreak={helmMachine.out && sax} />
      <HelmCheck id={8104}
        checkType="Bonus Barrel"
        checkType2="Medal"
        name="Shutting Off the Blast-o-Matic: Chunky" canGetLogic={helmMachine.in && triangle} canGetBreak={helmMachine.out && triangle} />
    </BananaMedalPool>
  )
}

export default MedalLocations
