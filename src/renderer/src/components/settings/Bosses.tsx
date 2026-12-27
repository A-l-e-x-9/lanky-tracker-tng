import BossSelector from './BossSelector'
import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import { useKRoolKontracts } from '@renderer/hooks/isles'
import Ending from '@renderer/components/settings/Ending'

import l1 from '../../assets/images/1.png'
import l2 from '../../assets/images/2.png'
import l3 from '../../assets/images/3.png'
import l4 from '../../assets/images/4.png'
import l5 from '../../assets/images/5.png'
import l6 from '../../assets/images/6.png'
import l7 from '../../assets/images/7.png'

const Bosses = (): JSX.Element => {
const isBossSeed = useKRoolKontracts('Bosses')
const isKRoolChallengeSeed = useDonkStore(useShallow((state) => state.winCondition.kRoolChallenge)) 
const allBosses = (isBossSeed || isKRoolChallengeSeed) ? 'all-bosses' : ''
  return (
    <details id="boss-section" className={allBosses} open="open">
    <summary>Bosses</summary>
      <section id="boss-list">
        <section id="boss1">
          <img src={l1} width={32} />
          <BossSelector storeKey="boss1" />
        </section>
        <section id="boss2">
          <img src={l2} width={32} />
          <BossSelector storeKey="boss2" />
        </section>
        <section id="boss3">
          <img src={l3} width={32} />
          <BossSelector storeKey="boss3" />
        </section>
        <section id="boss4">
          <img src={l4} width={32} />
          <BossSelector storeKey="boss4" />
        </section>
        <section id="boss5">
          <img src={l5} width={32} />
          <BossSelector storeKey="boss5" />
        </section>
        <section id="boss6">
          <img src={l6} width={32} />
          <BossSelector storeKey="boss6" />
        </section>
        <section id="boss7">
          <img src={l7} width={32} />
          <BossSelector storeKey="boss7" />
        </section>
      </section>
      <Ending />
    </details>
  )
}

export default Bosses
