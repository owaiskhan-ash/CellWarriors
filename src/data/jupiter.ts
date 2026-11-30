// Chapter scripts for "Jupiter". Sixth series, read by the same deep, slow voice
// as Mercury and Mars. Same shape as the others: each paragraph is one cue, and
// the build script synthesises them in order and records start and end times.

import type { Chapter } from "@/data/chapters";

const j1: Chapter = {
  slug: "the-fifth-light",
  number: 1,
  title: "The Fifth Light",
  minutes: "3 min",
  cues: [
    { text: "Jupiter is the fifth planet from the Sun, and it is the size of an idea rather than a place. Everything else in the solar system is a rounding error next to it. If you could empty the Sun and put all the planets inside, Jupiter would take up more room than every other one of them combined." },
    { text: "It is eleven times the width of Earth, and more than three hundred times its mass. Its mass alone is two and a half times everything else in orbit around the Sun put together, moons and asteroids and dust included. There is the Sun, and then there is Jupiter, and then there is the rest of us." },
    { text: "In the sky it is not the brightest planet. Venus and Mars outshine it at their best. But Jupiter is the one that comes out early, a steady white point that does not twinkle, so consistent that ancient observers built calendars around it and called it the wanderer among the stars." },
    { text: "It takes almost twelve Earth years to go around the Sun. That is slow and orderly, and it meant that the first people to watch it closely could use it to keep time across a whole generation. A child would see Jupiter return to the same place in the sky at about the age of twelve." },
    { text: "A day on Jupiter is the opposite. It turns once every nine hours and fifty six minutes, the fastest spin of any planet. It is so large and so quick that its equator bulges visibly outward and its inside is not a sphere at all but a slightly flattened, squashed shape." },
    { text: "That speed is the origin of almost everything you can see. Because the planet turns so fast, its clouds are stretched into bands, and those bands are the first real thing anyone notices when they look through a telescope. Horizontal stripes. A pattern, for a world that has no surface to stand on." },
    { text: "What you are looking at, when you look at Jupiter, is the top of an atmosphere. There is no ground. The gas gets thicker and warmer and more compressed as you go down, without ever becoming a place where you could stand. The word surface does not really apply." },
    { text: "This is the first of five gas giants, and Jupiter is the largest. Reading about it is a strange exercise, because almost every intuition we carry from the rocky worlds inverts. There is no land, no coast, no horizon, and no weather that happens above solid ground. There is only depth." },
    { text: "It has more than ninety moons, a number that keeps growing as the small ones are found, and four of them are large enough to be worlds in their own right. Some of those moons have oceans. One of them is the best candidate for life outside Earth that we know of." },
    { text: "Jupiter is also a predator. Its gravity has shaped the solar system, throwing comets out of it, capturing some as moons, and clearing a gap in the belt of rocks between it and Mars that nothing has ever crossed. This series is about that planet, and about what it has done to everything around it." },
  ],
};

const j2: Chapter = {
  slug: "what-a-star-is-not",
  number: 2,
  title: "What a Star Is Not",
  minutes: "3 min",
  cues: [
    { text: "Jupiter is often described as a failed star, which is both true and misleading. It is true in the sense that it is made of the same stuff as the Sun, mostly hydrogen and helium, and that it formed from the same cloud at the same time. It is misleading in the sense that it never came close." },
    { text: "To start fusion, a body needs to be heavy enough to crush hydrogen atoms together in its core, and the number is around eighty times Jupiter's mass. Jupiter would need to gain seventy nine of itself before anything ignited. The gap is not narrow. It is a different category of object." },
    { text: "There is a class of objects in between, and we have found thousands of them. Brown dwarfs are heavier than planets and lighter than stars, and they glow dimly in the infrared as they slowly cool. Some form like stars, out of collapsing gas, and some probably form like planets, and the difference is not always visible." },
    { text: "So Jupiter is the largest object in the solar system that did not light up. Its core never got hot enough, and it has been slowly leaking its heat outward ever since, a planet-sized ember going dark over billions of years." },
    { text: "It does emit more heat than it receives from the Sun. That is a real result, measured by the first probes to reach it. Jupiter generates its own, partly from the slow settling of material inside it, and partly from what is left of its formation heat even now." },
    { text: "The composition is close to the Sun's, but not identical, and the differences are the interesting part. Jupiter has more heavy elements in its atmosphere than a pure solar mix would give it, which suggests that it collected a great deal of solid material on its way up." },
    { text: "How it formed is still argued. One idea is that it started as a solid core of rock and ice roughly ten times the mass of the Earth, which then drew in gas from the surrounding cloud. The other is that the gas collapsed directly, without a core, and that it is now more mixed inside than the first idea allows." },
    { text: "The Juno spacecraft was sent, in part, to test exactly this. It measured the planet's gravity field and found that Jupiter has a core that is not a neat ball, but a diffuse and fuzzy region that blends into the layers around it. That does not cleanly match either story." },
    { text: "So the answer to what Jupiter is, for now, is that it is a planet of unsettled origins. It is old enough to have been here before the Earth, and close enough that we have studied it for centuries, and we still cannot say exactly how it was assembled." },
    { text: "That is the honest way to describe it. Not a failed star, but a world that took a different path early on and went enormous instead of igniting, and that has been the dominant object in its neighbourhood ever since." },
  ],
};

