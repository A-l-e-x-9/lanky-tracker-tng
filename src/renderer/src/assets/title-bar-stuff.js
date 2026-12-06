//Begin title bar stuff:
      // 1. The character array
      const character = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                         1, 1, 1, 1, 1, 1, 2, 2, 2, 2,
                         1, 1, 2, 2, 1, 1, 1, 0, 0, 3,
                         4, 4, 4, 4, 4, 4, 0, 0, 0, 0,
                         0, 1, 2, 0, 0, 0, 0, 0, 0, 0,
                         2, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                         0, 0, 0, 1, 0, 0, 0, 0, 0, 0,
                         0, 0, 0, 0, 0, 0, 0, 0, 0, 2,
                         2, 2, 7, 7, 3, 5, 4, 4, 1, 1,
                         2, 5, 3, 2, 1, 4, 2, 2, 3, 5,
                         0, 1, 2, 2, 0, 0, 0, 0, 1, 1,
                         0, 0, 0, 1, 0, 0, 0, 0, 1, 0,
                         0, 1, 2, 0, 1, 0, 0, 0, 0, 0,
                         0, 1, 1, 6];

      let currentCharIndex = Math.round(Math.random() * character.length);
      const titleBar = document.getElementById('header');
      const getBody = document.getElementById('lanky-tracker');
      const characterNum = character[currentCharIndex];
      const isDST = false
      switch (characterNum) {
        case 7:
          titleBar.innerHTML = "<header id='seija'><h1>Seija Tracker</h1><h2>The Flipped Generation</h2><p id='tip'></p></header>"
          getBody.style.color = "#0080ff"
          if (isDST) {
            getBody.style.backgroundColor = "#000000"
          } else {
            getBody.style.backgroundColor = "#000040"
          }
          break
        case 6:
          titleBar.innerHTML = "<header id='funky'><h1>Lanky Tracker<br><sub>New Funky Mode!</sub></h1><h2><a href='https://www.youtube.com/watch?v=7h7bnYA1LXE'>What a Funky!</a></h2><p id='tip'></p></header>"
          if (isDST) {
            getBody.style.backgroundColor = "#002040"
          } else {
            getBody.style.backgroundColor = "#ffffff"
          }
          break
        case 5:
          titleBar.innerHTML = "<header id='cranky'><h1>Cranky Tracker</h1><h2>The First Generation</h2><p id='tip'></p></header>"
          if (isDST) {
            getBody.style.backgroundColor = "#402000"
          } else {
            getBody.style.backgroundColor = "#c06000"
          }
          break
        case 4:
          titleBar.innerHTML = "<header id='chunky'><h1>Chunky Tracker</h1><h2>The Dead Generation</h2><p id='tip'></p></header>"
          if (isDST) {
            getBody.style.backgroundColor = "#004020"
          } else {
            getBody.style.backgroundColor = "#00c060"
          }
          break
        case 3:
          titleBar.innerHTML = "<header id='tiny'><h1>Tiny Tracker</h1><h2>The Ponytail Generation</h2><p id='tip'></p></header>"
          if (isDST) {
            getBody.style.backgroundColor = "#400020"
          } else {
            getBody.style.backgroundColor = "#c00060"
          }
          break
        case 2:
          titleBar.innerHTML = "<header id='diddy'><h1>Diddy Tracker</h1><h2>Next Generation's Kong Quest</h2><p id='tip'></p></header>"
          if (isDST) {
            getBody.style.backgroundColor = "#400000"
          } else {
            getBody.style.backgroundColor = "#c00000"
          }
          break
        case 1:
          titleBar.innerHTML = "<header id='dk'><h1>DK Tracker</h1><h2>The OKAY! Generation</h2><p id='tip'></p></header>"
          if (isDST) {
            getBody.style.backgroundColor = "#404030"
          } else {
            getBody.style.backgroundColor = "#c0c060"
          }
          break
        case 0:
        default: //If 0, do nothing and leave the page's title as "Lanky Tracker: The Next Generation", with Lanky's picture and a blue background.
      }
//end title bar stuff

