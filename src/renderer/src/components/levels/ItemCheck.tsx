import { useShallow } from 'zustand/react/shallow'

import useDonkStore from '@renderer/store'
import { Level, SelectableRegionValues, selectableCheckTypes } from '@renderer/store/common'
import { useKRoolKontracts } from '@renderer/hooks/isles'

export type LevelCheckProps = {
  id: number
  checkType?: selectableCheckTypes
  checkType2?: selectableCheckTypes
  name: string
  region?: SelectableRegionValues
  canGetLogic?: boolean
  canGetBreak?: boolean
}

type ItemCheckProps = LevelCheckProps & {
  level: Level
  done: boolean
}

const ItemCheck: React.FC<ItemCheckProps> = (props) => {
  const { id, checkType, checkType2, name, region, done, canGetLogic } = props
  let { canGetBreak } = props
  const [setCheck, foolish, hoard] = useDonkStore(
    useShallow((state) => [state.setCheck, state.foolish, state.hoard])
  )
  const foolishValues = Object.values(foolish)
  const hoardValues = Object.values(hoard)
  const isFoolish = foolishValues.some((f) => f === region)
  const isHoard = hoardValues.some((f) => f === region)
  const isCoCoinCheck = useKRoolKontracts('Company Coins')
  const isMedalCheck = useKRoolKontracts('Medals')
  const isBossCheck = useKRoolKontracts('Bosses')
  const isKillTheWabbit = useKRoolKontracts('Kill the Wabbit')
  const isBonusSeed = useKRoolKontracts('Bonus Levels')
  const isKeyCheck = useKRoolKontracts('Keys')
  const isDKArcadeSeed = useKRoolKontracts('Round 2 of DK Arcade')
  const isToyMonsterSeed = useKRoolKontracts('Defeat the Toy Monster')
  const isKRoolsChallenge = useDonkStore(useShallow((state) => state.winCondition.kRoolChallenge))
  const medalsInRotation = useDonkStore(useShallow((state) => state.settings.poolBananaMedals))
  const ninCoin = useDonkStore(useShallow((state) => state.settings.poolNintendoCoin))
  const rareCoin = useDonkStore(useShallow((state) => state.settings.poolRarewareCoin))
  const coCoinsInRotation = ninCoin || rareCoin
  const keysInRotation = useDonkStore(useShallow((state) => state.settings.poolKeys))

  if (canGetBreak === undefined) {
    canGetBreak = canGetLogic
  }
  let logicState = 'not-available'
  if (canGetLogic) {
    logicState = 'available'
  } else if (canGetBreak) {
    logicState = 'logic-break'
  }

  const rowNames: string[] = ['check-row']
  if (done) {
    rowNames.push('checked')
  }
  if (isFoolish
  || (isCoCoinCheck && checkType === 'Company Coin' && !coCoinsInRotation)
  || (isMedalCheck && checkType === 'Medal' && !medalsInRotation)
  || ((isBossCheck || isKRoolsChallenge || (isKeyCheck && !keysInRotation)) && checkType === 'Boss')
  || (isKillTheWabbit && id === 6042)
  || (isBonusSeed || isKRoolsChallenge) && checkType === 'Bonus Barrel'
  || (isDKArcadeSeed && id === 3005)
  || (isToyMonsterSeed && id === 3040)) {
    rowNames.push('foolish')
  } else if (isHoard) {
    rowNames.push('woth')
  }
  
  switch (checkType && checkType2) {
    case 'Golden Banana' && undefined:
      rowNames.push('gb-check')
      break
    case 'Bonus Barrel' && undefined:
      rowNames.push('bonus-check')
      break
    case 'Minecart/Race' && undefined:
      rowNames.push('minecart-race-check')
      break
    case 'Gauntlet/Miniboss' && undefined:
      rowNames.push('gauntlet-miniboss-check')
      break
    case 'Kong' && undefined:
      rowNames.push('kong-check')
      break
    case 'Shop' && undefined:
      rowNames.push('shop-check')
      break
    case 'Kasplat' && undefined:
      rowNames.push('kasplat-check')
      break
    case 'Medal' && undefined:
      rowNames.push('medal-check')
      break
    case 'Half-Medal' && undefined:
      rowNames.push('half-medal-check')
      break
    case 'Fairy' && undefined:
      rowNames.push('fairy-check')
      break
    case 'Rainbow Coin' && undefined:
      rowNames.push('rainbow-coin-check')
      break
    case 'Crown' && undefined:
      rowNames.push('crown-check')
      break
    case 'Wrinkly Door' && undefined:
      rowNames.push('wrinkly-door-check')
      break
    case 'Boss' && undefined:
      rowNames.push('boss-check')
      break
    case 'Melon Crate' && undefined:
      rowNames.push('melon-crate-check')
      break
    case 'Pearl' && undefined:
      rowNames.push('pearl-check')
      break
    case 'The Bean™' && undefined:
      rowNames.push('THE-BEAN')
      break
    case 'Company Coin' && undefined:
      rowNames.push('co-coin-check')
      break
    case 'Boulder' && undefined:
      rowNames.push('boulder-check')
      break
    case 'Enemy' && undefined:
      rowNames.push('enemy-check')
      break
    case 'Other Breakable' && undefined:
      rowNames.push('breakable-check')
      break
    case 'Balloon' && undefined:
      rowNames.push('balloon-check')
      break
    case 'Minecart/Race' && 'Bonus Barrel':
      rowNames.push('minecart-bonus-check')
      break
    case 'Bonus Barrel' && 'Medal':
      rowNames.push('bonus-medal-check')
    default: //Push nothing.
  }
  
  const classNames = rowNames.join(' ')
  const [hideRedChecks, hideYellowChecks] = useDonkStore(useShallow((state) => [state.ui.hideRed, state.ui.hideYellow]))

if (hideRedChecks && logicState==='not-available' || hideYellowChecks && logicState==='logic-break') {
  return false
} else {
  return (
    <>
      <div className={classNames}>
        <span>{name}</span>
        <span>&nbsp;</span>
        <span className={logicState}>⬤</span>
        <span>&nbsp;</span>
      </div>
      <div className={classNames}>{region}</div>
      <div className={classNames}>
        <input
          key={'checkbox-' + id}
          type="checkbox"
          name={'checkbox-' + id}
          checked={!!done}
          onChange={(e) => setCheck(id, e.target.checked)}
        />
      </div>
    </>
  )
  }
}

export default ItemCheck