const j3: Chapter = {
  slug: "bands-and-storms",
  number: 3,
  title: "Bands and Storms",
  minutes: "3 min",
  cues: [
    { text: "Look at Jupiter through any decent telescope, and the planet divides into stripes. Pale cream bands at the equator. Darker brown ones further north and south. A texture in the middle that looks, very faintly, like cream being stirred into coffee." },
    { text: "Those stripes are not painted on. They are jet streams, winds that run parallel to the equator, in alternating directions and at different speeds, and they are separated by zones where the flow turns over and rises or sinks. Jupiter has several of these, stacked like a road map." },
    { text: "The wind speeds are not modest. In the fastest bands the winds run at about four hundred kilometres an hour, and they have been doing that for as long as anyone has been able to measure them. This is not weather in the Earth sense, where a storm comes and then goes. It is a permanent structure." },
    { text: "The colours come from chemistry, and it is still not entirely clear which chemistry. The pale zones are clouds of ammonia ice, high and cold. The dark belts are deeper, warmer, thought to expose compounds that have been altered by sunlight, and no simple recipe reproduces the colours exactly." },
    { text: "And then there is the Great Red Spot, which is the most famous thing on the planet and the most difficult to explain. It is a storm, an anticyclone, wider than the Earth, that has been running for at least a century and may be much older." },
    { text: "It was seen in the eighteen hundreds, and possibly in the sixteen hundreds by observers who drew a spot in roughly the right place. For something that is just weather, that is an extraordinary lifespan. On Earth, a hurricane lasts a week. This has been in the same place for two hundred years." },
    { text: "It is shrinking. Observers have measured it going from something that could hold three Earths across to something a little wider than one, and the rate of contraction has been roughly steady in recent decades. It is not certain whether it is slowly dying or simply changing shape." },
    { text: "The winds around its edge are ferocious, faster than anything in the bands, and the whole thing sits high above the surrounding cloud, a raised plateau of storm with its own internal circulation. Juno has flown over it several times and photographed the turbulence from directly above." },
    { text: "From above, the storms stop looking like spots. The close images show spirals and swirls and chains of smaller vortices, organised in a way that looks more like a fluid experiment than a planet. There is a whole architecture to the clouds that no telescope from Earth can see." },
    { text: "None of it is anchored to ground. Without a surface to slow it down, the weather of Jupiter is free to do what weather does when nothing stops it, and what it does is go round and round for centuries, in the same bands, at the same latitudes, with the persistence of a planet that has nothing else to do." },
  ],
};