//Begin "tip" section:
      // 1. Array of tips to display
      const tips = [
          "TIP: Fungi Forest has mushrooms! (Also, if getting such Wrinkly hints bother you, then when building a seed in the Randomizer, you can select &quot;No Joke Hints&quot; in the Quality of Life section, under Hints.)",
          "TIP: Strong Kong being required to get DK's 5-Door Igloo banana is strictly a Randomizer creation. The original game expected you to do it without.",
          "TIP: Tag Barrels heal you. This is why standard seeds don't disable them even though Tag Anywhere should have rendered them obsolete.",
          "TIP: Evidently, the Zingers in the Hive Tunnel, Diddy's mine, and Chunky's vase room are ground yellowjackets...",
          "TIP: Checks with a yellow light on them can be gotten &quot;out of logic&quot;. Exactly what that means depends on what the check requires.",
          "TIP: If you turn on &quot;Angry Caves&quot;, a regular-sized Kosha will appear in the room where the giant Kosha was in Caves.",
          "TIP: Currently, this tracker does not account for shuffled Colored Bananas, so the &quot;Isles Banana Medals&quot; setting may very well be a scam.",
          "TIP: The podium in Chunky's museum room in Castle, across from Tiny's car race, was supposedly going to be relevant, but Rare had to cancel whatever it was to meet a deadline.",
          "TIP: There was going to be a refrigerator in DK's house that would've led to what is now Chunky's Gorilla Gone room at the start of Caves. Banjo-Kazooie's Ice Key may have also been involved at some point.",
          "TIP: You don't actually need to have water oscillation on to do certain tricks involving water.",
          "TIP: $8.01. (Thank you for supporting your local video game tracker!)",
          "TIP: It's always mornin' in the DK64 community.",
          "TIP: What exactly was Cranky Kong supposed to take to the fridge, anyway?",
          "TIP: You can cheat to swim if you don't have Diving. Go into first person view, look all the way down, and press B. Now you're underwater!",
          "TIP: The &quot;remove water oscillation&quot; option under Accessibility in the Randomizer does not remove the drunk effect when you get Chunky's ship banana in Galleon. To circumvent that, you must punch down only three barrels, then backflip with Diddy or Tiny.",
          "TIP: Diddy is the fastest swimmer. Lanky is slower by only a fraction of a second.",
          "TIP: With Chunky, you only need to hit the Necky twice in Tiny Temple to do one of Lanky's checks. You also only need to hit the Spider Boss once for a Tiny check in Forest. DK and Diddy are your fallbacks if he doesn't have Pineapples; they need three hits for the Necky and two for the spider.",
          "TIP: The Lanky barrel in his greenhouse in Castle is a total red herring. You can easily get that Banana without it.",
          "TIP: Don't confuse Cannons with Barrel Blast. Cannons comes from a white potion and is used for the Barrel Cannons on the ground. Barrel Blast comes from a yellow potion and enables DK's Barrel Blast levels as well as his phase of K. Rool.",
          "TIP: Throwing an orange at yourself allows you to do some checks involving insta-kill lava, but be quick!",
          "TIP: In the original game, the Puftups in Kutout's fight could move around. It's unclear why the Randomizer isn't yet aware of this.",
          "TIP: The &quot;Water is Lava&quot; setting also affects the shallow pools surrounding the Dungeon in Castle.",
          "TIP: This tracker does not account for bonus games. St. Clair Publications will not be held responsible for you getting 2%'d.",
          "TIP: Where Kroc will tell you to GET OUT: all five 5-Door Temple rooms (for succeeding), Diddy and Tiny's 5-Door Igloo rooms, Chunky's 5-Door Cabin room, and Lanky's greenhouse (for failing). (In the original game, he also appears if you fail Diddy's lower 5DC room, but a QoL setting gives you unlimited time there.)",
          "TIP: <a href='https://en.touhouwiki.net/wiki/Patchouli_Knowledge'>Patchouli Knowledge</a> is best 2hu. Mukyu.",
          "TIP: Shuries and Scubies CAN be killed, but it's very hard to do.",
          "TIP: Reject humanity. Return to monke.",
          "TIP: This tracker is sponsored by <em>Raid: Shadow Le...</em> (gets shot by an AK-47)",
          "TIP: You don't actually need Strong Kong for any check supposedly locked by it.",
          "TIP: DK doesn't care how many parallel universes ahead of him you are. All he cares about is if you can go through walls.",
          "TIP: Tiny Phase of K. Rool doesn't require Feathers. You can orange his toes.",
          "TIP: The official Nintendo Player's Guide claims that you need Primate Punch for the cancer that is Dogadon 2. Doing that will likely give Chunky a 2,300°F lava bath. The game seems to want to track raw number of hits, so Chunky's ordinary standing B move will do the job.",
          "TIP: The original game only expects you to get Keys 3 and 8 to complete it.",
          "TIP: If a Kong died in a seed with &quot;Irondonk&quot; on, you were never able to use that Kong again except in some specific circumstances. In Season 6, it was replaced with the &quot;Kong Death Wipes File&quot; option.",
          "TIP: Taking down the Blast-O-Matic in Helm causes the timer to freeze on a Helm Hurry seed, essentially making it a win condition. If you set the Helm start to &quot;Skip All&quot;, you will start the seed with the timer at zero, causing you to have essentially beaten the seed by doing nothing.",
          "TIP: ~kill the wabbit, kill the wabbit, kill the wabbit!~~~",
          "TIP: One of the four DK Coins you need to win &quot;Stash Snoop&quot; is right behind you.",
          "TIP: Setting a check to &quot;No Item&quot; in the Plandomizer can pre-open anything that check would make available. For example, setting &quot;Free the Seal&quot; to &quot;No Item&quot; makes the Seal Race available to you immediately.",
          "TIP: Among the things affected by &quot;Faster Checks&quot;:</p> <ul><li>DK Arcade (Round 1's reward goes to the Barrel Blast course; you only have to do two levels for Round 2's reward; prior to Season 5, 75 Meters didn't appear as a possible level)</li><li>Diddy's pincode room (only have to do one enemy wave)</li><li>That damn piano game (only have to do three rounds)</li><li>Tiny's car race (only one lap)</li><li>Chunky's toy monster fight (play-in rounds are skipped)</li><li>The Seal Race (one lap)</li><li>The Mechfish Agenda (no time limit; only have to hit the targets once each)</li>DK's Forest conveyor belt (3-digit combination)</li><li>The Owl Race (only one trip around the tree)</li><li>That damn rabbit race (only have to do the second version)</li><li>Ice Castle slamming (30 seconds)</li><li>Tiny's Castle car race (again, one lap)</li><li>Jetpac (target is 2,500 points)</li></ul><p>",
          "TIP: If it's foolish to get Colored Bananas for a level, that rules out all medals AND the boss.",
          "TIP: The Mario and DK franchises both debuted in the same game.",
          "TIP: Funky Kong is best character. (...in <em><del>Funky Bike</del> <ins>Mario Kart</ins> Wii</em>...)",
          "TIP: You can kill a Kosha with oranges. Bait it into doing its overhead club attack, then hit it while it's lifting its bat up.",
          "TIP: It's quite telling that Mad Jack pops out of the &quot;Reject&quot; bin...",
          "TIP: Rare used ancient voice samples from a man named Clarence Nash to voice Mad Jack. That's why he sounds like Donald Duck.",
          "TIP: #JusticeForRedneckKong",
          "TIP: Red and Purple Klaptraps, as well as all flying enemies, are immune to Shockwave.",
          "TIP: At various points in the Randomizer's development, there were: stinging Zingers that also shot flames, a squished version of the Beetle that you had to hit twice to kill, Irondonk mode, and a hint from Wrinkly along the lines of &quot;I have foreseen that there are no paths to the Hoard which contain [move]&quot;",
          "TIP: Since Season 3, you can enter Snide's house when you have no Blueprints to turn in to learn which Kongs are taking down Helm for your seed. (Prior to this, it was a Wrinkly hint.)",
          "TIP: Enter Cranky's house when you don't have anything to buy from him to learn if Jetpac will be needed for your seed or not. If not, he'll say it's a foolish game. If it is, he'll say he needs Medals &quot;for something you might need on your quest&quot;",
          "TIP: Prior to Version 4 of the Randomizer, every check requiring O-Stand Sprint could be done without it, although you might have had some difficulty. Following <a href='https://www.youtube.com/watch?v=Y9MA6-Vu3cg'>an EXTREMELY infamous race</a> where CharlesJarls choked a massive lead because he stubbornly insisted on doing the Rabbit Race with DK, that race was patched to require Sprint. Lanky's relevant Helm minigame was patched to also require Sprint as well, made obvious by the switch having a Lanky head on it.",
          "TIP: Because he requires Barrels in order to do it, Chunky Kong actually can't lift up a boulder with relative ease.",
          "TIP: You've come here looking for help on how to 1CC this game on Lunatic??? This isn't a Touhou tracker.",
          "TIP: After getting all 40 Blueprints, go to &quot;Bonus!&quot; and press A and B at the same time to enter a very creepy &quot;test room&quot;.",
          "TIP: Tiny is the worst swimmer, and quite slow on land. I guess she felt she didn't need to be quick and nimble for DK64. If you choose her, you might choose wrong...",
          "TIP: Climbing and Cannons are strictly creations of the Randomizer and don't exist in the original game, despite the DK Rap making the former look like it would've been a Tiny exclusive (&quot;~she can float through the air, and climb up trees~&quot;).",
          "TIP: Tiny's room and Diddy's lower rooms of the 5-Door Cabin are the only checks to hard-require Oranges...and even then, with enemy randomization, you might not need it in Randomizer seeds if a purple Klaptrap doesn't spawn.",
          "TIP: In <em>DK Bananza</em> (technically <em>Mario Kart World</em>), DK reverted back to his original arcade appearance.",
          "TIP: The fandom has tried naming the other 39 Kasplats over the years, but &quot;Kevin&quot; for Diddy's Galleon Kasplat is currently the only one that's stuck.",
          "TIP: The Wrinkly hint &quot;Entering [loading zone] should be of great interest to your quest.&quot; only appears in Loading Zone Randomizer seeds.",
          "TIP: The &quot;swim through walls&quot; glitch only works on some walls.",
          "TIP: In the original game, you could just walk right through the door blocking the entrance to the Factory lobby if you didn't yet have Key 2. This was an obvious patch for the Randomizer.",
          "TIP: <a href='https://en.touhouwiki.net/wiki/Tenshi_Hinanawi'>TENSHI</a> WALL",
          "TIP: If you know the solution to a feature Alex needs in this tracker that he hasn't put in yet, <a href='https://github.com/A-l-e-x-9/lanky-tracker-tng'>download the code yourself</a>, fix the problem, and make a pull request.",
          "TIP: The room seen in the &quot;K. Rool Press Button&quot; cutscene is stored inside DK Island, and can be reached with glitching.",
          "TIP: In the original game, the Mechfish Agenda became impossible if you had Sniper.",
          "TIP: Beans are good for you. Always eat your beans.",
          "TIP: The Bean™ makes for very bad alcohol. Don't drink and Donk.",
          "TIP: Pearls are made from clams. So does that mean the Mermaid doesn't actually own the Pearls in the Hype Chest and is poaching them, and by &quot;stealing&quot; them, did K. Rool actually take back what was rightfully his?",
          "TIP: You generally need a great amount of speed and/or lag to walk through walls in DK64...they're not as much of a suggestion as the fandom would have you believe.",
          "TIP: Git gud.",
          "TIP: JET SEED! >xD",
          "TIP: DK64 has no lives. There were going to be lives in the game at one point (manifesting themselves as silver balloons with a yellow star), but they got cut.",
          "TIP: Similar 3-D video games to DK64, including Rare's own <em>Banjo-Kazooie</em>, had an oxygen mechanic, so it's unclear why the Kongs have unlimited air when swimming underwater in DK64.",
          "TIP: Troff is the pig, and Scoff is the hippo.",
          "TIP: If Wrinkly says it's foolish to explore Troff 'n' Scoff, all seven bosses are dead for this seed.",
          "TIP: 2Dos and his friends consider the Forest Central Area and Area 2 to be one area, the &quot;Forest Center and Beanstalk&quot;. Similarly, the Crypt and Dungeon are one &quot;Castle Underground&quot;. It's unclear why they did this.",
          "TIP: In case it isn't obvious: Alex numbered the Forest areas after the Bananaports that take you there. Area 1 has the mills, Area 2 has The Bean™ and the tomatoes, Area 3 has the big mushroom, and Area 4 has the big tree with the Owl and Rabbit.",
          "TIP: The draw distance for one of Chunky's balloons in Galleon (the one over the 2-Door Ship) was bugged in the original game.",
          "TIP: <a href='https://en.touhouwiki.net/wiki/Mima'>Mima</a> and <a href='https://mariowiki.com/Geno'>Geno</a> aren't gonna be in this game, either; get over yourselves.",
          ".uh2 tseb si <a href='https://en.touhouwiki.net/wiki/Seija_Kijin'>nijiK ajieS</a> :PIT",
          "TIP: You've been thrown a huge bone if Wrinkly says it's foolish to explore Helm, the only whole level she can foolishly hint.",
          "TIP: In real life, you should never kill a cop. But in DK64 Rando seeds, killing Kops is your civic duty.",
          "TIP: Not all who play DK64 Randomizer seeds can or should be speedrunners. Play the game casually every once in a while.",
          "TIP: The Sturgeon General has determined that Kaizo ROM hacks are very hazardous to your health.",
          "TIP: <a href='https://scoobydoo.fandom.com/wiki/The_Diabolical_Disc_Demon'>Tony Synes</a> knew too much and couldn't deliver this tip.",
          "TIP: Is Stanley the Bugman even still alive?",
          "TIP: Crystal Coconuts have their origin in the DK Country cartoon, where there was only one, and it was supposedly plot-important.",
          "TIP: There exists a glitch that lets you, with DK's help, beat Dogadon 1 in a matter of seconds and get the Dogadon 2 item as a reward for it. In the original game, this was Key 5 being given to you in the Aztec boss battle, enabling a sequence break.",
          "TIP: Currently, this tracker doesn't account for shuffled Wrinkly Doors or Troff 'n' Scoff portals, so you're partially out of luck doing a Season 4 or Season 5 seed.",
          "TIP: The Ice Trap is so named because prior to Version 3 of the Randomizer, all it could do was freeze you. It can now make you slow, summon a GET OUT guy, disable tagging anywhere, cause you to lose all of your ammo/Crystal Coconuts/film/instruments, reverse your controls, make rocks fall, wax the floor, and more.",
          "TIP: Even Junk Items are useful if you need healing.",
          "TIP: In times of desperation, you may have to look at foolish-hinted locations to get Bananas.",
          "TIP: You can add a cooldown timer to the pause menu so that when you're looking at hints, you don't accidentally move away from the hint section. Just remember to multiply by 4 to get the time in seconds that you want!",
          "TIP: The &quot;Auto-Finish Bonus Barrels&quot; option doesn't work on Hideout Helm.",
          "TIP: Currently, the Randomizer doesn't work with DK64 ReKONGpiled despite the same people working on both projects. 2Dos, however, hopes to fix that.",
          "TIP: This tracker doesn't currently account for Archipelago...to do that, Alex would have to make trackers for the other games covered by it, or link up with people who have, and that would be quite a project...",
          "TIP: You can attack the Beetle at the start of Tiny's race in Aztec!",
          "TIP: Using this tracker is on the Way of the Hoard. It would be foolish to not use this tracker.",
          "TIP: This tip was konfiscated by the best Kop on the force."
      ];

      let currentTipIndex = Math.round(Math.random() * tips.length);
      const bannerElement = document.getElementById('tip');
      
      // 3. Initialize the first tip immediately
      bannerElement.innerHTML = tips[currentTipIndex];
//end "Tip" section
