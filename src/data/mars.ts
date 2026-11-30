// Chapter scripts for "Mars". Fifth series, read by the same deep, slow voice
// as Mercury. Same shape as the others: each paragraph is one cue, and the
// build script synthesises them in order and records start and end times.

import type { Chapter } from "@/data/chapters";

const m1: Chapter = {
  slug: "the-red-one",
  number: 1,
  title: "The Red One",
  minutes: "3 min",
  cues: [
    { text: "There is a light in the night sky that is not white, and not blue, and not steady. It is a small, warm orange point, brighter some years and fainter others, and it wanders against the stars more freely than anything else except Venus. People noticed it long before they knew what it was." },
    { text: "The Babylonians tracked it and named it for their god of war. The Greeks did the same, and the Romans carried that name forward, and it stuck: Mars, the god of conflict, for a world that has never had a war and never will." },
    { text: "The colour is the clue. That orange is not the colour of fire, though it looks like it from here. It is the colour of rust. The surface of Mars is covered in iron oxide dust, the same compound that makes a nail turn red in the rain." },
    { text: "For most of human history, that was very close to everything we knew. A red point, moving. Every few years it would brighten dramatically as Earth and Mars drew near, and then fade as we pulled away. It was a clock in the sky, and a question with no answer." },
    { text: "Then, in the seventeen hundreds and eighteen hundreds, telescopes got good enough to see a disc instead of a point. And that is when the trouble started. People saw lines. They saw patches. They saw a world that seemed, through the blur, to be remarkably like ours." },
    { text: "One astronomer, Giovanni Schiaparelli, mapped the planet in eighteen seventy seven and described features he called channels, using the Italian word canali. The word means channels, and it can mean a natural one. It was translated into English as canals, which can only mean something built." },
    { text: "That single word did a great deal of damage. It turned a distant planet into a place with an engineering project, and by implication, engineers. Other observers claimed to see the lines clearly too, even though the best telescopes of the age were barely able to resolve the surface at all." },
    { text: "A wealthy American, Percival Lowell, was convinced. He built an observatory in Arizona specifically to study Mars, and over the following years he drew hundreds of canals, crossing and recrossing the planet, and argued that they carried water from the poles to the dying cities of an ancient civilisation." },
    { text: "He was wrong, and not slightly wrong. The canals do not exist. They were an artefact of bad optics and a very human tendency to connect faint smudges into lines. When the first spacecraft reached Mars in the nineteen sixties, they found a bare, cratered, frozen desert, and not one canal." },
    { text: "And yet the idea had already done its work. Generations grew up thinking of Mars as a place with a past, a place that had water and air and possibly a story. When the truth arrived, it did not disappoint most of them. Because the truth, as it turned out, was stranger and better than the canals." },
  ],
};

const m2: Chapter = {
  slug: "the-neighbour",
  number: 2,
  title: "The Neighbour",
  minutes: "3 min",
  cues: [
    { text: "Mars is the fourth planet from the Sun, one step further out than us. It is about half the width of Earth, with a surface area of roughly the same size as all of Earth's dry land put together. That comparison is the one to hold onto. It is not a small world." },
    { text: "A day on Mars is twenty four hours and thirty seven minutes. That is close enough to ours that after a week of living on Mars time, your body would notice, but only just. The planet turns at almost the same rate as ours, which is one of several ways in which Mars is uncannily familiar." },
    { text: "The year is not familiar. Mars takes six hundred and eighty seven Earth days to go around the Sun, almost two of our years, because it orbits further out and travels more slowly. Its seasons therefore last about twice as long, and they are sharper, because its orbit is more stretched." },
    { text: "That stretch matters. Mars is closest to the Sun at the height of its southern summer, which makes that season hotter and shorter than the others. It has been enough to make the difference between the two hemispheres dramatic, and it has shaped the planet's weather for billions of years." },
    { text: "Its two moons are not really moons in the way we mean it for Earth. Phobos is about twenty two kilometres across and Deimos about twelve, irregular lumps of dark rock, both of them probably asteroids that were captured, though that is still argued about." },
    { text: "Phobos is so close that it rises in the west and sets in the east, and orbits the planet faster than Mars turns. It completes a circuit three times a day, and it is slowly falling, losing altitude, so in perhaps fifty million years it will break apart or hit the surface." },
    { text: "Deimos is calmer, further out, and small enough that from the ground it would look like a bright star. Two moons, both of them probably borrowed, one of them on a slow countdown. That is the whole of the Martian night sky's furniture." },
    { text: "There is more. The axis of Mars is tilted by about twenty five degrees, very close to the Earth's twenty three and a half, which means it has seasons in the same way we do and the ice caps grow and shrink through the year. There are vast extinct volcanoes, one of them far larger than anything on Earth, and a canyon system that would stretch across a continent." },
    { text: "It is the planet that most resembles ours in the ways that matter at a glance, and it is completely unlike ours in every way that matters for living. Getting to know it properly means holding both of those things at once." },
    { text: "That is the work of this series. Not the Mars of the canals, and not the Mars of the films, with cities and war and breathable air. The real one, which is quieter, colder, and far more interesting." },
  ],
};

