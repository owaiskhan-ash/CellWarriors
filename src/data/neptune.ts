// Chapter scripts for "Neptune". Ninth series, read by the same deep, slow
// voice as Mercury, Mars, Jupiter and Saturn. Same shape as the others: each
// paragraph is one cue, and the build script synthesises them in order and
// records times.

import type { Chapter } from "@/data/chapters";

const n1: Chapter = {
  slug: "found-on-paper",
  number: 1,
  title: "Found on Paper",
  minutes: "3 min",
  cues: [
    { text: "Neptune is the only planet in the solar system that was found before it was seen. It was discovered with mathematics, on paper, and the telescope was only used afterwards, to check the answer." },
    { text: "The story begins with Uranus, which was not behaving. After its discovery in seventeen eighty one, astronomers tracked it carefully, and the records of older observations gave them a century of data." },
    { text: "The predicted path did not match the real one. Uranus was arriving at points slightly early, then slightly late, in a pattern too regular to be error. Something unseen was pulling on it." },
    { text: "The idea was simple, and carrying it out was not. If a body of a certain mass sits at a certain place, its gravity produces a known disturbance. Work backwards from the disturbance and you can find the body." },
    { text: "An English mathematician, John Couch Adams, worked the problem out in eighteen forty five. A French mathematician, Urbain Le Verrier, did the same work independently, and published first." },
    { text: "Le Verrier sent his prediction to the Berlin Observatory. On the night of the twenty third of September, eighteen forty six, Johann Galle pointed a telescope at the position and found the planet within about a degree." },
    { text: "It is one of the great moments in the history of science. A human being worked out where an unseen world had to be, told someone in another country to look there, and it was there." },
    { text: "There is a second half to the story that is less comfortable. When Voyager two flew past Neptune in nineteen eighty nine, it measured the planet's mass and found it a little different from the figure Le Verrier had assumed." },
    { text: "The modern calculation suggests that the position of Neptune cannot be predicted from Uranus alone, at least not to the precision the discovery required. The work was slightly wrong, and the answer was right, by a margin that has never been fully explained." },
    { text: "Le Verrier spent the rest of his career certain there was another planet inside Mercury's orbit, because Mercury had a wobble of its own. He predicted it, and named it Vulcan, and it was never found. The wobble was explained later, by Einstein, with a better theory of gravity." },
  ],
};

const n2: Chapter = {
  slug: "the-last-giant",
  number: 2,
  title: "The Last Giant",
  minutes: "3 min",
  cues: [
    { text: "Neptune is the outermost planet in the solar system. Thirty times further from the Sun than the Earth, so far away that sunlight reaching it has been travelling for four hours." },
    { text: "Most of the history of the solar system happened before anyone looked at Neptune through a good telescope. It completed its one circuit of the Sun since discovery in twenty eleven, so it has now been round once in the whole time we have watched it." },
    { text: "It is the smaller of the two ice giants, about three and a half times the width of the Earth, and it is slightly smaller in diameter than Uranus, though slightly more massive." },
    { text: "The year is a hundred and sixty four and a half Earth years. The day is sixteen hours and six minutes, measured from the wobble of the magnetic field in the radio emission, which is one of the things Voyager did best." },
    { text: "Its orbit is nearly circular, compared with the orbits of the smaller icy worlds beyond it, which are stretched and tilted. Neptune is the last of the eight planets to follow the same flat track as the rest." },
    { text: "Its discovery closed the solar system. Before eighteen forty six there was a gap between Saturn and the edge of everything, and after it there was none." },
    { text: "But there is a small anomaly in how it got there. Neptune did not form in the place it now occupies. The solar system was too thinly spread at that distance to make a planet that big, quickly enough." },
    { text: "The accepted idea is that the giants migrated, moving through the disc of material after they formed, and that Neptune travelled outward. The evidence is in the small icy bodies beyond it, which were scattered as it moved." },
    { text: "The region beyond Neptune is called the Kuiper belt, and it is where comets come from, and where the dwarf planets are, and where a small probe went in twenty fifteen and sent back the most surprising pictures of the century." },
    { text: "That story belongs to the next series. Neptune is the gate. The eight planets end here, and everything further out is a different kind of place." },
  ],
};