const j4: Chapter = {
  slug: "the-inside",
  number: 4,
  title: "The Inside",
  minutes: "3 min",
  cues: [
    { text: "Everything we know about the inside of Jupiter is indirect. No probe has ever gone far down, and none could. The pressure increases so quickly with depth that any instrument would be crushed long before it reached anything interesting, and the temperature would be beyond any material we can build with." },
    { text: "The layers are inferred from how the planet behaves from outside: its gravity, its magnetic field, the heat coming out of it, and the way radio signals pass through its atmosphere. Those measurements add up to a picture, and the picture is strange." },
    { text: "At the top there is gas, thin enough to be familiar, mostly hydrogen and helium with traces of everything else. As you descend, it gets denser, but stays a gas for a surprisingly long way. Then, at a depth where the pressure is immense, hydrogen stops behaving like a gas." },
    { text: "It becomes a fluid metal. Under those conditions, hydrogen atoms lose their grip on their electrons, and the material becomes electrically conductive, which is a sentence that sounds like physics fiction until you remember that the same thing happens inside the Earth with iron, only at much lower pressure and much lower temperature." },
    { text: "This is the key to the whole planet, because a rotating conductor generates a magnetic field. Jupiter's field is the largest structure in the solar system apart from the Sun's own. If you could see it, it would be bigger than the full Moon in our sky, and it is tilted slightly and offset from the planet's spin axis." },
    { text: "That magnetic field traps particles, and the result is a radiation belt far more intense than the Earth's. The environment around Jupiter is one of the most hostile places in the solar system for electronics, which is why every spacecraft that visits has to be designed around survival rather than science." },
    { text: "Deeper still, there is a core, or something like one. Juno's gravity measurements suggest a region of heavy elements mixed into the hydrogen rather than a clean ball of rock, and the boundary is diffuse, spread over a substantial fraction of the planet's radius." },
    { text: "The inside is also still cooling. Jupiter radiates more heat than it receives, and the slow contraction that produces it is why the planet is slowly getting smaller, by around two centimetres a year. That is not much, but over the age of the solar system it adds up." },
    { text: "There is one more oddity. The interior is thought to rotate almost like a solid body, faster than the visible clouds near the equator and slower than those near the poles. The atmosphere comes and goes at its own speeds, but the inside keeps a much steadier time." },
    { text: "So the picture is a layered ball of fluid metal with a fuzzy core, wrapped in a thin skin of clouds, spinning fast enough to flatten itself, and generating a magnetic field that fills a volume of space larger than the Sun itself." },
  ],
};

const j5: Chapter = {
  slug: "the-court",
  number: 5,
  title: "The Court",
  minutes: "3 min",
  cues: [
    { text: "Jupiter has more than ninety moons, and the list is still being added to. Most of them are small, dark, irregular lumps of rock and ice a few kilometres across, and many are probably asteroids that were captured and never left. They orbit far out, in clusters, and some of them go round the wrong way." },
    { text: "Four of them are different. In sixteen ten, Galileo pointed a telescope at Jupiter and saw four points of light beside it, in a line, changing position from night to night. They were moons, and their movement was a small demonstration that not everything in the sky goes around the Earth." },
    { text: "They are called Io, Europa, Ganymede and Callisto after the lovers of Zeus, and their names were not given by Galileo, who called them the Medicean stars after his patron. The naming was done later, and it stuck, and it is now the convention for the whole system." },
    { text: "They are not equal. Ganymede is the largest moon in the solar system, bigger than the planet Mercury. Callisto is almost the same size. Europa is a little smaller than our Moon, and Io is between the two, and each of them turned out to be a completely different world." },
    { text: "The reason is tidal heating. The four moons pull on each other in a repeating pattern, and that flexing deforms their insides, and the friction of the deformation produces heat. It is the same mechanism that keeps the Earth's oceans moving, applied to solid rock, at a scale that melts it." },
    { text: "Io is the result. It is the most volcanically active body in the solar system, with hundreds of volcanoes and plumes that can rise hundreds of kilometres above the surface. Its surface is repaved constantly, and it has almost no craters, because any crater that forms is buried within a few million years." },
    { text: "Europa has the most interesting surface. It is smooth, icy, and crossed with a network of dark lines, like a cracked eggshell, and there are almost no craters. The cracks look like a shell that has shifted on top of something flexible, and the something is water." },
    { text: "Ganymede is the largest and the calmest, with a surface of both dark ancient terrain and bright grooved regions, and its own magnetic field, which no other moon has. Callisto is the most cratered object known, a ball of ancient ice and rock that has barely changed since the solar system was young." },
    { text: "There are also the small ones. Metis, Adrastea, Amalthea and Thebe orbit inside the big four, small and dark, and they are close enough to be swept up by the radiation belts. Juno has flown past several of them, and the close passes have revealed shapes that are not quite like anything else in the outer solar system." },
    { text: "And there are rings. Faint ones, made of dust kicked up by impacts on the small inner moons, too thin to see from Earth. Jupiter is not Saturn, and its rings are a faint afterthought, but they are there, and they are part of the same system." },
  ],
};

