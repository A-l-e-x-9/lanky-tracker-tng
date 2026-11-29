import { useState } from 'react'
import Modal from 'react-modal'
import { useShallow } from 'zustand/react/shallow'
import useDonkStore from '@renderer/store'
import noSlamIcon from '@renderer/assets/images/slam1-bw.png'
import greenSlamIcon from '@renderer/assets/images/slam1.png'
import blueSlamIcon from '@renderer/assets/images/slam2.png'
import redSlamIcon from '@renderer/assets/images/slam3.png'
import SimpleRadioIcon from './SimpleRadioIcon'

const customStyles: Modal.Styles = {
  content: {
    backgroundColor: '#404000',
    color: '#ffffff'
  }
}

const SlamShuffler: React.FC = () => {
  const [isOpen, setOpen] = useState(false)
  const [setJapesSlam, setAztecSlam, setFactorySlam, setGalleonSlam, setForestSlam, setCavesSlam, setCastleSlam] = useDonkStore(
    useShallow((state) => [state.setJapesSlam, state.setAztecSlam, state.setFactorySlam, state.setGalleonSlam, state.setForestSlam, state.setCavesSlam, state.setCastleSlam]) //Despite spoiler logs giving you a slam level for Hideout Helm, I've chosen to not define Helm here, as I don't think there's anything Slam-locked there. The switch in Chunky's phase of the K. Rool fight, which might seem to some like it would belong with Helm, has its own define in GeneratorSettings.tsx.
  )
  const openModal = (): void => setOpen(true)
  const closeModal = (): void => setOpen(false)
  const slamShuffler = useDonkStore(useShallow((state) => state.settings.progressiveSlams)) ? '' : 'slam-shuffler'

  return (
    <span className={`${slamShuffler}`}>
      <span className="check-icon" onClick={openModal} title="Click to open the Progressive Slam Shuffler.">
        ⚙️
      </span>
      <Modal
        isOpen={isOpen}
        onRequestClose={closeModal}
        contentLabel="Progressive Slam Settings"
        style={customStyles}
      >
        <section className="modal-settings">
        <h2>Progressive Slam Shuffler</h2>
        <p>For any level that's set to "No Slam", you can simply step on Simian Slam switches to press them, à la <em>Banjo-Tooie</em>. You will still need the appropriate Kong, however.</p>
          <section className="pool">
            <p>Slam level for Jungle Japes:</p>
            <SimpleRadioIcon
                imgUrl={noSlamIcon}
                title="No slam"
                storeKey="noSlam"
                prefix="japesSlam"
                updateItem={setJapesSlam}
            />
            <SimpleRadioIcon
                imgUrl={greenSlamIcon}
                title="Simian Slam"
                storeKey="greenSlam"
                prefix="japesSlam"
                updateItem={setJapesSlam}
            />
            <SimpleRadioIcon
                imgUrl={blueSlamIcon}
                title="Super Simian Slam"
                storeKey="blueSlam"
                prefix="japesSlam"
                updateItem={setJapesSlam}
            />
            <SimpleRadioIcon
                imgUrl={redSlamIcon}
                title="Super Duper Simian Slam"
                storeKey="redSlam"
                prefix="japesSlam"
                updateItem={setJapesSlam}
            />
            <p></p>
            <p>Slam level for Angry Aztec:</p>
            <SimpleRadioIcon
                imgUrl={noSlamIcon}
                title="No slam"
                storeKey="noSlam"
                prefix="aztecSlam"
                updateItem={setAztecSlam}
            />
            <SimpleRadioIcon
                imgUrl={greenSlamIcon}
                title="Simian Slam"
                storeKey="greenSlam"
                prefix="aztecSlam"
                updateItem={setAztecSlam}
            />
            <SimpleRadioIcon
                imgUrl={blueSlamIcon}
                title="Super Simian Slam"
                storeKey="blueSlam"
                prefix="aztecSlam"
                updateItem={setAztecSlam}
            />
            <SimpleRadioIcon
                imgUrl={redSlamIcon}
                title="Super Duper Simian Slam"
                storeKey="redSlam"
                prefix="aztecSlam"
                updateItem={setAztecSlam}
            />
            <p></p>
            <p>Slam level for Frantic Factory:</p>
            <SimpleRadioIcon
                imgUrl={noSlamIcon}
                title="No slam"
                storeKey="noSlam"
                prefix="factorySlam"
                updateItem={setFactorySlam}
            />
            <SimpleRadioIcon
                imgUrl={greenSlamIcon}
                title="Simian Slam"
                storeKey="greenSlam"
                prefix="factorySlam"
                updateItem={setFactorySlam}
            />
            <SimpleRadioIcon
                imgUrl={blueSlamIcon}
                title="Super Simian Slam"
                storeKey="blueSlam"
                prefix="factorySlam"
                updateItem={setFactorySlam}
            />
            <SimpleRadioIcon
                imgUrl={redSlamIcon}
                title="Super Duper Simian Slam"
                storeKey="redSlam"
                prefix="factorySlam"
                updateItem={setFactorySlam}
            />
            <p></p>
            <p>Slam level for Gloomy Galleon (and the Chunky switch in its lobby):</p>
            <SimpleRadioIcon
                imgUrl={noSlamIcon}
                title="No slam"
                storeKey="noSlam"
                prefix="galleonSlam"
                updateItem={setGalleonSlam}
            />
            <SimpleRadioIcon
                imgUrl={greenSlamIcon}
                title="Simian Slam"
                storeKey="greenSlam"
                prefix="galleonSlam"
                updateItem={setGalleonSlam}
            />
            <SimpleRadioIcon
                imgUrl={blueSlamIcon}
                title="Super Simian Slam"
                storeKey="blueSlam"
                prefix="galleonSlam"
                updateItem={setGalleonSlam}
            />
            <SimpleRadioIcon
                imgUrl={redSlamIcon}
                title="Super Duper Simian Slam"
                storeKey="redSlam"
                prefix="galleonSlam"
                updateItem={setGalleonSlam}
            />
            <p></p>
            <p>Slam level for Fungi Forest:</p>
            <SimpleRadioIcon
                imgUrl={noSlamIcon}
                title="No slam"
                storeKey="noSlam"
                prefix="forestSlam"
                updateItem={setForestSlam}
            />
            <SimpleRadioIcon
                imgUrl={greenSlamIcon}
                title="Simian Slam"
                storeKey="greenSlam"
                prefix="forestSlam"
                updateItem={setForestSlam}
            />
            <SimpleRadioIcon
                imgUrl={blueSlamIcon}
                title="Super Simian Slam"
                storeKey="blueSlam"
                prefix="forestSlam"
                updateItem={setForestSlam}
            />
            <SimpleRadioIcon
                imgUrl={redSlamIcon}
                title="Super Duper Simian Slam"
                storeKey="redSlam"
                prefix="forestSlam"
                updateItem={setForestSlam}
            />
            <p></p>
            <p>Slam level for Crystal Caves:</p>
            <SimpleRadioIcon
                imgUrl={noSlamIcon}
                title="No slam"
                storeKey="noSlam"
                prefix="cavesSlam"
                updateItem={setCavesSlam}
            />
            <SimpleRadioIcon
                imgUrl={greenSlamIcon}
                title="Simian Slam"
                storeKey="greenSlam"
                prefix="cavesSlam"
                updateItem={setCavesSlam}
            />
            <SimpleRadioIcon
                imgUrl={blueSlamIcon}
                title="Super Simian Slam"
                storeKey="blueSlam"
                prefix="cavesSlam"
                updateItem={setCavesSlam}
            />
            <SimpleRadioIcon
                imgUrl={redSlamIcon}
                title="Super Duper Simian Slam"
                storeKey="redSlam"
                prefix="cavesSlam"
                updateItem={setCavesSlam}
            />
            <p></p>
            <p>Slam level for Creepy Castle:</p>
            <SimpleRadioIcon
                imgUrl={noSlamIcon}
                title="No slam"
                storeKey="noSlam"
                prefix="castleSlam"
                updateItem={setCastleSlam}
            />
            <SimpleRadioIcon
                imgUrl={greenSlamIcon}
                title="Simian Slam"
                storeKey="greenSlam"
                prefix="castleSlam"
                updateItem={setCastleSlam}
            />
            <SimpleRadioIcon
                imgUrl={blueSlamIcon}
                title="Super Simian Slam"
                storeKey="blueSlam"
                prefix="castleSlam"
                updateItem={setCastleSlam}
            />
            <SimpleRadioIcon
                imgUrl={redSlamIcon}
                title="Super Duper Simian Slam"
                storeKey="redSlam"
                prefix="castleSlam"
                updateItem={setCastleSlam}
            />
            <p></p>
          </section>
        </section>
      </Modal>
    </span>
  )
}

export default SlamShuffler
