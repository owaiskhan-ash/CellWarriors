// Chapter scripts for "The Earth". Same shape as The Sun: each paragraph is
// one subtitle cue, and the build script synthesises them in order and records
// start and end times, so the player can highlight the exact line being read.

import type { Chapter } from "@/data/chapters";

const e1: Chapter = {
  slug: "the-first-ground",
  number: 1,
  title: "The First Ground",
  minutes: "5 min",
  cues: [
    { text: "Everything you are standing on began as something you could not stand on at all. Four and a half billion years ago, there was no ground anywhere near here. There was only a cloud, a disc, and a young star beginning to burn." },
    { text: "In that disc, dust grains stuck together. Small ones met larger ones, and held. Within a few million years, the collisions had built something the size of a moon, then something the size of a planet." },
    { text: "The Earth that formed was not the Earth you know. It was molten. The heat of all that falling and crushing had melted it almost to the core, and its surface was a rolling ocean of rock, glowing the dull red of a cooling forge." },
    { text: "Nothing could have lived there. There was no water you could drink, no air you could breathe, and no solid place to put a foot. It was a beginning, and it looked nothing like a home." },
    { text: "Then the great violence came. A body roughly the size of Mars struck the young Earth a glancing blow. Most of it was absorbed. Some of the debris was thrown into orbit and gathered itself into the Moon." },
    { text: "That collision is not a side note. It set the Earth's spin, tilted its axis, and gave us the seasons. It also gave us a companion large enough to hold our tilt steady for billions of years." },
    { text: "For a long time after that, the Earth was still too hot to keep a surface. Rock rained down as it cooled. Volcanoes opened and poured out gas that had been trapped inside, and that gas began to gather above the ground." },
    { text: "You would not have recognised this atmosphere either. It held no oxygen. It was a thick, sour mix of carbon dioxide, nitrogen, methane and water vapour, lit by constant lightning and lit red from below by the cooling crust." },
    { text: "Then, at some point nobody can point to, the surface stopped glowing. A thin dark skin of solid rock formed over the whole planet. It was cracked in places, and those cracks leaked heat, but it was solid." },
    { text: "That skin was the first ground. Everything since, every mountain and beach and street you have ever walked on, is a later arrangement of the same material, moving slowly and repeatedly through the same cycles." },
    { text: "Water arrived around this time, from comets, or from the rocks that built the planet, or from both. It fell as rain for a very long time, and the low places filled, and the first seas began." },
    { text: "It is worth sitting with how unlikely it is that any of this is still here. The rock survived, the water stayed, and the star did not flare and strip it away. The Earth was, for a while, simply lucky." },
    { text: "This series is about that luck, and what was done with it. We will follow the ground from molten rock to soil, the water from steam to ocean, and the thin film of life that has rearranged the whole planet." },
    { text: "Because the story of the Earth is not really the story of a place. It is the story of the only place we know of where all of it happened at once: rock, water, air, and something that could look up and wonder." },
  ],
};

const e2: Chapter = {
  slug: "the-water-world",
  number: 2,
  title: "The Water World",
  minutes: "5 min",
  cues: [
    { text: "From space, the thing that marks us is not the land. It is the blue. Two thirds of the surface of the Earth is covered by water, and every drop of it has been through the sky and the rock more times than anyone can count." },
    { text: "We call this planet Earth, which is a strange name for a world that is mostly ocean. It would be a better name for the Moon. The truth is that we live on a water world with some islands on top." },
    { text: "Water is a small molecule, and an odd one. Its shape makes it hold on to its neighbours more strongly than it should, which is why it stays liquid across a wide range of temperatures, and why it takes so much heat to warm it." },
    { text: "That stubbornness is a gift. The oceans absorb the day's heat and give it back slowly at night, so the planet does not swing between scorching and freezing every twenty four hours. They are a vast, slow battery." },
    { text: "Water also carries heat around the planet. Warm water moves away from the tropics and cold water sinks and flows back, and that slow circulation of currents decides where rain falls, and where deserts are." },
    { text: "When it freezes, water does something almost nothing else does. It becomes lighter than its liquid form, so ice floats, and it forms a lid over the water beneath it, holding the warmth in and letting the life below survive a winter." },
    { text: "That floating ice has shaped the whole planet. Ice that builds up on land can flow outward as glaciers, and glaciers grind the rock under them and pile up ridges and valleys that outlast them by millions of years." },
    { text: "The Earth has frozen over more than once. Long before animals, ice is thought to have reached from the poles toward the equator, while the oceans below stayed liquid in the dark, which may be what kept life alive." },
    { text: "Water erodes everything it touches. Rain cracks rock, rivers carry the pieces away, and the sea grinds what is left into sand. Given enough time, water will wear down an entire mountain range to a flat plain." },
    { text: "The same water that wears rock down also feeds it. Rivers carry dissolved minerals from the land to the sea, and tiny creatures in the shallows build their shells and bones from those minerals and sink them to the bottom." },
    { text: "Over millions of years, those shells and bones pile up into limestone and chalk. The white cliffs standing over any sea are not stone in any simple sense. They are the packed remains of living things." },
    { text: "Water moves between the sea, the sky and the land with a rhythm you already know. It evaporates off the warm surface, rises, cools, forms cloud, and comes down somewhere else as rain, snow, or hail." },
    { text: "That cycle has run for billions of years, and it runs on sunlight. The sun lifts it up, and gravity brings it down, and between the two, the whole of the Earth's land surface has been shaped and reshaped." },
    { text: "So when you look at a stretch of water, you are looking at the second half of everything. Rock made a shape, and water carved it, and every river you have ever crossed is doing it still, quietly, all the time." },
  ],
};