const m3: Chapter = {
  slug: "thin-air",
  number: 3,
  title: "Thin Air",
  minutes: "3 min",
  cues: [
    { text: "The first thing any visitor would not notice is the atmosphere. That sounds like a joke, and it is not. If you were put on the surface of Mars without a helmet, you would not suffocate in the ordinary sense. You would be dead before you had time to consider the question, because the pressure is less than one percent of Earth's." },
    { text: "At that pressure, liquid water cannot exist for long. It boils away almost instantly. The air is mostly carbon dioxide, ninety five percent of it, with a little nitrogen and argon, and the amount of oxygen is so small that it is a rounding error, not a resource." },
    { text: "But the thin air is not nothing, and this is what makes Mars interesting. Winds move in it. Storms grow in it. There are dust devils, hundreds of metres tall, that wander the surface. And once every few years, the whole planet is wrapped in dust." },
    { text: "These dust storms are a genuine hazard. With no rain to wash the dust out of the air, particles stay suspended until they settle of their own accord, and during a global storm the amount of sunlight reaching the surface can fall so much that a solar powered rover cannot keep working. Something like that ended the Opportunity mission in twenty eighteen." },
    { text: "The sky is also the wrong colour. On Earth, the sky is blue because air molecules scatter short wavelengths of light. On Mars, the dust does the scattering, and it produces a sky that is usually a pale butterscotch, and at sunset, a curious blue glow around the sun that the rovers photographed again and again." },
    { text: "The thin air holds almost no heat. Days at the equator in summer can reach twenty degrees above zero, which sounds pleasant until you learn the same place at night drops to around seventy below. The planet has almost no thermal memory. Walk into shadow and you have changed the season." },
    { text: "Something on Mars does have a memory, and it is the dust itself. When the wind pushes dust around, it can leave the dark surface beneath exposed in patterns, and those patterns have been seen to change and fade and return, season after season, like handwriting being erased and written again." },
    { text: "This is why Mars lost its air in the first place, and it is a story that involves the planet's very core. Without a strong global magnetic field, the solar wind arrives unfiltered and is able to strip the upper atmosphere away, molecule by molecule, over billions of years. The air did not just drift off. It was taken." },
    { text: "There is a thin line of atmosphere on the planet's edge that the orbiters watch closely, and the current missions, including two small spacecraft arriving next year, are built almost entirely to understand it. The question is simple. How does a planet lose its sky?" },
    { text: "The answer matters because of what it implies. If Mars once had a thicker atmosphere, it may also have had flowing water on the surface, and it may have been warm enough for that water to stay. The air is not just weather. It is the difference between the Mars we see and the one that may once have existed." },
  ],
};