const n3: Chapter = {
  slug: "the-wind",
  number: 3,
  title: "The Wind",
  minutes: "3 min",
  cues: [
    { text: "Neptune has the fastest winds in the solar system. At the equator and in the mid latitudes they reach around two thousand kilometres an hour, which is supersonic in the thin, cold air of the planet." },
    { text: "This is the puzzle of Neptune. It receives about a thousandth of the sunlight the Earth does, and it is among the coldest places in the solar system, and it has weather more violent than anything on the other giants." },
    { text: "The answer is heat from inside. Neptune radiates about two point six times as much energy as it receives from the Sun, which is a substantial flow, and it is what drives the atmosphere." },
    { text: "Where that heat comes from is not settled. The best explanation is the same process thought to be at work inside Saturn: heavier material sinking slowly through a lighter one, releasing gravitational energy as it goes." },
    { text: "Why Uranus, a near twin in size and composition, has no such flow is one of the biggest questions about the pair. Two planets, built of similar things, with very different inside temperatures." },
    { text: "The winds on Neptune are also not where you would expect. The fastest are in the mid latitudes, not at the equator, and they blow westward, against the rotation of the planet." },
    { text: "At its poles there is another pattern. Neptune's south pole is the warmest place on the planet, by a few degrees, which sounds insignificant until you remember that the south pole has been in darkness for decades." },
    { text: "Voyager also recorded an enormous dark storm in the southern hemisphere, the Great Dark Spot, and a bright companion cloud beneath it that moved with it." },
    { text: "Hubble looked again in nineteen ninety four and the spot was gone. New ones have appeared since, in different places, and the pattern is now clear: these storms form and dissolve over a few years." },
    { text: "Wind at two thousand kilometres an hour, on a world with a thousandth of our sunlight, powered by heat from inside it. It is the strangest weather in the solar system, and the least explained." },
  ],
};

const n4: Chapter = {
  slug: "the-blue",
  number: 4,
  title: "The Blue",
  minutes: "3 min",
  cues: [
    { text: "Neptune is the bluest thing in the solar system after the Earth, and for a long time the explanation was simple. Methane in the upper atmosphere absorbs red light, so the light that comes back is blue." },
    { text: "That is correct as far as it goes, and it does not go far enough. Uranus has as much methane as Neptune, and Uranus is pale green and featureless rather than saturated blue." },
    { text: "So there is a second thing at work, and the leading candidate is haze. Neptune's atmosphere appears to contain a layer of particles, likely methane ices and organic compounds, that scatters blue light more strongly." },
    { text: "Neptune also has an upper haze that is thicker and more variable than the one at Uranus, which would account for the deeper colour and for the way the blue changes as the storms come and go." },
    { text: "This is the sort of question that a single flyby cannot answer. Voyager had a handful of instruments and a few hours. A colour is a spectrum, and a spectrum measured through a moving atmosphere over months would settle it." },
    { text: "The clouds themselves are mostly methane ice, forming high in the atmosphere in a way that resembles cirrus here, and casting shadows on the layer beneath in the Voyager images." },
    { text: "Below that, the atmosphere is mostly hydrogen and helium, with methane, ammonia and water in smaller amounts, all of it moving in bands and zones the way the other giant planets do." },
    { text: "The interior is the same family of materials as Uranus: a rocky core, a thick hot mantle of water, ammonia and methane, and a hydrogen envelope above it. The field is tilted and offset in the same strange way." },
    { text: "One difference is the heat. Neptune generates that internal flow. Uranus does not. The pair are a natural experiment, and we have one data point at each." },
    { text: "The bluest planet, the windiest planet, the last one out, and the only one visited by a single spacecraft that could not stay." },
  ],
};

const n5: Chapter = {
  slug: "half-seen",
  number: 5,
  title: "Half Seen",
  minutes: "3 min",
  cues: [
    { text: "There is a detail about Neptune that is easy to miss and hard to forget. When Voyager two flew past it, in nineteen eighty nine, the spacecraft could only see part of the planet clearly." },
    { text: "The geometry left the southern hemisphere in sunlight and much of the northern side in darkness, in the middle of a season that lasts forty years, so half of Neptune was simply not visible." },
    { text: "What the spacecraft did see was a world with a great dark storm, bright companion clouds, and a scooter, a small bright feature that moved round the planet faster than the rest of the atmosphere." },
    { text: "It also saw a planet with broken rings. The rings of Neptune are faint and clumpy, with bright arcs where the material is gathered together, held in place by the small moon Galatea." },
    { text: "The rings had been seen from Earth before, as flickers in the light of a background star, the same technique that found the rings of Uranus. Voyager confirmed them and found the arcs." },
    { text: "The magnetic field was tilted about forty seven degrees from the rotation axis and offset from the centre, close enough to Uranus that the two are now treated as a class." },
    { text: "The aurorae were faint. The one measured on the night side was weak compared with Earth's, which is consistent with how little energy reaches the top of the atmosphere from the Sun." },
    { text: "It found six moons. Five of them were small and dark and close in, and one, Proteus, is a lumpy body about four hundred kilometres across, large enough to be nearly round but not quite." },
    { text: "And then it was gone. The spacecraft had already flown past Jupiter, Saturn and Uranus, it was running low on power, and the path took it south and out. There has been no mission since." },
    { text: "Thirty seven years of telescope observations, and a few hours of close range. That is the entire record of humanity's knowledge of Neptune up close." },
  ],
};