const e3: Chapter = {
  slug: "the-skin-of-stone",
  number: 3,
  title: "The Skin of Stone",
  minutes: "5 min",
  cues: [
    { text: "The ground beneath you is not solid. It is a thin, broken shell, floating on rock so hot that it flows. Everything you have ever built sits on a few dozen kilometres of crust that is moving constantly and does not notice us at all." },
    { text: "If the Earth were an apple, the crust would be the skin. Under it, the mantle is thick and slow and hot, and deeper still the core is a ball of iron and nickel, part of it liquid, spinning against the rest." },
    { text: "That spinning iron core gives the Earth its magnetic field. A vast invisible bubble that reaches far into space and deflects most of the charged particles the Sun is constantly throwing at us." },
    { text: "Without that field, the solar wind would slowly strip away the atmosphere, the way it is thought to have stripped Mars. The air you just breathed is a gift from a ball of molten metal you will never see." },
    { text: "The crust is not one piece. It is broken into plates that fit together like a cracked shell, and they move on the hotter rock underneath at roughly the speed your fingernails grow." },
    { text: "Slow as that sounds, it is enough. Plates collide and push rock upward into mountain ranges. Plates split and pull apart, and new sea floor is created in the gap and spread outward in both directions." },
    { text: "Where one plate slides under another, it sinks back into the Earth. As it goes down, the water and rock it carries melt, and the melt rises, and a line of volcanoes appears above the boundary." },
    { text: "The Pacific is ringed by these boundaries. Most of the volcanoes and most of the strongest earthquakes on Earth happen along that ring, not because the Pacific is unlucky, but because it is surrounded by sinking plates." },
    { text: "Every so often, a plate slips at a boundary all at once. In seconds, the movement that had been building for a hundred years is released, and the ground moves, and a city that took generations to build changes in a minute." },
    { text: "We experience these events as disasters, and for us they are. On the scale of the planet they are simply how the shell adjusts. The Earth is not trying to be stable. It is being the thing it is." },
    { text: "The same forces that threaten us also make the land fertile. Volcanoes give new rock, full of minerals, which weathers into the richest soil on any continent. Some of the best farmland in the world is old lava." },
    { text: "The movement of plates has also carried life around, slowly, without any of it consenting. Land bridges have opened and closed, and species have been stranded on islands, and drifted alone into new forms." },
    { text: "Even the rock itself has a history. The oldest minerals found on Earth are older than the oldest rocks that contain them, recycled from a crust that has since been melted and reformed." },
    { text: "Nothing here stands still, and nothing here is permanent. The ground you trust is a moving skin on a hot and slowly turning world, and it has been carrying us, patiently, the entire time." },
  ],
};

