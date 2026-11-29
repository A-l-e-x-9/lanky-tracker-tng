import { useCheckBFIInitial } from '@renderer/hooks/isles'
import IslesCheck from '../check'
import ShopPool from '@renderer/components/pools/Shops'

export const FairyReward: React.FC = () => {
  const checkBfi = useCheckBFIInitial()
  return (
    <ShopPool>
      <IslesCheck
        id={48}
        checkType="Shop"
        name="Banana Fairy Queen's Initial Reward"
        region="Outer Isles"
        canGetLogic={checkBfi}
      />
    </ShopPool>
  )
}

export default FairyReward