const n6: Chapter = {
  slug: "triton",
  number: 6,
  title: "Triton",
  minutes: "3 min",
  cues: [
    { text: "Triton is the largest moon of Neptune, and it is one of the strangest objects in the solar system. It is about two thousand seven hundred kilometres across, a little smaller than our Moon." },
    { text: "It orbits backwards. Every large moon in the solar system goes round its planet in the same direction the planet turns, except Triton, which travels the other way." },
    { text: "A moon cannot form backwards from the same disc that made the planet. So Triton was not born there. It was captured, most likely from the Kuiper belt, the ring of icy bodies beyond Neptune." },
    { text: "The capture would have been violent. To slow an object enough to be caught, something has to take away its momentum, and the usual mechanism is a collision or a close encounter with another body." },
    { text: "It probably arrived as part of a binary pair, which is common among the small icy worlds. Neptune's gravity pulled the pair apart, and one half stayed in orbit while the other was thrown out." },
    { text: "The capture would also have destroyed any moons Neptune already had, which is consistent with the odd, chaotic orbits of the small inner moons that remain." },
    { text: "Triton's surface is a patchwork. The south polar cap is bright nitrogen ice, and in the middle latitudes there is a terrain that the Voyager team called cantaloupe, because that is exactly what it looks like." },
    { text: "It is dimpled, on a scale of tens of kilometres, and nothing else in the solar system quite resembles it. The best ideas involve slow convection in the ice, or the loss of material from below." },
    { text: "And Triton is active. Voyager photographed plumes of nitrogen gas and dark dust rising several kilometres into the thin atmosphere, from the south polar cap." },
    { text: "At minus two hundred and thirty five degrees, it is one of the coldest surfaces ever measured, and it has geysers, a thin nitrogen atmosphere, and probably a subsurface ocean. It is the most interesting moon nobody talks about." },
  ],
};

const n7: Chapter = {
  slug: "the-backwards-moon",
  number: 7,
  title: "The Backwards Moon",
  minutes: "3 min",
  cues: [
    { text: "An orbit tells a story, and Triton's orbit is telling us that it does not belong. A retrograde moon is a captured object, and the direction points directly at where it came from." },
    { text: "The Kuiper belt is the region beyond Neptune where icy bodies orbit in the cold, and its members are made of the same mixture of water ice and rock that Triton is made of." },
    { text: "One of them, Pluto, was visited in twenty fifteen. The pictures showed a world of nitrogen ice and water ice mountains, which is a fair description of Triton as well." },
    { text: "The difference in size is modest. Triton is a little smaller than Pluto, and the two are close enough in composition that Triton is now described as a Kuiper belt object that Neptune took." },
    { text: "The capture had a cost. A captured moon usually arrives on an eccentric orbit, which produces tidal flexing, which produces heat. Triton may have been warm enough, for a while, to have a liquid ocean." },
    { text: "That heat is the reason the surface is young. Triton has very few large craters, which means something has resurfaced it relatively recently, and the candidates are the same processes that keep Enceladus active." },
    { text: "The orbit is also shrinking. Triton is spiralling slowly inward, the way our Moon is slowly moving outward, but in the opposite direction, and the end state is not comfortable." },
    { text: "In a few billion years it will cross the point where the tides become destructive. The moon will be pulled apart, and the pieces will form a ring around Neptune and then rain into the planet." },
    { text: "So Triton is temporary. It arrived from the cold, it is being pulled in, and eventually it will be gone. For now, it is the only backwards large moon we know of." },
    { text: "A captured world, with geysers and a young surface and a strange dimpled plain, falling slowly toward its planet." },
  ],
};

