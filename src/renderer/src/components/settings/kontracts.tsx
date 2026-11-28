import useDonkStore from '@renderer/store'
import { useShallow } from 'zustand/react/shallow'
import TaskSelector from './task-selector'
import CountSelector from './CountSelector'
import { useCurrentGBCount, useCurrentBlueprintCount, useCurrentCoCoinCount, useCurrentKeyCount, useCurrentBananaMedalCount, useCurrentCrownCount, useCurrentFairyCount, useCurrentRainbowCoinCount, useBean, useCurrentPearlCount, useCurrentBossCount, useCurrentBonusCount, useKremKaptureEnemyCount, useCurrentBlastCount } from '@renderer/hooks/consumables'
import { useTheFridge } from '@renderer/hooks/helm'

import t1 from '../../assets/images/1.png'
import t2 from '../../assets/images/2.png'
import t3 from '../../assets/images/3.png'
import t4 from '../../assets/images/4.png'
import t5 from '../../assets/images/5.png'
import t6 from '../../assets/images/6.png'
import t7 from '../../assets/images/7.png'
import t8 from '../../assets/images/8.png'
import keyIcon from '../../assets/images/key.png'
import filmIcon from '../../assets/images/film.png'
import gbIcon from '../../assets/images/GB.png'
import bpIcon from '../../assets/images/lanky_bp.png'
import coCoinIcon from '../../assets/images/n64rw_coin.png'
import medalIcon from '../../assets/images/bananamedal.gif'
import crownIcon from '../../assets/images/crown.png'
import fairyIcon from '../../assets/images/fairy.png'
import rainbowCoinIcon from '../../assets/images/rainbowcoin.png'
import theBean from '../../assets/images/bean.png'
import pearlIcon from '../../assets/images/pearl.png'
import bonusBarrelIcon from '../../assets/images/bonus.png'
import dkc2BarrelCannon from '../../assets/images/dkc2-arrow-cannon.png'
import kutOutIcon from '../../assets/images/kutout.png'