const e4: Chapter = {
  slug: "the-breath",
  number: 4,
  title: "The Breath",
  minutes: "5 min",
  cues: [
    { text: "There is a thin blue film around this planet, closer than most people imagine. If the Earth were the size of an apple, the part of the atmosphere that keeps you alive would be no thicker than the apple's skin." },
    { text: "You have been breathing it since the moment you were born, and you have probably never once had to think about it. That is the whole point of a good atmosphere. It makes itself forgettable." },
    { text: "The air is mostly nitrogen, with about a fifth oxygen, and a trace of other things. Oxygen is the part your body needs, and oxygen is the part that was not here for the first half of Earth's history." },
    { text: "For billions of years, the atmosphere held no free oxygen at all. It was a mix of carbon dioxide and methane and nitrogen, and the sky would have been orange with haze and hard to see through." },
    { text: "Then something small began to use sunlight to make sugar, and oxygen was the waste. For a very long time, that waste was absorbed by iron in the oceans and by rock, and it harmed nothing at all." },
    { text: "Eventually the sinks filled up. Oxygen began to accumulate in the water, and then to escape into the sky, and the chemistry of the whole surface of the planet changed over a few hundred million years." },
    { text: "For much of the life that already existed, this was a catastrophe. Oxygen is corrosive. It was poison to most of the world, which is why a great many creatures died, and why the survivors had to hide or adapt." },
    { text: "Some adapted by learning to use it. Oxygen is an excellent fuel, and creatures that could breathe it became far more active than anything that came before, because energy stops being the bottleneck." },
    { text: "Oxygen in the upper sky also made an ozone layer, a shield against the harder light from the Sun. With that shield in place, life could leave the safety of the water and come out onto the land." },
    { text: "So the air is not a backdrop. It is the record of a chemical event that nearly ended the world and then enabled everything that came after, including us." },
    { text: "Today the air is a mixture in balance. Plants and algae release oxygen, animals and fires and decay use it up, and the two sides have stayed roughly matched for a very long time." },
    { text: "The atmosphere also keeps us warm. Gases in it let sunlight through but trap the heat coming back up from the surface, and without that effect, the planet would be far colder than it is, and probably frozen." },
    { text: "We are now changing that balance. Burning ancient carbon puts gas back into the air that had been buried for millions of years, and the effect is small per breath and enormous in total." },
    { text: "You cannot see the film around this planet, and you have never touched it. It is the most delicate thing holding you here, and every breath you take is a transaction with it." },
  ],
};

const e5: Chapter = {
  slug: "the-living-rock",
  number: 5,
  title: "The Living Rock",
  minutes: "5 min",
  cues: [
    { text: "Soil is not dirt. It is a living thing, in the sense that it is made and maintained by organisms, and if you kill them, it does not take long for the soil to go with them." },
    { text: "The story of soil begins with bare rock. Rain, wind and ice break it into grains. The first organisms to arrive are small and stubborn: bacteria, algae, lichen, thriving on a surface with almost nothing to offer." },
    { text: "Their bodies and their waste add the first organic matter to the mineral grains. That mixture holds water better, so more of it sticks to the surface rather than washing away, and the process accelerates." },
    { text: "Plants follow, then roots that work the material deeper, then animals in their millions: mites, worms, and creatures smaller than you can see, all of them eating, excreting and dying in place." },
    { text: "What builds up is a structure with air in it. Soil is not solid, it is a rigid sponge, half mineral and half living, and the air pockets are what let roots breathe and water drain down and away." },
    { text: "A single gram of healthy soil can hold billions of bacteria and thousands of kinds of them, along with fungi whose threads reach for metres, trading water and sugar with plant roots in the dark." },
    { text: "That underground network is one of the least understood parts of the planet. Trees in a forest may be joined by fungal threads, passing along sugars and alarm signals from one plant to another." },
    { text: "Soil also stores carbon. Dead plant material goes down into it and stays there, held in the dark away from oxygen, and the amount of carbon in soil is larger than in the atmosphere and all the plants above it combined." },
    { text: "Ploughing, overgrazing and clearing turn that stored carbon back into gas. It is estimated that farming has already released a large part of the soil carbon that was present before, into the air, over centuries." },
    { text: "The loss also makes soil easier to wash or blow away. A field that loses its soil structure becomes a thin dusty layer over rock, and once it is gone, forming it again takes centuries or longer." },
    { text: "Dry winds can lift entire fields. In the nineteen thirties, a long period of drought and bad farming lifted millions of tonnes of topsoil off the plains of North America and carried it to the coast." },
    { text: "Farming can also rebuild soil. Leaving it undisturbed, planting cover between harvests, and keeping living roots in it holds the structure together and lets organic matter collect instead of blowing away." },
    { text: "We owe an enormous amount to a few centimetres of dark material, made by creatures that live for a season and are never named, and everything we eat comes out of it." },
    { text: "So when you stand on a field, on a lawn, or anywhere with a bit of green, you are standing on a city. It is one we did not build, and one we are only now beginning to understand." },
  ],
};