const m4: Chapter = {
  slug: "the-water",
  number: 4,
  title: "The Water Question",
  minutes: "3 min",
  cues: [
    { text: "In the mid twentieth century, the best pictures we had of Mars were smudges. Everyone expected the first spacecraft to settle the canal question once and for all, and to describe either a dead desert or a living world. What they actually found was something in between, and much more difficult to explain." },
    { text: "Mariner nine arrived in nineteen seventy one and photographed the entire planet. It found no canals. It also found something nobody had predicted: channels. Dry riverbeds, branching and braided, with features that looked exactly like water had run across the surface for long distances." },
    { text: "The Viking landers came next, and their cameras showed a surface scattered with rocks, and their instruments measured the soil. The biological experiments came back ambiguous, and the most careful reading of them was that they had found chemistry, not life. But the question of the water had only grown." },
    { text: "In two thousand and four, Opportunity landed in a small crater on a plain and, within weeks, found layered rock with a mineral called jarosite in it, which forms in acidic water. Its twin, Spirit, found signs of ancient hot springs. The evidence was no longer ambiguous. Water had been there." },
    { text: "Curiosity arrived in twenty twelve at a place called Gale Crater, which had once held a lake. It drilled into the rock and found clays and minerals that only form in fresh water, with a chemistry that was gentle rather than acidic. The lake had been habitable, at least in principle, and its deposits remain." },
    { text: "Then came the discovery that changed the tone of the whole discussion. The orbiters noticed sloped streaks on some crater walls that appeared to grow and darken in warm seasons, and then fade. They looked like flows of salt water, and for a few years they were described as exactly that." },
    { text: "The follow up work was less dramatic and more useful. The streaks are probably dry flows of sand and dust that only appear to move like a liquid, close to the angle at which loose grains can start to slide. The evidence for liquid water on the modern surface is now considered weak." },
    { text: "What is not weak is the water underground. Radar surveys have found layers of ice beneath the surface in the mid latitudes, and the Phoenix lander scraped a little away and found ice, and photographed it. The poles have ice caps in great quantities, and the layered deposits near them are a record of climate cycles." },
    { text: "Once, though, Mars almost certainly had standing water. The rovers have driven across the beds of ancient lakes and rivers, measured the layers, and counted the years in the rock. There were lakes, and they lasted. Whether they lasted long enough for anything to take hold is the hard question, and nothing yet answered it." },
    { text: "This is why the search goes on. Water is not proof of life, but water is the place to look. Every rover on Mars since Opportunity has been sent to follow that logic, and the planet has rewarded it with more evidence of a wet past than anyone expected, and no sign of life at all." },
  ],
};

const m5: Chapter = {
  slug: "the-mountains",
  number: 5,
  title: "The Biggest Things",
  minutes: "3 min",
  cues: [
    { text: "Mars has the largest volcano in the solar system, and it is not close. Olympus Mons is about twenty two kilometres high, roughly two and a half times the height of Everest, and it covers an area about the size of Poland. If you stood on its summit, you would be looking at the curve of the planet below you." },
    { text: "It is not alone. The Tharsis bulge holds a family of these things, four or five enormous shield volcanoes clustered on the same patch of crust, each one large enough to be a landmark on any other world. On Earth, plate tectonics keeps dragging volcanoes away from their own hot spots, so they never get this big." },
    { text: "Mars never had that. Its crust is a single piece, and so a hot spot underneath keeps erupting in the same place for billions of years, building a mountain out of its own lava. That is how Olympus Mons got so tall, and why it has a cliff at its edge, a scarp several kilometres high." },
    { text: "The summit has a caldera, a complex of overlapping collapsed craters, twenty kilometres across. Around it, the slopes are so gentle that from the ground you would not see a mountain at all, just a very long shallow rise. Its scale only makes sense from orbit." },
    { text: "Then there is the canyon. Valles Marineris is a gash across the planet's equator, about four thousand kilometres long, up to two hundred kilometres wide, and in places more than seven kilometres deep. The Grand Canyon is a scratch next to it." },
    { text: "It is not a river valley. It is a rip in the crust, a tectonic fracture that opened up as Tharsis pushed the surface apart, and was later widened by landslides and possibly by floods. Some of the walls show billions of years of layers, exposed in a cut that goes deep into the planet's history." },
    { text: "There is also something odd at the heart of Valles Marineris. Orbiters have found water bearing minerals in the lower walls, and a team using radar reported evidence of a body of water beneath the floor, sealed by ice and dust. It is disputed, and it would be extremely salty, but the possibility remains." },
    { text: "The northern hemisphere of Mars, meanwhile, is a vast low plain, much smoother than the south, which is higher and heavily cratered. The boundary between them is oddly abrupt, and one explanation is that something very large hit the planet early on, or that ancient oceans filled the low ground." },
    { text: "The scale of this landscape is difficult to convey honestly. Olympus Mons is so large that from its slopes, the curvature of the planet would hide its own base. Valles Marineris is so long that it would take hours to fly its length in a plane. These are not mountains and canyons the way we use the words. They are planetary events." },
    { text: "And all of it is quiet. There is no weather to speak of that could wear them down quickly. The erosion that makes Earth's mountains brief and sharp has been mostly absent for billions of years. Mars is a place where the biggest features ever made are still sitting there, barely touched." },
  ],
};

