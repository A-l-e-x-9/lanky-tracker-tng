import { useShallow } from 'zustand/react/shallow'
import useDonkStore from '@renderer/store'
import ShopGenerator, { SnideGenerator } from '@renderer/components/pools/ShopGenerator'
import ShopPool from '@renderer/components/pools/Shops'
import { useForestBean, useForestDay, useDaySwitch, usePlayForest, useFrontMillEscape } from '@renderer/hooks/forest'
import { useCranky, whatAFunky, useSnide } from '@renderer/hooks/kongs'

const ShopLocations: React.FC = () => {
  const inStage = usePlayForest()
  const frontMill = useFrontMillEscape()
  const beanstalk = useForestBean()
  const day = useForestDay() && useDaySwitch()
  const hasCranky = useCranky()
  const hasFunky = whatAFunky()
  const hasSnide = useSnide()
  const [crankyFunky, crankySnide] = useDonkStore(useShallow((state) => [state.shuffledForestCranky.forestCrankyFunky, state.shuffledForestCranky.forestCrankySnide]))
  const [funkyCranky, funkySnide] = useDonkStore(useShallow((state) => [state.shuffledForestFunky.forestFunkyCranky, state.shuffledForestFunky.forestFunkySnide]))
  const [snideCranky, snideFunky] = useDonkStore(useShallow((state) => [state.shuffledForestSnide.forestSnideCranky, state.shuffledForestSnide.forestSnideFunky]))
  return (
    <ShopPool>
      <ShopGenerator
        baseId={5110}
        baseName="Forest Cranky"
        level="Fungi Forest"
        region={crankyFunky ? "Forest Area 2" : crankySnide ? "Forest Area 1" : "Forest Area 3"}
        inLogic={hasCranky && (crankyFunky ? beanstalk.in : crankySnide ? day.in : (inStage.in && frontMill.in))}
        outLogic={hasCranky && (crankyFunky ? beanstalk.out : crankySnide ? day.out : (inStage.out && frontMill.out))}
      />
      <ShopGenerator
        baseId={5120}
        baseName="Forest Funky"
        level="Fungi Forest"
        region={funkyCranky ? "Forest Area 3" : funkySnide ? "Forest Area 1" : "Forest Area 2"}
        inLogic={hasFunky && (funkyCranky ? (inStage.in && frontMill.in) : funkySnide ? day.in : beanstalk.in)}
        outLogic={hasFunky && (funkyCranky ? (inStage.out && frontMill.out) : funkySnide ? day.out : beanstalk.out)}
      />
      <SnideGenerator
        baseId={5140}
        baseName="Turn in Forest Blueprint for"
        level="Fungi Forest"
        region={snideCranky ? "Forest Area 3" : snideFunky ? "Forest Area 2" : "Forest Area 1"}
        inLogic={hasSnide && (snideCranky ? (inStage.in && frontMill.in) : snideFunky ? beanstalk.in : day.in)}
        outLogic={hasSnide && (snideCranky ? (inStage.out && frontMill.out) : snideFunky ? beanstalk.out : day.out)}
      />
    </ShopPool>
  )
}

export default ShopLocations
