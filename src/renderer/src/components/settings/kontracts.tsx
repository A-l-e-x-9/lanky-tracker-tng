import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import TaskSelector from './task-selector'
import CountSelector from './CountSelector'

import t1 from '../../assets/images/1.png'
import t2 from '../../assets/images/2.png'
import t3 from '../../assets/images/3.png'
import t4 from '../../assets/images/4.png'
import t5 from '../../assets/images/5.png'
import t6 from '../../assets/images/6.png'
import t7 from '../../assets/images/7.png'
import t8 from '../../assets/images/8.png'

const Kontracts = (): JSX.Element => {
  const isKontractSeed = useDonkStore(useShallow((state) => state.winCondition.kontracts))
  const setTaskCount = useDonkStore(useShallow((state) => state.setTaskCount))
  const [task1, task2, task3, task4, task5, task6, task7, task8] = useDonkStore(useShallow((state) => [state.task1, state.task2, state.task3, state.task4, state.task5, state.task6, state.task7, state.task8]))
  if (isKontractSeed) {
  return (
    <section className="kontract-section">
    <h3>K. Rool's Kontracts</h3>
      <section className="kontract-list">
        <section className="task1">
          <img src={t1} height={24} />
          <TaskSelector storeKey="task1" />
          <CountSelector
            storeKey="taskCount1"
            title="Amount of the item you need to complete this task."
            imgUrl={t1}
            prefix="taskCount"
            setCount={setTaskCount}
            maxValue={(task1 === 'Golden Bananas' || task1 === 'Medals' || task1 === 'Crowns' || task1 === 'Fairies' || task1 === 'Rainbow Coins' || task1 === 'Pearls') ? 255 : (task1 === 'Bosses' || task1 === 'Barrel Blast Courses') ? 7 : task1 === 'Keys' ? 8 : task1 === 'Kremling Kapture' ? 42 : task1 === 'Blueprints' ? 40 : task1 === 'Company Coins' ? 2 : task1 === 'The Bean™' ? 1 : task1 === 'Bonus Levels' ? 43 : 0} //The 43 count for Bonus Levels does not include the oil drum challenges in Helm (rendered in the tracker as "Shutting Down the Blast-O-Matic: [Kong name]"), which a seed WILL include if you have a sufficiently high number of bonuses as the goal, making the max 53 if you set Helm to require two bonuses and all five phases. Beware of this!
          />
        </section>
        <section className="task2">
          <img src={t2} height={24} />
          <TaskSelector storeKey="task2" />
          <CountSelector
            storeKey="taskCount2"
            title="Amount of the item you need to complete this task."
            imgUrl={t2}
            prefix="taskCount"
            setCount={setTaskCount}
            maxValue={(task1 === 'Golden Bananas' || task1 === 'Medals' || task1 === 'Crowns' || task1 === 'Fairies' || task1 === 'Rainbow Coins' || task1 === 'Pearls') ? 255 : (task1 === 'Bosses' || task1 === 'Barrel Blast Courses') ? 7 : task1 === 'Keys' ? 8 : task1 === 'Kremling Kapture' ? 42 : task1 === 'Blueprints' ? 40 : task1 === 'Company Coins' ? 2 : task1 === 'The Bean™' ? 1 : task1 === 'Bonus Levels' ? 43 : 0}
          />
        </section>
        <section className="task3">
          <img src={t3} height={24} />
          <TaskSelector storeKey="task3" />
          <CountSelector
            storeKey="taskCount3"
            title="Amount of the item you need to complete this task."
            imgUrl={t3}
            prefix="taskCount"
            setCount={setTaskCount}
            maxValue={(task1 === 'Golden Bananas' || task1 === 'Medals' || task1 === 'Crowns' || task1 === 'Fairies' || task1 === 'Rainbow Coins' || task1 === 'Pearls') ? 255 : (task1 === 'Bosses' || task1 === 'Barrel Blast Courses') ? 7 : task1 === 'Keys' ? 8 : task1 === 'Kremling Kapture' ? 42 : task1 === 'Blueprints' ? 40 : task1 === 'Company Coins' ? 2 : task1 === 'The Bean™' ? 1 : task1 === 'Bonus Levels' ? 43 : 0}
          />
        </section>
        <section className="task4">
          <img src={t4} height={24} />
          <TaskSelector storeKey="task4" />
          <CountSelector
            storeKey="taskCount4"
            title="Amount of the item you need to complete this task."
            imgUrl={t4}
            prefix="taskCount"
            setCount={setTaskCount}
            maxValue={(task1 === 'Golden Bananas' || task1 === 'Medals' || task1 === 'Crowns' || task1 === 'Fairies' || task1 === 'Rainbow Coins' || task1 === 'Pearls') ? 255 : (task1 === 'Bosses' || task1 === 'Barrel Blast Courses') ? 7 : task1 === 'Keys' ? 8 : task1 === 'Kremling Kapture' ? 42 : task1 === 'Blueprints' ? 40 : task1 === 'Company Coins' ? 2 : task1 === 'The Bean™' ? 1 : task1 === 'Bonus Levels' ? 43 : 0}
          />
        </section>
        <section className="task5">
          <img src={t5} height={24} />
          <TaskSelector storeKey="task5" />
          <CountSelector
            storeKey="taskCount5"
            title="Amount of the item you need to complete this task."
            imgUrl={t5}
            prefix="taskCount"
            setCount={setTaskCount}
            maxValue={(task1 === 'Golden Bananas' || task1 === 'Medals' || task1 === 'Crowns' || task1 === 'Fairies' || task1 === 'Rainbow Coins' || task1 === 'Pearls') ? 255 : (task1 === 'Bosses' || task1 === 'Barrel Blast Courses') ? 7 : task1 === 'Keys' ? 8 : task1 === 'Kremling Kapture' ? 42 : task1 === 'Blueprints' ? 40 : task1 === 'Company Coins' ? 2 : task1 === 'The Bean™' ? 1 : task1 === 'Bonus Levels' ? 43 : 0}
          />
        </section>
        <section className="task6">
          <img src={t6} height={24} />
          <TaskSelector storeKey="task6" />
          <CountSelector
            storeKey="taskCount6"
            title="Amount of the item you need to complete this task."
            imgUrl={t6}
            prefix="taskCount"
            setCount={setTaskCount}
            maxValue={(task1 === 'Golden Bananas' || task1 === 'Medals' || task1 === 'Crowns' || task1 === 'Fairies' || task1 === 'Rainbow Coins' || task1 === 'Pearls') ? 255 : (task1 === 'Bosses' || task1 === 'Barrel Blast Courses') ? 7 : task1 === 'Keys' ? 8 : task1 === 'Kremling Kapture' ? 42 : task1 === 'Blueprints' ? 40 : task1 === 'Company Coins' ? 2 : task1 === 'The Bean™' ? 1 : task1 === 'Bonus Levels' ? 43 : 0}
          />
        </section>
        <section className="task7">
          <img src={t7} height={24} />
          <TaskSelector storeKey="task7" />
          <CountSelector
            storeKey="taskCount7"
            title="Amount of the item you need to complete this task."
            imgUrl={t7}
            prefix="taskCount"
            setCount={setTaskCount}
            maxValue={(task1 === 'Golden Bananas' || task1 === 'Medals' || task1 === 'Crowns' || task1 === 'Fairies' || task1 === 'Rainbow Coins' || task1 === 'Pearls') ? 255 : (task1 === 'Bosses' || task1 === 'Barrel Blast Courses') ? 7 : task1 === 'Keys' ? 8 : task1 === 'Kremling Kapture' ? 42 : task1 === 'Blueprints' ? 40 : task1 === 'Company Coins' ? 2 : task1 === 'The Bean™' ? 1 : task1 === 'Bonus Levels' ? 43 : 0}
          />
        </section>
        <section className="task8">
          <img src={t8} height={24} />
          <TaskSelector storeKey="task8" />
          <CountSelector
            storeKey="taskCount8"
            title="Amount of the item you need to complete this task."
            imgUrl={t8}
            prefix="taskCount"
            setCount={setTaskCount}
            maxValue={(task1 === 'Golden Bananas' || task1 === 'Medals' || task1 === 'Crowns' || task1 === 'Fairies' || task1 === 'Rainbow Coins' || task1 === 'Pearls') ? 255 : (task1 === 'Bosses' || task1 === 'Barrel Blast Courses') ? 7 : task1 === 'Keys' ? 8 : task1 === 'Kremling Kapture' ? 42 : task1 === 'Blueprints' ? 40 : task1 === 'Company Coins' ? 2 : task1 === 'The Bean™' ? 1 : task1 === 'Bonus Levels' ? 43 : 0}
          />
        </section>
      </section>
    </section>
  )
  } else {
    return (
    <></>
    )
  }
}

export default Kontracts