const e6: Chapter = {
  slug: "the-great-shuffling",
  number: 6,
  title: "The Great Shuffling",
  minutes: "5 min",
  cues: [
    { text: "The creatures on this planet are not scattered at random. Step outside and you will find a particular set of plants and animals in one place, and a different set a day's drive away." },
    { text: "That pattern is not only temperature. The shape of the land matters. Deserts, mountain ranges and seas are barriers, and a barrier for a small animal is a different thing from a barrier for a large one." },
    { text: "The Earth has been giving life these barriers and taking them away for hundreds of millions of years, and the movement of continents has been doing most of the work." },
    { text: "At times, land that is now under a few hundred metres of ocean was dry all the way across. At other times, two continents joined, and two separate worlds spilled into one another." },
    { text: "That happened about three million years ago. The American continents joined at a narrow strip that is now Panama, and animals that had evolved apart for tens of millions of years met in the middle." },
    { text: "The exchange was enormous and uneven. Marsupials had thrived in the south, and did badly once the northern creatures arrived. Some of the arrivals found no competition and spread through the whole continent." },
    { text: "The other direction was just as dramatic. Animals crossed north out of South America, into a world they had never met, and some of them had no idea that the land continued for another twelve thousand kilometres." },
    { text: "When humans started moving, we did the same thing faster. Ships, roads, and flight are so new that the species distributions we see today still look like a map of the world as it was a few centuries ago." },
    { text: "Every place has its own deep history of arrivals. Australia's animals are famous not because they are unusual, but because a continent that drifted away did not receive the migration that reshaped everyone else." },
    { text: "Some of these histories have been read from DNA. The same kind of animal separated on either side of a strait long ago will often be closer to each other than to the mainland versions, because the strait is recent." },
    { text: "Then people started moving plants and animals on purpose. A seed in a ship's cargo, a cat that came to hunt mice on a ship, a disease that travelled in a mosquito, all of these crossed barriers without consent." },
    { text: "The shuffling never stopped. It is going on right now, in the ballast of a ship, in the wheels of a plane, in the mud on a hiking boot, and the planet is becoming a single, mixed place faster than ever before." },
    { text: "The long story is one of repeated collision and separation. Where you are standing has been a meeting point, a bridge, and a dead end, several times over, and nothing about it is permanent." },
    { text: "So the life around you is not what evolved here. It is what arrived here and survived, and the list of arrivals, including us, is longer than anyone could believe." },
  ],
};

const e7: Chapter = {
  slug: "the-clock-of-ice",
  number: 7,
  title: "The Clock of Ice",
  minutes: "5 min",
  cues: [
    { text: "The Earth has not been warm in the way it is now for most of the last few million years. We are living in a brief break in the cold, and the ice is not gone. It is only waiting." },
    { text: "The last ice age ended about twelve thousand years ago. Thick sheets of ice covered northern Europe and most of Canada and the northern United States, and sea level was over a hundred metres lower." },
    { text: "So much water was locked up as ice that a walker could have crossed from France to England, or from Asia to North America, without getting wet." },
    { text: "These cold spells are not a single event, they are a rhythm. The ice advances and retreats across the planet roughly every hundred thousand years, and we have been on the warmer side for an unusually long time." },
    { text: "The rhythm is set by the way the planet moves. Its orbit stretches and rounds, its axis tilts more or less, and the tilt wobbles. Together these shift the sunlight falling on northern latitudes, just enough." },
    { text: "A tiny wobble in summer sunlight can decide whether the previous winter's snow melts. If a summer is cool enough, the snow lasts, and the next winter adds to it, and a glacier starts to be a glacier." },
    { text: "Ice reflects sunlight almost completely. That means a growing ice sheet cools the ground around it further, which grows more ice. Once that process is underway, it can carry the whole planet toward cold." },
    { text: "These shifts are also visible in the rock and in the ice. Cores drilled deep into Greenland and Antarctica hold trapped air from thousands of years ago, and its bubbles tell us what the air was made of." },
    { text: "What those bubbles record is not smooth and gentle. Temperature swings occur suddenly, over decades, with the entire climate of the northern world shifting in less than a human lifetime." },
    { text: "The end of the last cold period released enough water into the ocean to raise the sea over a hundred metres, in a few thousand years, flooding the coastlines that humans had been living along." },
    { text: "That is the landscape of the present. The seas we know were filled by a flood, and the shore you know was once a hundred metres below the surface. The shape of the coast is only a snapshot." },
    { text: "Because the tilt and orbit cycles are predictable, astronomers can calculate when the next cold period would naturally begin. It would be in tens of thousands of years, if nothing else interfered." },
    { text: "Something has interfered. We have already released enough carbon to push the planet warmer for a very long time, and the question is now whether the ice sheets can go back to their cold rhythm at all." },
    { text: "The ice will not come back in our lifetimes. What we are living through is a shift between two states of a slow, patient, planetary clock, and we have just reached into it and moved the hand." },
  ],
};

