import { useState } from 'react'
import Modal from 'react-modal'
import { useShallow } from 'zustand/react/shallow'
import useDonkStore from '@renderer/store'
import SimpleRadioIcon from './SimpleRadioIcon'
import dkPortalIcon from '../../assets/images/dk-portal.png'

const customStyles: Modal.Styles = {
  content: {
    backgroundColor: '#200040',
    color: '#ffffff'
  }
}

const ShuffledDKPortals: React.FC = () => {
  const [isOpen, setOpen] = useState(false)
  const openModal = (): void => setOpen(true)
  const closeModal = (): void => setOpen(false)
  const [setJapesPortal, setAztecPortal, setFactoryPortal, setGalleonPortal, setForestPortal, setCavesPortal, setCastlePortal] = useDonkStore(useShallow((state) => [state.setJapesPortal, state.setAztecPortal, state.setFactoryPortal, state.setGalleonPortal, state.setForestPortal, state.setCavesPortal, state.setCastlePortal]))
  const portalShuffler = useDonkStore(useShallow((state) => state.settings.shuffleDKPortals)) ? '' : 'portal-shuffler'

  return (
    <span>
      <span className={`check-icon ${portalShuffler}`} onClick={openModal} title="Click to open the DK Portal Shuffler.">
        ⚙️
      </span>
      <Modal
        isOpen={isOpen}
        onRequestClose={closeModal}
        contentLabel="DK Portal Shuffler"
        style={customStyles}
      >
        <section className="modal-settings">
        <h2>DK Portal Shuffler</h2>
          <section className="pool">
            <h3>Jungle Japes</h3>
            <>
            <p>Vanilla/any location not listed</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is at its vanilla location or anywhere that wouldn't affect what checks you can do."
                storeKey="vanilla"
                prefix="shuffledJapesPortals"
                updateItem={setJapesPortal}
            />
            <p>Behind the DK Pad</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is at DK's Barrel Blast location."
                storeKey="blastPortal"
                prefix="shuffledJapesPortals"
                updateItem={setJapesPortal}
            />
            <p>Near Diddy's prison</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is at the peak of the Japes Highlands."
                storeKey="portalNearDiddy"
                prefix="shuffledJapesPortals"
                updateItem={setJapesPortal}
            />
            <p>Outside Lanky's painting room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is just outside of the entrance to Lanky's painting room."
                storeKey="outsidePaintingPortal"
                prefix="shuffledJapesPortals"
                updateItem={setJapesPortal}
            />
            <p>In the Stormy Area</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in the Stormy Zone or the cave leading to it."
                storeKey="stormyPortal"
                prefix="shuffledJapesPortals"
                updateItem={setJapesPortal}
            />
            <p>Behind the Rambi block</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is behind a block in the Stormy Zone's cave that Rambi must bash down."
                storeKey="rambiPortal"
                prefix="shuffledJapesPortals"
                updateItem={setJapesPortal}
            />
            <p>In the Hive Area</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in the Hive Zone, but not in the Hive itself."
                storeKey="hiveOutsidePortal"
                prefix="shuffledJapesPortals"
                updateItem={setJapesPortal}
            />
            <p>In Diddy's mine</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is inside Diddy's mine at the peak of the Japes Highlands."
                storeKey="portalInDiddyMine"
                prefix="shuffledJapesPortals"
                updateItem={setJapesPortal}
            />
            <p>In Lanky's painting room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is inside the Painting Room."
                storeKey="paintingRoomPortal"
                prefix="shuffledJapesPortals"
                updateItem={setJapesPortal}
            />
            <p>In Chunky's mine</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in Chunky's mine, blocked by a big X platform in the Lowlands."
                storeKey="portalInChunkyMine"
                prefix="shuffledJapesPortals"
                updateItem={setJapesPortal}
            />
            </>
            <h3>Angry Aztec</h3>
            <>
            <p>Vanilla/any location not listed</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is at its vanilla location or anywhere that wouldn't affect what checks you can do."
                storeKey="vanilla"
                prefix="shuffledAztecPortals"
                updateItem={setAztecPortal}
            />
            <p>Anywhere in the first half of the level</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is anywhere past the two pits of quicksand needing Vines or Ponytail Twirl to get past."
                storeKey="firstHalfPortal"
                prefix="shuffledAztecPortals"
                updateItem={setAztecPortal}
            />
            <p>Just below Diddy's Kasplat</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is at the top of the Tiny Temple."
                storeKey="tinyTempleTopPortal"
                prefix="shuffledAztecPortals"
                updateItem={setAztecPortal}
            />            
            <p>Tiny Temple entrance</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in the entrance portion of the Tiny Temple."
                storeKey="tinyTempleFrontPortal"
                prefix="shuffledAztecPortals"
                updateItem={setAztecPortal}
            />
            <p>Behind the Guitar Pad in Tiny Temple that Diddy must use to melt the ice over the pool</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in the Tiny Temple at the ice-melting pad."
                storeKey="tinyTempleIcePortal"
                prefix="shuffledAztecPortals"
                updateItem={setAztecPortal}
            />
            <p>In the Tiny Temple pool, Tiny's prison room, or Lanky's Necky room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in the Tiny Temple beyond the pool."
                storeKey="tinyTemplePoolPortal"
                prefix="shuffledAztecPortals"
                updateItem={setAztecPortal}
            />
            <p>Anywhere in the second half of the level or the cave leading to it</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is past the gate requiring Guitar to open."
                storeKey="secondHalfPortal"
                prefix="shuffledAztecPortals"
                updateItem={setAztecPortal}
            />
            <p>In the first dead end of DK's 5-Door Temple room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in DK's 5DT room."
                storeKey="DK5DTPortal"
                prefix="shuffledAztecPortals"
                updateItem={setAztecPortal}
            />
            <p>In the second dead end of Diddy's 5-Door Temple room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in Diddy's 5DT room."
                storeKey="diddy5DTPortal"
                prefix="shuffledAztecPortals"
                updateItem={setAztecPortal}
            />
            <p>At the second Feather switch of Tiny's 5-Door Temple room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in Tiny's 5DT room."
                storeKey="tiny5DTPortal"
                prefix="shuffledAztecPortals"
                updateItem={setAztecPortal}
            />
            <p>In the second hallway of Chunky's 5-Door Temple room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is near a vanilla dirt patch."
                storeKey="chunky5DTPortal"
                prefix="shuffledAztecPortals"
                updateItem={setAztecPortal}
            />
            <p>Inside the Llama Temple</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is inside the Llama Temple, except for any area further gated (the Lava Pedestals, Match Game, etc.)."
                storeKey="llamaPortal"
                prefix="shuffledAztecPortals"
                updateItem={setAztecPortal}
            />
            <p>In Gene Rayburn's dressing room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in Lanky's matching game room."
                storeKey="matchGame64Portal"
                prefix="shuffledAztecPortals"
                updateItem={setAztecPortal}
            />
            <p>In the quicksand tunnel</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is inside the secret tunnel near Funky's"
                storeKey="quicksandTunnelPortal"
                prefix="shuffledAztecPortals"
                updateItem={setAztecPortal}
            />
            </>
            <h3>Frantic Factory</h3>
            <>
            <p>Vanilla/any location not listed</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is at its vanilla location or anywhere that wouldn't affect what checks you can do."
                storeKey="vanilla"
                prefix="shuffledFactoryPortals"
                updateItem={setFactoryPortal}
            />
            <p>The R&D Room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in the R&D Room or the two hatches leading in/out of it."
                storeKey="portalInRAndD"
                prefix="shuffledFactoryPortals"
                updateItem={setFactoryPortal}
            />
            <p>Storage or lower Prod Room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in the lowest level."
                storeKey="storagePortal"
                prefix="shuffledFactoryPortals"
                updateItem={setFactoryPortal}
            />
            <p>In DK's Power Hut</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in the power hut."
                storeKey="powerHutPortal"
                prefix="shuffledFactoryPortals"
                updateItem={setFactoryPortal}
            />
            <p>At or around the Prod Room's Troff 'n' Scoff portal</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is on the path to Diddy, Lanky, and Tiny's Prod Room bananas."
                storeKey="upperProdPortal"
                prefix="shuffledFactoryPortals"
                updateItem={setFactoryPortal}
            />
            <p>Inside the Crusher</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in DK's crusher in Prod Room."
                storeKey="crusherPortal"
                prefix="shuffledFactoryPortals"
                updateItem={setFactoryPortal}
            />
            <p>At Lanky's switch to free Chunky</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is near the Free Chunky switch."
                storeKey="freeChunkyPortal"
                prefix="shuffledFactoryPortals"
                updateItem={setFactoryPortal}
            />
            <p>The arcade room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is near the DK Arcade game."
                storeKey="arcadePortal"
                prefix="shuffledFactoryPortals"
                updateItem={setFactoryPortal}
            />
            </>
            <h3>Gloomy Galleon</h3>
            <>
            <p>Vanilla/any location not listed</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is at its vanilla location or anywhere that wouldn't affect what checks you can do."
                storeKey="vanilla"
                prefix="shuffledGalleonPortals"
                updateItem={setGalleonPortal}
            />
            <p>Any underwater location not listed</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is underwater somewhere."
                storeKey="underwater"
                prefix="shuffledGalleonPortals"
                updateItem={setGalleonPortal}
            />
            <p>At vanilla Bananaport 3 in the central cave</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is near Tiny's Kasplat."
                storeKey="tinyKasplatPortal"
                prefix="shuffledGalleonPortals"
                updateItem={setGalleonPortal}
            />
            <p>Inside the Lighthouse</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is at the bottom of the Lighthouse itself."
                storeKey="lighthousePortal"
                prefix="shuffledGalleonPortals"
                updateItem={setGalleonPortal}
            />
            <p>Inside the Lighthouse, one level up</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in the Lighthouse itself, at the Whomp's Fortress ripoff area."
                storeKey="whompsFortressPortal"
                prefix="shuffledGalleonPortals"
                updateItem={setGalleonPortal}
            />
            <p>Inside Chunky's ship</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in the &quot;seasick ship&quot;."
                storeKey="chunkyShipPortal"
                prefix="shuffledGalleonPortals"
                updateItem={setGalleonPortal}
            />
            <p>In Lanky's 5DS room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in Lanky's 5-Door Ship room."
                storeKey="lanky5DSPortal"
                prefix="shuffledGalleonPortals"
                updateItem={setGalleonPortal}
            />
            </>
            <h3>Fungi Forest</h3>
            <>
            <p>Vanilla/any location not listed</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is at its vanilla location or anywhere that wouldn't affect what checks you can do."
                storeKey="vanilla"
                prefix="shuffledForestPortals"
                updateItem={setForestPortal}
            />
            <p>Area 1, on top of the main mill near Lanky's attic</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is on top of the main mill."
                storeKey="millTopPortal"
                prefix="shuffledForestPortals"
                updateItem={setForestPortal}
            />
            <p>Area 1, front mill</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in the front mill room."
                storeKey="frontMillPortal"
                prefix="shuffledForestPortals"
                updateItem={setForestPortal}
            />
            <p>Area 1, back mill</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in the back mill room."
                storeKey="backMillPortal"
                prefix="shuffledForestPortals"
                updateItem={setForestPortal}
            />
            <p>Top floor of Thornvine Barn</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in the top floor of DK's barn."
                storeKey="thornvineTopPortal"
                prefix="shuffledForestPortals"
                updateItem={setForestPortal}
            />
            <p>Area 2</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is anywhere in the area where The Bean™ is planted."
                storeKey="area2Portal"
                prefix="shuffledForestPortals"
                updateItem={setForestPortal}
            />
            <p>Second vine floor of the Giant Mushroom</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is at the second vine floor of the Giant Mushroom, above the Night Door."
                storeKey="shroomLevel2Portal"
                prefix="shuffledForestPortals"
                updateItem={setForestPortal}
            />
            <p>Top of the Giant Mushroom</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is anywhere at the top of the Giant Mushroom, inside or outside, minus Lanky's rooms and Chunky's face puzzle room."
                storeKey="shroomTopPortal"
                prefix="shuffledForestPortals"
                updateItem={setForestPortal}
            />
            <p>In either of Lanky's mushroom top rooms</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in Lanky's Zinger or colored mushroom slam room. (TO DO: Split this into two?)"
                storeKey="lankyShroomTopPortal"
                prefix="shuffledForestPortals"
                updateItem={setForestPortal}
            />
            <p>Area 4</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in the area where the Rabbit, Owl, and Tree Stump are."
                storeKey="area4Portal"
                prefix="shuffledForestPortals"
                updateItem={setForestPortal}
            />
            </>
            <h3>Crystal Caves</h3>
            <>
            <p>Vanilla/any location not listed</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is at its vanilla location or anywhere that wouldn't affect what checks you can do."
                storeKey="vanilla"
                prefix="shuffledCavesPortals"
                updateItem={setCavesPortal}
            />
            <p>Where a certain refrigerator once led...</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in Chunky's Gorilla Gone room near the vanilla start."
                storeKey="gonePortal"
                prefix="shuffledCavesPortals"
                updateItem={setCavesPortal}
            />
            <p>The big boulder room near Cranky's</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in the big boulder room."
                storeKey="bigRockPortal"
                prefix="shuffledCavesPortals"
                updateItem={setCavesPortal}
            />
            <p>DK's 5DI room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in DK's 5-Door Igloo room."
                storeKey="DK5DIPortal"
                prefix="shuffledCavesPortals"
                updateItem={setCavesPortal}
            />
            <p>Tiny's 5DI room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in Tiny's 5-Door Igloo room."
                storeKey="tiny5DIPortal"
                prefix="shuffledCavesPortals"
                updateItem={setCavesPortal}
            />
            <p>DK's 5DC room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in DK's 5-Door Cabin room."
                storeKey="DK5DCPortal"
                prefix="shuffledCavesPortals"
                updateItem={setCavesPortal}
            />
            <p>Tiny's 5DC room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in Tiny's 5-Door Cabin room."
                storeKey="tiny5DCPortal"
                prefix="shuffledCavesPortals"
                updateItem={setCavesPortal}
            />
            <p>Diddy's upper cabin</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in Diddy's upper cabin."
                storeKey="diddyUpperCabinPortal"
                prefix="shuffledCavesPortals"
                updateItem={setCavesPortal}
            />
            </>
            <h3>Creepy Castle</h3>
            <>
            <p>Vanilla/any location not listed</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is at its vanilla location or anywhere that wouldn't affect what checks you can do."
                storeKey="vanilla"
                prefix="shuffledCastlePortals"
                updateItem={setCastlePortal}
            />
            <p>In the tree</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in the big tree."
                storeKey="treePortal"
                prefix="shuffledCastlePortals"
                updateItem={setCastlePortal}
            />
            <p>In Chunky's room in the tree</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in Chunky's room in the big tree."
                storeKey="treeChunkyPortal"
                prefix="shuffledCastlePortals"
                updateItem={setCastlePortal}
            />
            <p>Bottom floor/Crypt entrance</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is at the Crypt area's entrance or the area immediately outside of it."
                storeKey="cryptOutsidePortal"
                prefix="shuffledCastlePortals"
                updateItem={setCastlePortal}
            />
            <p>DK's Crypt room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is near the entrance to DK's minecart game."
                storeKey="DKCryptPortal"
                prefix="shuffledCastlePortals"
                updateItem={setCastlePortal}
            />
            <p>Diddy's Crypt room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is at Diddy's Chimpy Charge-locked sarcophagus."
                storeKey="diddyCryptPortal"
                prefix="shuffledCastlePortals"
                updateItem={setCastlePortal}
            />
            <p>Chunky's Crypt room</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in Chunky's Crypt room."
                storeKey="chunkyCryptPortal"
                prefix="shuffledCastlePortals"
                updateItem={setCastlePortal}
            />
            <p>The Mausoleum</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in Lanky and Tiny's mausoleum in the Crypt area."
                storeKey="mausoleumPortal"
                prefix="shuffledCastlePortals"
                updateItem={setCastlePortal}
            />
            <p>Chunky's Museum</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in Chunky's museum room, except for either room accessible by Monkeyport."
                storeKey="museumPortal"
                prefix="shuffledCastlePortals"
                updateItem={setCastlePortal}
            />
            <p>The Ballroom</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in Diddy's ballroom."
                storeKey="ballroomPortal"
                prefix="shuffledCastlePortals"
                updateItem={setCastlePortal}
            />
            <p>DK's Library room, at the back</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is where the flying books are."
                storeKey="libraryBackPortal"
                prefix="shuffledCastlePortals"
                updateItem={setCastlePortal}
            />
            <p>Lanky's Wind Tunnel</p>
            <SimpleRadioIcon
                imgUrl={dkPortalIcon}
                title="The DK Portal is in Lanky's wind tunnel room at the top of the Castle."
                storeKey="windTunnelPortal"
                prefix="shuffledCastlePortals"
                updateItem={setCastlePortal}
            />
            </>
          </section>
        </section>
      </Modal>
    </span>
  )
}

export default ShuffledDKPortals