const j6: Chapter = {
  slug: "the-two-oceans",
  number: 6,
  title: "The Two Oceans",
  minutes: "3 min",
  cues: [
    { text: "Two of the moons of Jupiter are the strongest candidates for life beyond Earth that we have, and they are candidates for the same reason. They both appear to have liquid water, in enormous quantities, sealed under a shell of ice." },
    { text: "Europa is the favourite. It is slightly smaller than our Moon, but its surface has almost no craters, which means it is being resurfaced, and the only plausible engine for that resurfacing is liquid water underneath. Estimates put the ocean at a hundred kilometres deep." },
    { text: "That is more water than every ocean on Earth combined, held inside a moon that would fit inside our own. The ocean is covered by an ice shell, ten to thirty kilometres thick, which is why we cannot see it and why the surface is so smooth." },
    { text: "The evidence is indirect but consistent. The surface is salt water ice, or something close to it. There are salts on the surface that seem to have come from below. The magnetic field induced in the moon by Jupiter's field behaves as if there is a conductive layer near the surface, which a salty ocean would be." },
    { text: "The problem is the radiation. Europa sits deep in Jupiter's radiation belt, and its surface is bombarded by particles that would sterilise anything on it. If life exists there, it is not on the surface. It would be in the water below the ice, protected by the shell." },
    { text: "Ganymede is the quieter candidate. It has an ocean too, probably deeper and probably under a much thicker crust, and it has its own magnetic field, which makes the measurements more complicated to interpret. It is a moon with an interior that is still evolving, and it may be warm at the bottom of its ocean." },
    { text: "There is also Callisto, which is less discussed but has an induced field too, and may be the least altered of the four. If its ocean has been stable for billions of years, and if it has exchange with the rock below, it would be a place where chemistry could have had time to work." },
    { text: "None of this is proof of life. Water is a requirement, not a guarantee. The chemistry needs an energy source, and the chemistry needs to be able to run for a long time, and neither is settled by the presence of an ocean. But these are the only places in the solar system where all three are plausible at once." },
    { text: "And they are close enough to investigate. That is why the traffic to Jupiter is what it is. Europa Clipper will make nearly fifty close passes of Europa, some within twenty five kilometres of the ice, with radar designed to find the water. JUICE will do the same for Ganymede and Callisto, and will eventually orbit Ganymede." },
    { text: "If there is life in the solar system outside Earth, the most likely place is not the surface of Mars. It is an ocean under ice, on a moon of Jupiter, in the dark, with no sunlight and no sky, warmed by tides and chemistry. It is the least likely place to find something, if you think by looks. It may be the most likely place to find something, if you think by physics." },
  ],
};

const j7: Chapter = {
  slug: "the-machines-we-sent-to-jupiter",
  number: 7,
  title: "The Machines We Sent",
  minutes: "3 min",
  cues: [
    { text: "Jupiter is far enough away that it took until the nineteen seventies to visit, and the first visits were brief. Pioneer ten flew past in nineteen seventy three, Pioneer eleven the following year, and between them they proved that the asteroid belt could be crossed without being hit and that a spacecraft could reach the outer planets at all." },
    { text: "Then came the Voyagers. Voyager one and two arrived in nineteen seventy nine, and they sent back images that changed the scale of everything. Volcanic plumes on Io. Cracks on Europa. The Great Red Spot in detail. The rings. Storms at a resolution no telescope could reach." },
    { text: "Voyager two went on to Saturn and Uranus and Neptune, and Voyager one went outward toward the heliopause, and both are still working. But their Jupiter passes set the standard, and almost every image of Jupiter you have seen was made by something that was built to imitate them." },
    { text: "Then there was Galileo, which arrived in nineteen ninety five and became the first spacecraft to orbit Jupiter. It dropped a small probe into the atmosphere, which survived for about an hour and sent back measurements of the composition, pressure and winds before it was crushed." },
    { text: "Galileo orbited for eight years, and its single antenna never deployed properly, so it sent its data back at a crawl. It still managed to discover the induced magnetic field at Europa, provide the strongest evidence for the subsurface oceans, and photograph the moons in detail. It was finally destroyed in two thousand and three, deliberately, into Jupiter's atmosphere." },
    { text: "In two thousand and seven, New Horizons went past on its way to Pluto, using Jupiter as a slingshot and taking the first close images of the Great Red Spot's interior turbulence. It was a preview of what the next mission would do properly." },
    { text: "Juno arrived in twenty sixteen. It was built to orbit over the poles, which no spacecraft had done, because the science there is about the interior rather than the surface: gravity, magnetic field, the deep composition, the structure of the core." },
    { text: "Its solar panels are enormous, because sunlight at Jupiter is only about four percent of what it is at Earth, and the spacecraft is smaller than the span of its arrays. It has no camera in the usual sense. The instrument that produces the pictures was added almost as an afterthought, for public outreach, and has produced most of the images the mission is known for." },
    { text: "Juno has now been at Jupiter for a decade, far past its planned end. It was extended to twenty twenty eight, and its original ending, a deliberate plunge into the planet, was cancelled. The gravity of the moons had slowly bent its orbit until it was no longer passing close to Europa, so the reason for the plunge had gone." },
    { text: "So it is still flying, in a long and continuously reshaped orbit, passing close to the small inner moons now, Metis and Thebe and Amalthea, and still sending back data. There are two more missions on their way, both of which will arrive in this decade and change what we know again." },
  ],
};

