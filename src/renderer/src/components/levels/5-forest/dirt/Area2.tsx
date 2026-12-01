import RainbowCoinPool from '@renderer/components/pools/RainbowCoins'
import { useBeanDirt, useForestBean, useForestNight, useNightSwitch } from '@renderer/hooks/forest'
import { useShuffleDirt } from '@renderer/hooks/settings'
import { useShockwave } from '@renderer/hooks/kongs'
import ForestCheck from '../check'

const Shuffled: React.FC = () => {
const canDoVanillaDirt1 = useBeanDirt()
const canPlantBean = useForestBean()
const isNight = useForestNight() && useNightSwitch()
const hasShockwave = useShockwave()
  return (
    <RainbowCoinPool>
      <ForestCheck
        id={35001}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Dirt 1 (in front of where The Bean™ is planted)"
        region="Forest Area 2"
        canGetLogic={canDoVanillaDirt1.in}
        canGetBreak={canDoVanillaDirt1.out}
      />
      <ForestCheck
        id={35023}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Area 2's Troff 'n' Scoff"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in && isNight.in && hasShockwave}
        canGetBreak={canPlantBean.out && isNight.out && hasShockwave}
      />
      <ForestCheck
        id={35024}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: On the field where the Apple and Tomatoes are"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in && hasShockwave}
        canGetBreak={canPlantBean.out && hasShockwave}
      />
      <ForestCheck
        id={35025}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near Funky's"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in && hasShockwave}
        canGetBreak={canPlantBean.out && hasShockwave}
      />
      <ForestCheck
        id={35026}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near entrance to Area 2"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in && hasShockwave}
        canGetBreak={canPlantBean.out && hasShockwave}
      />
      <ForestCheck
        id={35027}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Near the Beanstalk's field"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in && hasShockwave}
        canGetBreak={canPlantBean.out && hasShockwave}
      />
      <ForestCheck
        id={35028}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Area 2's Tiny Kong barrel"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in && hasShockwave}
        canGetBreak={canPlantBean.out && hasShockwave}
      />
      <ForestCheck
        id={35047}
        checkType="Rainbow Coin"
        name="Shuffled Dirt Patch: Vanilla Warp 2, at Funky's"
        region="Forest Area 2"
        canGetLogic={canPlantBean.in && hasShockwave}
        canGetBreak={canPlantBean.out && hasShockwave}
      />
    </RainbowCoinPool>
  )
}

const Area2Dirt: React.FC = () => (useShuffleDirt() ? <Shuffled /> : null)
export default Area2Dirt