const e8: Chapter = {
  slug: "the-moving-sky",
  number: 8,
  title: "The Moving Sky",
  minutes: "5 min",
  cues: [
    { text: "The sky is not a screen. It is the other half of the planet, and it moves with a force you have seen a thousand times and probably never named. The wind is the atmosphere trying to even itself out." },
    { text: "Warm air rises and cold air sinks. That alone would make simple circles, rising at the equator and sinking at the poles, but the Earth is spinning, and that bends every one of those circles sideways." },
    { text: "The bending has a name, and it is not a force in the way gravity is. It is the consequence of us standing on a turning world. Move north in the northern hemisphere, and the ground below you slows to the east." },
    { text: "The result is a set of great bands circling the globe. Trade winds in the tropics, westerlies in the middle latitudes, and near the poles, winds that spiral outward from the cold, dry caps." },
    { text: "These bands are why the world has wet regions and dry regions. Where the air is rising it carries water vapour, which condenses as it climbs. Where the air is sinking, it stays dry, and that is where deserts are." },
    { text: "The Sahara, the Arabian desert, the Australian interior, and the great dry stretches of the Americas are all sitting under downward-moving air, in bands that circle the globe at the same latitudes." },
    { text: "The bands can move. A warm year can push the boundary of the tropics a few hundred kilometres farther out, and the places that were reliably wet become dry, and the places that were dry become dryer." },
    { text: "There are larger patterns too. In the Pacific, warm water sloshes slowly from one side of the ocean to the other, and that single shift rearranges rainfall across four continents for months at a time." },
    { text: "These changes matter more than the temperature alone. A crop does not care about an average, it cares about whether the rain came at the right time, and how long the dry spell lasted." },
    { text: "The whole system is driven by heat arriving unevenly. The tropics receive much more sunlight than the poles, and the wind exists to carry that excess heat away toward the cold, which it never quite finishes doing." },
    { text: "Light itself matters. Tiny particles of dust and salt can float in the air and seed a cloud, and without them, water vapour would be much slower to condense and the skies would be clearer and much dryer." },
    { text: "Even the shape of the ground steers the wind. Air forced up and over a mountain range cools and drops its rain on the near side, which leaves the far side dry and shadowed, and these rain shadows shape whole countries." },
    { text: "Everything about the air you see is the result of a turning planet, warm poles, a star above it, and a surface that pushes back. It is a machine so large we can only see its smallest parts at once." },
    { text: "The net effect is not stability. It is a balance that is always being reached, never held, which is why the sky is the most changeable thing you look at, and the most predictable in the long run." },
  ],
};

