import ArenaPool from '@renderer/components/pools/Arenas'
import { useForestBean, useForestNight } from '@renderer/hooks/forest'
import { useShuffledArenas } from '@renderer/hooks/settings'
import ForestCheck from '../check'

const Shuffled: React.FC = () => {
const canPlantBean = useForestBean()
const isNight = useForestNight()
  return (
    <ArenaPool>
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: In front of where The Bean™ is planted"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in}
        canGetBreak={canPlantBean.out}
      />
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: Area 2's Troff 'n' Scoff"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in && isNight.in}
        canGetBreak={canPlantBean.out && isNight.out}
      />
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: On the field where the Apple and Tomatoes are"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in}
        canGetBreak={canPlantBean.out}
      />
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near Funky's"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in}
        canGetBreak={canPlantBean.out}
      />
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near entrance to Area 2"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in}
        canGetBreak={canPlantBean.out}
      />
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: Near the Beanstalk's field"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in}
        canGetBreak={canPlantBean.out}
      />
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: Area 2's Tiny Kong barrel"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in}
        canGetBreak={canPlantBean.out}
      />
      <ForestCheck
        id={15000}
        checkType="Crown"
        name="Shuffled Battle Arena: Vanilla Warp 2, at Funky's"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in}
        canGetBreak={canPlantBean.out}
      />
    </ArenaPool>
  )
}

const BeanstalkArenas: React.FC = () => (useShuffledArenas() ? <Shuffled /> : null)
export default BeanstalkArenas