const m6: Chapter = {
  slug: "cold-and-ancient",
  number: 6,
  title: "Cold, and Very Old",
  minutes: "3 min",
  cues: [
    { text: "The average temperature on Mars is about sixty degrees below zero. There is no way to make that sound comfortable. It is roughly the temperature of the inside of a freezer, except that the freezer is the entire planet, and it has been that way for a very long time." },
    { text: "The cold shapes everything. Carbon dioxide freezes out of the atmosphere at the poles in winter, forming slabs of dry ice that can be metres thick, and this changes the pressure of the entire atmosphere over the course of a Martian year. The planet breathes in and out." },
    { text: "There is snow on Mars, though not the kind we have. It falls as ice crystals at the poles, and orbiters have seen clouds of water ice drifting. But the flakes are tiny, and they come down into a world so dry that they may not reach the ground before they evaporate." },
    { text: "The dryness is the other half of the story. The atmosphere holds so little water that the air can be described as a desert, and the whole planet as a desert at that. There is no rain. There is no fog, except in the deep canyons in the coldest mornings, and there is no liquid on the surface." },
    { text: "Yet Mars has ice caps, both of them, with a permanent part that survives the summer and a seasonal part that grows and shrinks. The northern cap is mostly water ice. The southern cap is layered, with water ice and frozen carbon dioxide alternating, like the rings of a tree." },
    { text: "The ground beneath the surface is colder still, and it holds ice in enormous quantities. The orbiters have mapped it with radar, and the amounts are enough to matter: not a curiosity, but a resource. Water for a future mission, and a record of a wetter past locked into the soil." },
    { text: "Cold does have one advantage for a visitor. It preserves things that would otherwise be gone. The rovers have found minerals that formed in water billions of years ago still sitting in place, unweathered, with their chemistry intact. On Earth, geology is constantly edited. On Mars, the earlier drafts are still there." },
    { text: "The cold also makes the surface slow. Dust moves, and sand dunes migrate, and some of the dark streaks change from year to year, but it is all at a glacial pace compared to Earth. A rock that fell onto the ground a hundred million years ago may still be sitting there, roughly where it landed." },
    { text: "That slowness is why Mars is such a good archive. The planet has been in a deep freeze for most of its life, and the layers of its surface have accumulated without being churned over by the processes that make Earth's rocks so young. Almost everything we want to know about its past is written there, undisturbed." },
    { text: "So the cold is not just a piece of the scenery. It is the reason we can look at the planet at all with any precision. Mars is a frozen library, and the books have not been moved in a very long time." },
  ],
};

const m7: Chapter = {
  slug: "the-machines",
  number: 7,
  title: "The Machines We Sent",
  minutes: "3 min",
  cues: [
    { text: "We have been sending machines to Mars since nineteen sixty, and most of them failed. The first few were lost on launch or missed the planet entirely. That is not a shameful record, given how hard the problem is, but it is worth saying plainly, because the successful ones stand on a pile of failures." },
    { text: "The first success was Mariner four in nineteen sixty five, which flew past and returned twenty one photographs of a battered, cratered surface with no canals and no cities. Then Mariner nine in nineteen seventy one, which became the first spacecraft to orbit another planet and mapped almost the entire surface." },
    { text: "The first successful landers were Viking one and two in nineteen seventy six. They sent back the first pictures taken from the surface, looked at the soil, and ran experiments designed to look for signs of life. Those experiments returned results that are still argued about, mostly because they were strange rather than conclusive." },
    { text: "After Viking, there was a lull, and then a return. Mars Pathfinder in nineteen ninety seven put a small rover named Sojourner onto the surface, the first wheels on Mars, and it worked for nearly three months. Everything we know about driving a rover was learned from that little box and the two since." },
    { text: "Spirit and Opportunity landed in two thousand and four, on opposite sides of the planet. Spirit found evidence of ancient hot springs and got stuck in soft ground a few years in. Opportunity drove further than any rover before it and kept going for fifteen years, until a dust storm in twenty eighteen finally cut off its power." },
    { text: "Phoenix landed near the north pole in two thousand and eight, scraped away the soil with its arm, and found water ice directly beneath it. It also watched snow fall from clouds above its own landing site, which nobody had expected to see." },
    { text: "Curiosity landed in twenty twelve, lowered to the surface by a rocket powered cradle on cables, a manoeuvre so unlikely that the team called it the seven minutes of terror. It is still there, fourteen years later, driving up the slopes of a mountain in the middle of an ancient crater." },
    { text: "In twenty twenty, three missions arrived within a few weeks of one another. The United Arab Emirates put an orbiter called Hope into a very high orbit to study the atmosphere. China landed Tianwen one and drove its rover, Zhurong, for about a year. And NASA landed Perseverance." },
    { text: "Perseverance brought a small helicopter named Ingenuity, which was meant to make five flights and instead made seventy two, and became the first aircraft to fly on another planet. It also carries instruments that can read the chemistry of rocks from a distance, and it has been filling tubes with samples ever since." },
    { text: "Today there are two working rovers, six orbiters, and two more missions on their way. There have been more than twenty successful missions to Mars in total. All of them, in a sense, are the same machine sent again: a way of being there without going there, and a very long conversation with a cold red world." },
  ],
};