const n8: Chapter = {
  slug: "the-small-ones",
  number: 8,
  title: "The Small Ones",
  minutes: "3 min",
  cues: [
    { text: "Triton is not alone. Neptune has sixteen known moons, and the other fifteen are small and dark and were mostly found by Voyager or by telescopes in the decades since." },
    { text: "Naiad and Thalassa orbit closest in, among the rings, and both are irregular lumps, tens of kilometres across, tumbling rather than spinning steadily." },
    { text: "Despina, Galatea, Larissa and Proteus make up the rest of the inner group. Proteus is the largest of them, about four hundred kilometres across, and it was discovered by Voyager in nineteen eighty nine." },
    { text: "Proteus is nearly round, which is unusual for a body its size. Most objects that small are too weak to pull themselves into a sphere, and it is a useful reminder of where that boundary lies." },
    { text: "Galatea is important for a different reason. It orbits near the ring arcs and its gravity is what keeps the bright clumps of the rings in place, the way a shepherd holds a flock." },
    { text: "The inner moons are in a crowded, chaotic environment. They interact with each other, with the rings, and with Triton's enormous tilted orbit, and their paths have shifted over time." },
    { text: "Further out there are irregular moons, on wide, tilted, mostly backwards orbits, captured the way Triton was, though much smaller. Neso is the furthest, and it takes about twenty six years to go round once." },
    { text: "The naming is inconsistent again. The inner moons are named for the daughters of Nereus from Greek myth, and the irregular ones for other sea figures, and the small ones found recently are still waiting." },
    { text: "New moons keep arriving. Improved survey techniques, applied to old telescope archives, have a habit of turning up faint objects that were always there and simply missed." },
    { text: "Fifteen small moons and one huge backwards one. A system that was rearranged by a capture, and has not settled since." },
  ],
};

const n9: Chapter = {
  slug: "the-flyby",
  number: 9,
  title: "The Flyby",
  minutes: "3 min",
  cues: [
    { text: "Voyager two was launched in nineteen seventy seven, and by the time it reached Neptune it had been travelling for twelve years and had visited three other planets." },
    { text: "Its path was set by the alignment of the outer planets, a configuration that happens roughly once every hundred and seventy six years. The mission was only possible because of that geometry." },
    { text: "It passed within about five thousand kilometres of Neptune's cloud tops on the twenty fifth of August, nineteen eighty nine, and then flew on to Triton a few hours later." },
    { text: "The data rate was slow. At that distance the signal took more than four hours to reach Earth, and the spacecraft could send only a trickle of data, so the images arrived over days and were released in a sequence." },
    { text: "The encounter found the Great Dark Spot, the scooter, the bright companion clouds, the ring arcs, six new moons, and the tilted magnetic field." },
    { text: "It also found a planet with fewer features in some places than expected, and more in others, which is the usual result of a close look at something far away." },
    { text: "The mission then continued, and it is still going. Voyager two crossed the heliopause in twenty eighteen and is now in interstellar space, the second human object to leave the Sun's bubble." },
    { text: "And it is still being tracked, with its power falling by a few watts every year, as the instruments are switched off one at a time to make what remains last longer." },
    { text: "So the only spacecraft ever to visit Neptune is now outside the solar system entirely, sending back measurements of the space between the stars, and it will never come back." },
    { text: "Those few hours in August nineteen eighty nine are, for now, the closest anyone has been to the last planet." },
  ],
};

const n10: Chapter = {
  slug: "the-next-neptune",
  number: 10,
  title: "The Next Neptune",
  minutes: "3 min",
  cues: [
    { text: "There is no funded mission to Neptune. There is no approved mission to Neptune. There is a set of studies, a strong scientific case, and a growing sense that the ice giants are the largest unexplored part of the solar system." },
    { text: "The most developed concept is a mission called Trident, which was proposed for the small planetary class, and would have flown past Triton at close range to look for plumes and measure the atmosphere." },
    { text: "It was not selected. The competition for those small missions is severe, and the launch window would not come round again for more than a decade." },
    { text: "The larger concept is a Neptune orbiter with a Triton focus, the same shape as the Uranus proposal but aimed at the moon. It would spend years in the system, mapping and sampling and watching the weather change." },
    { text: "The case is strong. Triton is a captured Kuiper belt world, which means studying it is like studying Pluto without the cost of flying to Pluto, and it appears to be active today." },
    { text: "The obstacles are the same as at Uranus. Distance, time, power. A spacecraft at Neptune gets so little sunlight that it has to run on nuclear power, and the trip takes more than a decade." },
    { text: "There is a window argument that gets mentioned in every discussion. Certain alignments allow a Jupiter gravity assist, and those recur on a pattern of years, so the choice is to go at the right moment or to accept a longer ride." },
    { text: "What would be answered is a precise list. Why the winds are so fast, what produces the internal heat, why the moons of two similar planets are so different, and whether Triton has an ocean beneath its ice." },
    { text: "Neptune itself will be much as it always has been. A blue world with supersonic winds, at the edge of the planets, with a captured moon falling slowly toward it." },
    { text: "The next mission is a question of will and money rather than of science or engineering. It has one visitor so far. The second is waiting to be funded." },
  ],
};

export const NEPTUNE_CHAPTERS: Chapter[] = [
  n1, n2, n3, n4, n5, n6, n7, n8, n9, n10,
];