const j8: Chapter = {
  slug: "what-comes-next",
  number: 8,
  title: "What Comes Next",
  minutes: "3 min",
  cues: [
    { text: "Two spacecraft are on their way to Jupiter, and between them they will answer the question that everything else has been circling for thirty years, which is what is inside the oceans of the icy moons." },
    { text: "The first is Europa Clipper. It launched in October twenty twenty four, and it is a large spacecraft, the largest planetary probe ever built for a single target, with solar arrays that unfold to thirty metres across. It swung past Mars in March twenty twenty five." },
    { text: "It comes back past Earth on the third of December twenty twenty six, close enough to be seen in the sky, using our gravity to bend its path toward Jupiter. It will arrive in April twenty thirty, and then make nearly fifty close passes of Europa, some within twenty five kilometres of the ice." },
    { text: "The instruments are chosen for the water. A radar that can sound through the ice. Cameras that can see the cracks up close. A spectrometer that can read the composition of the surface. A magnetometer to measure the ocean indirectly. And a dust analyser to catch particles thrown off the surface." },
    { text: "The second is JUICE, the Jupiter Icy Moons Explorer, run by the European Space Agency. It launched in twenty twenty three, and it has taken a longer route, with flybys of the Moon, Venus and Earth, and one more Earth pass due in twenty twenty nine." },
    { text: "It passed eight thousand kilometres from Earth in September twenty twenty six, and it will arrive at Jupiter in July twenty thirty one. Where Clipper focuses on Europa, JUICE is built for Ganymede and Callisto, and it will eventually go into orbit around Ganymede itself." },
    { text: "That will be a first. No spacecraft has ever orbited a moon other than our own. JUICE in orbit around Ganymede in twenty thirty four will be the first time we have gone into orbit around another planet's moon, and the first time a moon has had a visitor that stayed." },
    { text: "The two missions overlap. Europa Clipper arrives in twenty thirty, JUICE in twenty thirty one, and both will be operating in the system at the same time, which means their measurements can be compared directly. Two spacecraft, two agencies, one target." },
    { text: "There is a deeper point to all of this. Everything we have learned about Jupiter so far has come from moments, flybys and orbits and brief visits. Europa Clipper and JUICE are built to stay, and staying is how a place stops being an image and becomes a landscape." },
    { text: "That is what is coming next. Not a landing on Jupiter, which is not possible in the way people imagine, but a long quiet look at its moons, and at the oceans under their ice, and at the chemistry of a place where life might be, in the dark, with no need for a sun." },
  ],
};