const m8: Chapter = {
  slug: "the-mountains-we-must-climb",
  number: 8,
  title: "What Is Missing",
  minutes: "3 min",
  cues: [
    { text: "The question everyone wants answered is whether Mars ever had life. It is the reason for the rovers, the reason for the samples, and the reason people still care about a cold red ball of rock at the edge of the maps. And it is worth being honest about how far from an answer we are." },
    { text: "We know Mars was once habitable in a narrow sense. There was water, there was rock, there was energy from sunlight and from chemistry in the ground. The conditions for microbes as we know them were present, at least in some places, for some periods. That is a real result, and it is not the same as life." },
    { text: "The Viking experiments are still the closest anyone has come to a positive signal, and the closest they came was probably a false one. One experiment produced something that looked like respiration, and the consensus over the following decades has been that it was the soil chemistry, not biology." },
    { text: "The most promising place to look is in the rocks, and this is where the sample tubes come in. Perseverance has been drilling cores from a dried lake bed and sealing them, and the plan had always been to bring them home, where laboratories far larger than any rover can carry could examine them properly." },
    { text: "That plan is in trouble. In January twenty twenty six, the American and European return programme was effectively cancelled by budget decisions, and no replacement mission is funded. The tubes are still on Mars, ten of them lying on the ground at a depot and the rest riding on the rover." },
    { text: "This is a difficult thing to say plainly. The most carefully chosen geological samples ever collected from another planet are sitting in a crater, with nothing built to go and get them. They are not lost, and the cold, dry planet will keep them in good condition, but for now there is no way home." },
    { text: "Other efforts are moving. Japan's MMX mission launched in October twenty twenty six and is on its way to the moons of Mars, with the aim of returning material from Phobos in twenty thirty one. China's Tianwen three is planned for a launch around twenty twenty eight, aiming to return Mars samples by twenty thirty one." },
    { text: "The atmosphere is being studied too. The two small ESCAPADE spacecraft launched in twenty twenty five, and after a gravitational slingshot past Earth in November twenty twenty six, they are on their way to Mars to watch how the solar wind strips the air away." },
    { text: "So the search has not stopped, but it has changed shape. Instead of one grand campaign with a single conclusion, it is now a series of smaller attempts, spread across several countries, each one adding a piece. The answer may come from a rock returned by someone's mission, and we may not be the ones who sent it." },
    { text: "That is where the question sits as of today. Not answered, not abandoned, and no longer following the path anyone expected. A planet full of evidence, a handful of samples waiting, and a very great deal of patient work between them and us." },
  ],
};