const Kontracts = (): JSX.Element => {
  const isKontractSeed = useDonkStore(useShallow((state) => state.winCondition.kontracts))
  const setTaskCount = useDonkStore(useShallow((state) => state.setTaskCount))
  const [task1, task2, task3, task4, task5, task6, task7, task8] = useDonkStore(useShallow((state) => [state.task1, state.task2, state.task3, state.task4, state.task5, state.task6, state.task7, state.task8]))
  const taskList = [task1, task2, task3, task4, task5, task6, task7, task8]
  const [taskCount1, taskCount2, taskCount3, taskCount4, taskCount5, taskCount6, taskCount7, taskCount8] = useDonkStore(useShallow((state) => [state.taskCount.taskCount1, state.taskCount.taskCount2, state.taskCount.taskCount3, state.taskCount.taskCount4, state.taskCount.taskCount5, state.taskCount.taskCount6, state.taskCount.taskCount7, state.taskCount.taskCount8]))
  const taskCountList = [taskCount1, taskCount2, taskCount3, taskCount4, taskCount5, taskCount6, taskCount7, taskCount8]
  let [task1State, task2State, task3State, task4State, task5State, task6State, task7State, task8State] = ['not-available', 'not-available', 'not-available', 'not-available', 'not-available', 'not-available', 'not-available', 'not-available']
  const allTaskStates = [task1State, task2State, task3State, task4State, task5State, task6State, task7State, task8State]
  let t = [t1, t2, t3, t4, t5, t6, t7, t8]
  const currentKeyCount = useCurrentKeyCount()
  const kaptures = useKremKaptureEnemyCount()
  const currentGBCount = useCurrentGBCount()
  const currentBPCount = useCurrentBlueprintCount()
  const currentCoCoinCount = useCurrentCoCoinCount()
  const currentMedalCount = useCurrentBananaMedalCount()
  const currentCrownCount = useCurrentCrownCount()
  const currentFairyCount = useCurrentFairyCount()
  const currentRainbowCoinCount = useCurrentRainbowCoinCount()
  const currentBeanCount = useBean()
  const currentPearlCount = useCurrentPearlCount()
  const currentBossCount = useCurrentBossCount()
  const currentBonusCount = useCurrentBonusCount()
  const currentBlastCount = useCurrentBlastCount()
  const hasKey8 = useDonkStore(useShallow((state) => state.key8))
  const [didCheck] = useDonkStore(useShallow((state) => [state.checks]))
  const didTheFridge = useTheFridge()

  for (let i = 0; i < taskList.length; i++) {
    if ((taskList[i] === 'Keys' && currentKeyCount >= taskCountList[i])
        || (taskList[i] === 'Kremling Kapture' && kaptures >= taskCountList[i])
        || (taskList[i] === 'Golden Bananas' && currentGBCount >= taskCountList[i])
        || (taskList[i] === 'Blueprints' && currentBPCount >= taskCountList[i])
        || (taskList[i] === 'Company Coins' && currentCoCoinCount >= taskCountList[i])
        || (taskList[i] === 'Medals' && currentMedalCount >= taskCountList[i])
        || (taskList[i] === 'Crowns' && currentCrownCount >= taskCountList[i])
        || (taskList[i] === 'Fairies' && currentFairyCount >= taskCountList[i])
        || (taskList[i] === 'Rainbow Coins' && currentRainbowCoinCount >= taskCountList[i])
        || (taskList[i] === 'The Bean™' && Number(currentBeanCount) >= taskCountList[i])
        || (taskList[i] === 'Pearls' && currentPearlCount >= taskCountList[i])
        || (taskList[i] === 'Bosses' && currentBossCount >= taskCountList[i])
        || (taskList[i] === 'Bonus Levels' && currentBonusCount >= taskCountList[i])
        || (taskList[i] === 'Barrel Blast Courses' && currentBlastCount >= taskCountList[i])
        || (taskList[i] === 'Get Key 8 only' && hasKey8)
        || (taskList[i] === 'Kill the Wabbit' && didCheck[6042])
        || (taskList[i] === 'Complete the DK Rap' && didTheFridge)
        || (taskList[i] === 'Take Down the Mechfish Agenda' && didCheck[4012])
        || (taskList[i] === 'Round 2 of DK Arcade' && didCheck[3005])
        || (taskList[i] === 'Jetpac' && didCheck[105])
        || (taskList[i] === 'Defeat the Toy Monster' && didCheck[3040])
        || (taskList[i] === 'Get the Rareware Banana' && didCheck[47])) {
      allTaskStates[i] = 'available'
    } else {
      allTaskStates[i] = 'not-available'
    }
    
    switch (taskList[i]) {
      case 'Keys':
        t[i] = keyIcon
        break
      case 'Kremling Kapture':
        t[i] = filmIcon
        break
      case 'Golden Bananas':
        t[i] = gbIcon
        break
      case 'Blueprints':
        t[i] = bpIcon
        break
      case 'Company Coins':
        t[i] = coCoinIcon
        break
      case 'Medals':
        t[i] = medalIcon
        break
      case 'Crowns':
        t[i] = crownIcon
        break
      case 'Fairies':
        t[i] = fairyIcon
        break
      case 'Rainbow Coins':
        t[i] = rainbowCoinIcon
        break
      case 'The Bean™':
        t[i] = theBean
        break
      case 'Pearls':
        t[i] = pearlIcon
        break
      case 'Bosses':
        t[i] = kutOutIcon
        break
      case 'Bonus Levels':
        t[i] = bonusBarrelIcon
        break
      case 'Barrel Blast Courses':
        t[i] = dkc2BarrelCannon
        break
      default: //do nothing, causing the counter icon to be the same as the number on the left. This is just here for GitHub, who judges this tracker much more strictly than the "npm run dev" environment and would have a cow if I didn't put a "default" here for some reason ("not all code paths return a value" or some shit). ~_~;
    }
  }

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
            imgUrl={t[0]}
            prefix="taskCount"
            setCount={setTaskCount}
            maxValue={(task1 === 'Golden Bananas' || task1 === 'Medals' || task1 === 'Crowns' || task1 === 'Fairies' || task1 === 'Rainbow Coins' || task1 === 'Pearls') ? 255 : (task1 === 'Bosses' || task1 === 'Barrel Blast Courses') ? 7 : task1 === 'Keys' ? 8 : task1 === 'Kremling Kapture' ? 42 : task1 === 'Blueprints' ? 40 : task1 === 'Company Coins' ? 2 : task1 === 'The Bean™' ? 1 : task1 === 'Bonus Levels' ? 43 : 0} //The 43 count for Bonus Levels does not include the oil drum challenges in Helm (rendered in the tracker as "Shutting Down the Blast-O-Matic: [Kong name]"), which a seed WILL include if you have a sufficiently high number of bonuses as the goal, making the max 53 if you set Helm to require two bonuses and all five phases. Beware of this!
          />
        <span className={allTaskStates[0]}>⬤</span>
        </section>
        <section className="task2">
          <img src={t2} height={24} />
          <TaskSelector storeKey="task2" />
          <CountSelector
            storeKey="taskCount2"
            title="Amount of the item you need to complete this task."
            imgUrl={t[1]}
            prefix="taskCount"
            setCount={setTaskCount}
            maxValue={(task2 === 'Golden Bananas' || task2 === 'Medals' || task2 === 'Crowns' || task2 === 'Fairies' || task2 === 'Rainbow Coins' || task2 === 'Pearls') ? 255 : (task2 === 'Bosses' || task2 === 'Barrel Blast Courses') ? 7 : task2 === 'Keys' ? 8 : task2 === 'Kremling Kapture' ? 42 : task2 === 'Blueprints' ? 40 : task2 === 'Company Coins' ? 2 : task2 === 'The Bean™' ? 1 : task2 === 'Bonus Levels' ? 43 : 0}
          />
        <span className={allTaskStates[1]}>⬤</span>
        </section>
        <section className="task3">
          <img src={t3} height={24} />
          <TaskSelector storeKey="task3" />
          <CountSelector
            storeKey="taskCount3"
            title="Amount of the item you need to complete this task."
            imgUrl={t[2]}
            prefix="taskCount"
            setCount={setTaskCount}
            maxValue={(task3 === 'Golden Bananas' || task3 === 'Medals' || task3 === 'Crowns' || task3 === 'Fairies' || task3 === 'Rainbow Coins' || task3 === 'Pearls') ? 255 : (task3 === 'Bosses' || task3 === 'Barrel Blast Courses') ? 7 : task3 === 'Keys' ? 8 : task3 === 'Kremling Kapture' ? 42 : task3 === 'Blueprints' ? 40 : task3 === 'Company Coins' ? 2 : task3 === 'The Bean™' ? 1 : task3 === 'Bonus Levels' ? 43 : 0}
          />
        <span className={allTaskStates[2]}>⬤</span>
        </section>
        <section className="task4">
          <img src={t4} height={24} />
          <TaskSelector storeKey="task4" />
          <CountSelector
            storeKey="taskCount4"
            title="Amount of the item you need to complete this task."
            imgUrl={t[3]}
            prefix="taskCount"
            setCount={setTaskCount}
            maxValue={(task4 === 'Golden Bananas' || task4 === 'Medals' || task4 === 'Crowns' || task4 === 'Fairies' || task4 === 'Rainbow Coins' || task4 === 'Pearls') ? 255 : (task4 === 'Bosses' || task4 === 'Barrel Blast Courses') ? 7 : task4 === 'Keys' ? 8 : task4 === 'Kremling Kapture' ? 42 : task4 === 'Blueprints' ? 40 : task4 === 'Company Coins' ? 2 : task4 === 'The Bean™' ? 1 : task4 === 'Bonus Levels' ? 43 : 0}
          />
        <span className={allTaskStates[3]}>⬤</span>
        </section>
        <section className="task5">
          <img src={t5} height={24} />
          <TaskSelector storeKey="task5" />
          <CountSelector
            storeKey="taskCount5"
            title="Amount of the item you need to complete this task."
            imgUrl={t[4]}
            prefix="taskCount"
            setCount={setTaskCount}
            maxValue={(task5 === 'Golden Bananas' || task5 === 'Medals' || task5 === 'Crowns' || task5 === 'Fairies' || task5 === 'Rainbow Coins' || task5 === 'Pearls') ? 255 : (task5 === 'Bosses' || task5 === 'Barrel Blast Courses') ? 7 : task5 === 'Keys' ? 8 : task5 === 'Kremling Kapture' ? 42 : task5 === 'Blueprints' ? 40 : task5 === 'Company Coins' ? 2 : task5 === 'The Bean™' ? 1 : task5 === 'Bonus Levels' ? 43 : 0}
          />
        <span className={allTaskStates[4]}>⬤</span>
        </section>
        <section className="task6">
          <img src={t6} height={24} />
          <TaskSelector storeKey="task6" />
          <CountSelector
            storeKey="taskCount6"
            title="Amount of the item you need to complete this task."
            imgUrl={t[5]}
            prefix="taskCount"
            setCount={setTaskCount}
            maxValue={(task6 === 'Golden Bananas' || task6 === 'Medals' || task6 === 'Crowns' || task6 === 'Fairies' || task6 === 'Rainbow Coins' || task6 === 'Pearls') ? 255 : (task6 === 'Bosses' || task6 === 'Barrel Blast Courses') ? 7 : task6 === 'Keys' ? 8 : task6 === 'Kremling Kapture' ? 42 : task6 === 'Blueprints' ? 40 : task6 === 'Company Coins' ? 2 : task6 === 'The Bean™' ? 1 : task6 === 'Bonus Levels' ? 43 : 0}
          />
        <span className={allTaskStates[5]}>⬤</span>
        </section>
        <section className="task7">
          <img src={t7} height={24} />
          <TaskSelector storeKey="task7" />
          <CountSelector
            storeKey="taskCount7"
            title="Amount of the item you need to complete this task."
            imgUrl={t[6]}
            prefix="taskCount"
            setCount={setTaskCount}
            maxValue={(task7 === 'Golden Bananas' || task7 === 'Medals' || task7 === 'Crowns' || task7 === 'Fairies' || task7 === 'Rainbow Coins' || task7 === 'Pearls') ? 255 : (task7 === 'Bosses' || task7 === 'Barrel Blast Courses') ? 7 : task7 === 'Keys' ? 8 : task7 === 'Kremling Kapture' ? 42 : task7 === 'Blueprints' ? 40 : task7 === 'Company Coins' ? 2 : task7 === 'The Bean™' ? 1 : task7 === 'Bonus Levels' ? 43 : 0}
          />
        <span className={allTaskStates[6]}>⬤</span>
        </section>
        <section className="task8">
          <img src={t8} height={24} />
          <TaskSelector storeKey="task8" />
          <CountSelector
            storeKey="taskCount8"
            title="Amount of the item you need to complete this task."
            imgUrl={t[7]}
            prefix="taskCount"
            setCount={setTaskCount}
            maxValue={(task8 === 'Golden Bananas' || task8 === 'Medals' || task8 === 'Crowns' || task8 === 'Fairies' || task8 === 'Rainbow Coins' || task8 === 'Pearls') ? 255 : (task8 === 'Bosses' || task8 === 'Barrel Blast Courses') ? 7 : task8 === 'Keys' ? 8 : task8 === 'Kremling Kapture' ? 42 : task8 === 'Blueprints' ? 40 : task8 === 'Company Coins' ? 2 : task8 === 'The Bean™' ? 1 : task8 === 'Bonus Levels' ? 43 : 0}
          />
        <span className={allTaskStates[7]}>⬤</span>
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
