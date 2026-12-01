import ArenaPool from '@renderer/components/pools/Arenas'
import ForestCheck from '../check'
import CenterArenas from './Center'
import MillsArenas from './Mills'
import BeanstalkArenas from './Beanstalk'
import MushExteriorArenas from './MushExterior'
import MushInteriorArenas from './MushInterior'
import OwlTreeArenas from './OwlTree'

const ShuffledArenas: React.FC = () => {
  return (
    <ArenaPool>
      <CenterArenas />
      <MillsArenas />
      <BeanstalkArenas />
      <MushExteriorArenas />
      <MushInteriorArenas />
      <OwlTreeArenas />
    </ArenaPool>
  )
}

export default ShuffledArenas