const m9: Chapter = {
  slug: "the-sky-they-share",
  number: 9,
  title: "The Sky They Share",
  minutes: "3 min",
  cues: [
    { text: "There is a moment, on a clear night, when Mars is close enough to look like a small coin of orange light. If you know what you are doing with a small telescope, you can see the polar cap, and a smudge where the dark features are, and if the seeing is very good, a hint of the great canyon." },
    { text: "That is what people saw for centuries, and what they drew, and what they argued about. The long debate about canals was not stupid, in its way. It was the best that could be done with the tools of the time, looking at a world that was almost, but not quite, within reach." },
    { text: "What has changed is not just the resolution. It is the scale of the thing. Every image from the surface shows the same horizon, the same colour of sky, and the same sense of a place that exists continuously, whether or not anyone is looking at it. Mars stopped being a light and became a place." },
    { text: "It is a place with weather, and dust, and seasons, and frost, and shadows that move with the sun. It has a noon that is warm, a night that is brutal, and a sky that turns blue at the edges of the sunset. It has been photographed at every hour of its day, and it does not get less strange with familiarity." },
    { text: "The rovers have made a particular kind of image possible. You can look at a rock in the foreground of a photograph taken by a machine that drove there over months, and see the marks its wheels made in the dust. It is the closest thing to standing somewhere without standing there." },
    { text: "There is also the view from above. The orbiters produce images that are frankly beautiful, of dunes with ripples like fingerprints, of craters with ice in their floors, of dust storms rolling across the plain and covering half the planet. They are pictures of a world with its own logic and its own motion." },
    { text: "And there is the sky they share with us. The same Sun rises there, a little smaller and a little paler. The same stars come out at night, though the constellations would be unfamiliar from the surface, and the Earth appears as a bright evening star, blue and small, close to the Sun." },
    { text: "People have imagined standing on Mars and looking up at the Earth for a very long time. What the rovers have given us is not that, but something related. Pictures of the Earth from Mars, taken by orbiters, showing our world as a pale blue point in the Martian sky, small enough to hold between two fingers." },
    { text: "It is a strange kind of intimacy. The nearest place where people could conceivably go, seen from a distance where everything we have ever done is a single point of light. Both of those things are true, and the machines are what let us hold them at the same time." },
    { text: "So the sky is shared, and the planet is not. Mars will keep doing what it has been doing for four billion years, a little colder maybe, a little drier, with the same slow dust and the same long shadows. We will keep watching, and the watching is the relationship." },
  ],
};

const m10: Chapter = {
  slug: "the-next-mars",
  number: 10,
  title: "The Next Mars",
  minutes: "3 min",
  cues: [
    { text: "There is a version of the future in which people walk on Mars. It has been drawn and described and promised for nearly a century, and it remains the most compelling idea about space that most people have. It is worth asking, calmly, what it would actually take, and what it would mean." },
    { text: "The travel is the first problem, and it is the least interesting. A trip takes around seven months on the most efficient trajectory, and the window to leave opens roughly every twenty six months. The vehicle does not yet exist in a form anyone would send people in, and the journey is long enough to be a real medical problem." },
    { text: "The arrival is harder. Mars has just enough atmosphere to be dangerous and not enough to be useful. A lander has to shed most of its speed with rockets, in a thin air, with a heavy payload, and it has to do that without the kind of runway or infrastructure that makes landing on Earth routine." },
    { text: "Once there, the surface is hostile in specific, solvable, expensive ways. The pressure is a vacuum. The cold is constant. The dust is fine and gets into everything, including lungs and joints. The radiation from the sun and the galaxy is far higher than on Earth, because there is no thick atmosphere and no magnetic field to stop it." },
    { text: "Then there is the return. Coming home from Mars needs a vehicle built on the surface, fueled on the surface, and launched from the surface, which means manufacturing and fuel production somewhere no one has ever built a factory. That is the piece most plans quietly skip." },
    { text: "And it is why the small precursor missions matter. Making oxygen from the Martian air has been demonstrated, in a small way, by an instrument on Perseverance. Finding and using water ice is a solved problem in principle and not yet in practice. Every one of these is a brick in a wall that no one has started building." },
    { text: "There is a serious version of the argument that we should not go at all. It says that the money would save lives on Earth, that the planet is dead and will stay dead, and that our attention is better spent here. That case deserves to be met honestly, and it is not stupid." },
    { text: "There is also a serious version of the argument that we must go. It says that a species living on one planet is one accident away from ending, that Mars is the only place close enough to be a second home, and that the curiosity that got us across the oceans and into orbit is the same thing asking to go further." },
    { text: "What is certain is that no one is going soon, and that anyone who says otherwise is selling something. No agency has a funded, dated plan to land people on Mars. The companies that talk about it most are currently concentrating on the Moon, which is the sensible place to practice." },
    { text: "So the next Mars is likely to be a place of robots for a long time yet. That is not a disappointment. It is a world we are still learning to read, and the machines are doing work that will matter whoever eventually follows them, if anyone does. Mars is patient. It has been waiting four billion years, and it can wait a little longer." },
  ],
};

export const MARS_CHAPTERS: Chapter[] = [
  m1, m2, m3, m4, m5, m6, m7, m8, m9, m10,
];