const j9: Chapter = {
  slug: "the-great-gravity-well",
  number: 9,
  title: "The Great Gravity Well",
  minutes: "3 min",
  cues: [
    { text: "Jupiter is the largest object in the solar system after the Sun, and its gravity dominates the space around it. It has shaped the arrangement of everything from the asteroid belt outward, and it has been doing it for four and a half billion years." },
    { text: "The asteroid belt sits between Mars and Jupiter, and it is not really a belt of debris in the way it is drawn. The rocks are spread so thinly that a spacecraft can pass through it without noticing. But it is thinner than it would have been, because Jupiter has had its hands on it." },
    { text: "The same gravity created gaps in the belt, and it causes the Lagrange points, the places where the pull of the Sun and the pull of Jupiter balance, and where asteroids collect. Two clusters of them, one ahead of Jupiter and one behind, are called the Trojans." },
    { text: "The Trojans are estimated to number about as many as the main belt, and they are not the same kinds of objects. They are a mix of types, some of them dark and carbon-rich, some of them icy, and their origin is not settled. They may be material that formed at the same distance as Jupiter and was trapped, rather than rocks that wandered in." },
    { text: "Jupiter also deflects things. It has captured comets into orbits around itself, and it has thrown others out of the solar system entirely. It has been both a shield and a hazard for the inner planets, and which one it has been, on balance, is a genuinely open question." },
    { text: "The old picture was that Jupiter protected us, standing like a goalkeeper and catching comets that would otherwise hit the Earth. The newer simulations are less flattering. A large planet can also redirect objects inward, and it can disturb the orbits of the small bodies it fails to catch." },
    { text: "What is certain is that the solar system would be a different shape without it. The belt would be denser or thinner, the comets would come in on different paths, and the arrangement of the outer planets would not have settled into the pattern it has now." },
    { text: "There is a hypothesis that Jupiter moved. A great deal of evidence suggests the giant planets did not form where they are now, and that Jupiter may have migrated inward and then outward again early in the history of the solar system, scattering material as it went." },
    { text: "If that is right, then the planets we see today are the survivors of a much more violent arrangement, and Jupiter is the object that did most of the rearranging. It is not just the largest thing out there. It is the reason the rest of us are where we are." },
    { text: "So Jupiter is not only a world to be studied. It is a force that shaped the conditions in which this solar system, and this planet, came to exist. The Earth is a small rock in the inner system, and its neighbourhood was laid out by something enormous, out past the belt." },
  ],
};

const j10: Chapter = {
  slug: "the-next-jupiter",
  number: 10,
  title: "The Next Jupiter",
  minutes: "3 min",
  cues: [
    { text: "For most of human history, the planets of other stars were invisible, and Jupiter was our only example of a giant world. That has changed. We now know of thousands of planets around other stars, and a large fraction of them are of a size and kind that our own solar system does not have." },
    { text: "The first confirmed planet around a normal star was found in nineteen ninety five, around a star called 51 Pegasi, and it was a gas giant in an orbit of four days. That was the beginning of a period in which almost every new system was announced and then immediately puzzled over, with a hot giant where none should be." },
    { text: "The cause was the technique. The first planets found were the ones that could be detected, which meant the ones that pulled hardest on their stars and were closest to them. The catalogue was, for a while, a portrait of the rare and the extreme rather than a representative sample." },
    { text: "It has broadened since. We now have planets of every size and every distance, and the most common kind is not like anything in our solar system. Super-Earths and mini-Neptunes, worlds a few times the size of ours, with no clear analogue here, are the most common planets in the galaxy." },
    { text: "Jupiter is still the reference. It is the only giant planet close enough to study in detail, and comparing it to the others is how we interpret what we see around other stars. Every atmospheric model, every estimate of a planet's composition, is calibrated, at some level, against Jupiter." },
    { text: "Its atmosphere tells us about the composition of the outer solar system. Its magnetic field tells us about how a rotating fluid generates a dynamo. Its moons tell us what a system looks like when a giant planet is at its centre, and whether such systems can contain oceans and perhaps life." },
    { text: "The detail matters. We now have observations of the atmospheres of distant planets, from transits and from direct imaging, and those observations are compared to the same physics that we use for Jupiter. Without a local example, they would be guesses. With one, they are measurements." },
    { text: "There is one thing we still cannot do, and it is worth saying plainly. We cannot go to Jupiter. Not with people, and not with a probe that survives long. Its radiation, its pressure, its gravity, and its distance make it one of the most difficult targets in the solar system." },
    { text: "But its moons are reachable, and they are where the future of Jupiter science lies. Europa, Ganymede and Callisto are the places where people might one day go, if anyone goes outward at all, because they have water, and water is the most important resource a travelling civilisation can find." },
    { text: "So the next Jupiter is likely to be a place we visit closely, through its moons, rather than a place we land on. It is the giant at the centre of the system, and the worlds that matter are in orbit around it, hidden under ice, waiting to be looked at properly." },
  ],
};

export const JUPITER_CHAPTERS: Chapter[] = [
  j1, j2, j3, j4, j5, j6, j7, j8, j9, j10,
];