const e9: Chapter = {
  slug: "the-thin-film",
  number: 9,
  title: "The Thin Film",
  minutes: "5 min",
  cues: [
    { text: "All the life on Earth sits in a layer so thin it would not show on a photograph of the planet. On the scale of the globe, the living world is a coat of paint on a football." },
    { text: "Everything green lives in the sunlight, and sunlight only reaches the top of the ocean. Below a few hundred metres, the water is dark, and whatever lives there is not growing, it is eating." },
    { text: "Half the breathing on this planet happens where you cannot see it. Tiny drifting plants in the surface water release oxygen as they grow, and there are so many of them that they produce more than the forests do." },
    { text: "They are not plants in the way a tree is a plant. They are single cells, mostly too small to see, drifting in the currents with no direction of their own, and they are the base of nearly every food chain in the sea." },
    { text: "They pull carbon out of the water as they grow, and when they die, some of them sink. Their shells and bodies fall into the deep, carrying carbon with them, where it can stay buried for thousands of years." },
    { text: "This is one of the ways the planet has controlled its own temperature. Over long periods, carbon has moved from the air into living things and rock, and back again, in a slow exchange called the carbon cycle." },
    { text: "Life also changed the atmosphere from the bottom up. The oxygen you breathe was produced by these organisms over billions of years, and the rocks that contain iron took it out of the water and stored it." },
    { text: "It works in the other direction too. A volcano releases carbon, the air warms, the rocks break down faster, and the faster breakdown pulls carbon back out of the air and into the sea. The planet regulates itself." },
    { text: "That regulation is slow. It takes hundreds of thousands of years for weathering and ocean chemistry to move the needle. That is long enough for the planet to recover from almost anything, and far too slow for us." },
    { text: "The living film also shapes the land. Plants hold soil in place, roots split rock, beavers build dams, and algae grows in the snow and makes it melt faster. None of this is deliberate; it is cause and effect." },
    { text: "The boundary between life and non-life is not where people expect. There are organisms that live in boiling water, in acid, in salt, in ice, and far below the surface in rock that has never seen the sun." },
    { text: "Some of that deep rock life has been there for millions of years, dividing more slowly than you can notice, using the chemistry of the rock instead of the light of the star, and it is largely untouched by anything we do." },
    { text: "Even our own cells are a kind of partnership. The machinery inside them that produces energy was once a free-living bacterium that was swallowed, not digested, and it now lives inside us as part of what we are." },
    { text: "The thin film is not a layer on the planet. It is a process that the planet is doing, and we are inside it, made of it, and entirely dependent on it continuing." },
  ],
};

const e10: Chapter = {
  slug: "the-only-known-world",
  number: 10,
  title: "The Only Known World",
  minutes: "5 min",
  cues: [
    { text: "We have now looked at thousands of worlds around other stars. Some are bigger, some are hotter, some are closer to their sun than Mercury is to ours. So far, none of them is known to hold anything alive." },
    { text: "That does not mean we are alone. It means the instruments we have can read a planet's size and its orbit and very little more, and life, if it is there, may be small and hidden and hard to detect." },
    { text: "What the search has revealed is how carefully this one world is arranged. The distance from the star, the tilt of the axis, the size of the companion moon, the presence of a spinning iron core." },
    { text: "Change any of those by a small amount and the story is different. Too close and the oceans boil. Too far and they freeze. No core and the air is stripped. No moon and the seasons drift out of order." },
    { text: "The list is long and none of it was chosen. The Earth is this way because of a collision here, a rock there, and a few billion years of the luck to keep it. It is not a design, it is an outcome." },
    { text: "We are also living through an unusual moment. The Earth has never been as warm and stable as during the last ten thousand years, and it is that stability, more than anything, that made farming and cities possible." },
    { text: "In the past century, we have taken the carbon of an ancient atmosphere out of the ground and put it back into the sky, and the planet is already responding in ways we can measure." },
    { text: "This is not a story about the planet dying. The planet has been through far worse, and it will continue to be a planet long after we are gone. It is the living film at the top that is vulnerable." },
    { text: "Even now, the Earth is teaching us what to value. The water cycle, the soil, the air and the thin green film are not scenery. They are the life support of every living thing we know of, and they are not guaranteed." },
    { text: "It is possible to look up at a night sky and feel small, and it is possible to look down and feel the same. Either way, the ground under your feet is the most documented object in the universe." },
    { text: "We know its age, measured in the lead of its rocks. We know its temperature across millions of years, read from ice. We know how it was formed and how it changed, and we still live inside that process." },
    { text: "Every person who has ever lived has been standing on the same few kilometres of shell, breathing the same film of air, drinking the same water that has been round the cycle before them." },
    { text: "There is no second Earth that we know of. Not yet. For now, this is the only place in the universe where all of this has come together at once, and the only place we can be from." },
    { text: "So as you go about your day, the ground will be moving under you, the planet will be spinning you through space, and the air will keep going into your lungs. It is all one system, and it is all one story." },
  ],
};

export const EARTH_CHAPTERS: Chapter[] = [
  e1, e2, e3, e4, e5, e6, e7, e8, e9, e10,
];
