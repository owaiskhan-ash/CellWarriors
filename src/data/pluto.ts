// Chapter scripts for "Pluto". Tenth series, read by the same deep, slow
// voice as Mercury, Mars, Jupiter, Saturn, Uranus and Neptune. Same shape as
// the others: each paragraph is one cue, and the build script synthesises them
// in order and records times.

import type { Chapter } from "@/data/chapters";

const p1: Chapter = {
  slug: "the-ninth-planet",
  number: 1,
  title: "The Ninth Planet",
  minutes: "3 min",
  cues: [
    { text: "Pluto was found because something was wrong with Neptune. After Neptune was discovered in eighteen forty six, its own path did not quite match the prediction, and astronomers began looking for another body further out." },
    { text: "The search was led by Percival Lowell, who built an observatory in Arizona for the purpose and died before it succeeded. The work continued, and on the eighteenth of February, nineteen thirty, a young assistant named Clyde Tombaugh found it." },
    { text: "He was comparing photographic plates, looking for a faint point that moved between exposures. He found one. The object was named Pluto, at the suggestion of an eleven year old girl from Oxford." },
    { text: "The name was accepted quickly, and so was the status. Pluto became the ninth planet, a cold and distant world at the edge, and it stayed that way for seventy six years." },
    { text: "The problem was the mass. Pluto was assumed to be at least the size of the Earth, because only something heavy could disturb the orbit of Neptune. That assumption was wrong in both directions." },
    { text: "When Voyager two passed Neptune in nineteen eighty nine and measured its mass precisely, the reason for the mismatch disappeared. There was no gravity anomaly left to explain." },
    { text: "Pluto had been found by the right method, looking in the right place, for a reason that turned out not to exist. It was almost an accident. And it is still a wonderful one." },
    { text: "The other assumption was size. Pluto is small, about two thirds the width of our Moon, and the discovery of Charon in nineteen seventy eight let astronomers measure it properly at last." },
    { text: "So a world that had been imagined as a planet-sized object turned out to be a small icy body at the edge of the solar system, sharing its neighbourhood with thousands of others." },
    { text: "That is the Pluto problem in one sentence. It is not that Pluto changed. It is that everything else around it became visible, and Pluto stopped being unusual." },
  ],
};

const p2: Chapter = {
  slug: "the-demotion",
  number: 2,
  title: "The Demotion",
  minutes: "3 min",
  cues: [
    { text: "In two thousand and six, the International Astronomical Union held a general assembly and, after a difficult debate, adopted a definition of the word planet. Pluto did not meet it." },
    { text: "The definition had three parts. A planet orbits the Sun, it is large enough for its gravity to make it round, and it has cleared its neighbourhood of other similar objects." },
    { text: "Pluto meets the first two. It does not meet the third. Its orbit overlaps the Kuiper belt, a vast population of icy bodies, and it is one member of a group rather than the dominant body in its region." },
    { text: "So it was placed in a new category, dwarf planet, along with Ceres, Eris, Haumea and Makemake. The decision was announced on the twenty fourth of August, two thousand and six." },
    { text: "The reaction was extraordinary. People who had never thought about astronomy had strong views, and the public argument has not entirely died down in the years since." },
    { text: "Some of the criticism was fair. The definition is awkward, and it was applied to planets in other solar systems in a way that required a different test entirely. Some scientists have argued for a definition based on mass instead." },
    { text: "But the science behind the decision was sound. The Kuiper belt is real, and it is large, and Pluto is one of its bigger members rather than a lone world outside everything else." },
    { text: "There is also a striking coincidence in the timing. The demotion happened in August two thousand and six, seven months after a spacecraft was launched toward Pluto." },
    { text: "That spacecraft was already on its way when the definition changed, and it arrived nine and a half years later, to a world that was no longer called a planet. The mission name did not change. New Horizons." },
    { text: "What it found there made the argument about the word seem very small, because Pluto turned out to be one of the most interesting places anyone has ever looked at." },
  ],
};

const p3: Chapter = {
  slug: "the-heart",
  number: 3,
  title: "The Heart",
  minutes: "3 min",
  cues: [
    { text: "The first good images from New Horizons arrived in July twenty fifteen, and they showed something nobody had predicted. A vast, bright, heart-shaped region, near the equator, covering hundreds of kilometres and almost perfectly smooth." },
    { text: "The western lobe of the heart had no craters. Not few. None. A surface with no impact craters on it is a surface that has been renewed, and recently, and there is only one thing on Pluto that could do that." },
    { text: "It is a glacier. A giant basin, about a thousand kilometres across, filled with nitrogen ice, and the ice is slowly moving, overturning, sinking and rising in convection cells that are tens of kilometres wide." },
    { text: "The basin is called Sputnik Planitia. The ice in it is several kilometres deep, and it is being churned from below by a very slow form of heat, so that the surface we see is young, perhaps only tens of millions of years old." },
    { text: "Around the edge of the glacier are mountains, and they are not made of rock. They are made of water ice, which at Pluto's temperature is as hard as stone, and they stand several kilometres high." },
    { text: "Some of them have methane frost on the peaks. Blocks of water ice break off the edges and drift out onto the nitrogen glacier, the way icebergs drift on an ocean, moving a few centimetres a year." },
    { text: "The shape of the heart is not a coincidence. Sputnik Planitia sits almost exactly opposite Charon, and the weight of the ice in the basin keeps the whole world oriented that way, tide locked to its moon." },
    { text: "The glacier is also the engine of the atmosphere. Nitrogen ice sublimates into gas when the surface warms, and freezes back out when it cools, and that cycle produces the thin envelope of air that surrounds the world." },
    { text: "This is a place with mountains of ice, glaciers of frozen nitrogen, and a moving surface, at a temperature near minus two hundred and thirty degrees, four and a half billion kilometres from the Sun." },
    { text: "The heart is the image everyone remembers, and it is not decoration. It is the reason Pluto is still geologically alive." },
  ],
};

const p4: Chapter = {
  slug: "charon",
  number: 4,
  title: "Charon",
  minutes: "3 min",
  cues: [
    { text: "Pluto is not alone. It has a companion, Charon, which is half its size, and the two orbit each other around a point in space that lies outside Pluto." },
    { text: "That is unusual. Our Moon orbits the Earth, and the Earth hardly moves in response. Pluto and Charon both move, circling a shared centre of mass every six days and nine hours." },
    { text: "They are tide locked to each other. Pluto keeps the same face toward Charon, and Charon keeps the same face toward Pluto, so they hang in each other's sky, motionless, forever." },
    { text: "Charon was found in nineteen seventy eight, by James Christy, who noticed that the images of Pluto were slightly elongated on some dates and not others." },
    { text: "Its discovery is what allowed the mass of both worlds to be measured, which is what showed Pluto to be small. Before Charon, the estimates were guesses built on a false assumption." },
    { text: "The surface is different from Pluto's. Charon has a dark polar cap, reddish brown, which appears to be material that boiled off Pluto and was caught by the moon's gravity." },
    { text: "It also has a canyon system, a belt of fractures and troughs that runs across the hemisphere New Horizons saw, several hundred kilometres long and unusually deep." },
    { text: "There is a mountain in that canyon region, sitting in a depression, with a bright summit. Informal names were used during the flyby, and this one was called Kubrick Mons." },
    { text: "The pair are often described as a double dwarf planet rather than a planet and a moon. The centre of mass lies in the space between them, which is a technical detail and a good description." },
    { text: "Two worlds, roughly the same kind of thing, locked face to face, and drifting through the dark together for four and a half billion years." },
  ],
};

const p5: Chapter = {
  slug: "the-atmosphere",
  number: 5,
  title: "The Atmosphere",
  minutes: "3 min",
  cues: [
    { text: "Pluto has an atmosphere, which is not obvious. It is thin, less than a hundred thousandth of the pressure at the surface of the Earth, and it was detected from the ground in nineteen eighty eight." },
    { text: "The technique was an occultation. Pluto passed in front of a distant star, and observers watched how the starlight dimmed. The way it dimmed, gradually rather than sharply, revealed the presence of a gas envelope." },
    { text: "The main gas is nitrogen, with small amounts of methane and carbon monoxide. It comes from the ice on the surface, which sublimates when the world is warmer and freezes back when it cools." },
    { text: "That cycle makes the atmosphere variable. As Pluto moved away from the Sun after its perihelion in nineteen eighty nine, the expectation was that the atmosphere would gradually collapse." },
    { text: "The measurements did not show that. The pressure has been roughly stable, and in some readings it has risen. The explanation is likely the large heat capacity of the nitrogen ice, which takes decades to respond." },
    { text: "There is a haze above the surface, and it is one of the most beautiful things in the mission. Layers of it were visible on the limb of the planet as New Horizons flew past, backlit by the Sun." },
    { text: "The haze is made of particles formed when methane in the upper atmosphere is broken apart by ultraviolet light and the fragments combine into larger organic molecules." },
    { text: "Those particles are blue and grey, and they drift down, slowly, to coat the surface. The reddish colour of parts of Pluto is that material, settling out over millions of years." },
    { text: "Winds have been measured in the atmosphere, which is surprising for something so thin. The air moves, and it carries the haze with it, and the patterns are visible from orbit." },
    { text: "A gas envelope on a world smaller than our Moon, made of the same nitrogen that makes up most of the air here, freezing and thawing on a cycle of centuries." },
  ],
};

const p6: Chapter = {
  slug: "the-orbit",
  number: 6,
  title: "The Orbit",
  minutes: "3 min",
  cues: [
    { text: "Pluto's orbit is nothing like the orbits of the eight planets. It is a long ellipse, and it is tilted about seventeen degrees out of the plane the planets follow." },
    { text: "That is the Kuiper belt signature. The small icy bodies out there travel on orbits that are stretched and inclined, and Pluto is one of them rather than an exception among the planets." },
    { text: "The orbit also takes it inside the orbit of Neptune. For about twenty years of each cycle, Pluto is closer to the Sun than Neptune is, which is the sort of sentence that sounds wrong and is not." },
    { text: "That happened most recently between nineteen seventy nine and nineteen ninety nine. Pluto was nearer the Sun than Neptune, and even then the two worlds stayed about two and a half billion kilometres apart." },
    { text: "A collision is impossible. The orbits do not actually intersect, because Pluto's tilt carries it well above the plane of Neptune's path when it crosses, and the two are locked in a small gravitational dance." },
    { text: "The dance is a resonance. Pluto goes round the Sun twice in the same time that Neptune goes round three times, and that relationship keeps them apart." },
    { text: "The period is about two hundred and forty eight years. Pluto was discovered in nineteen thirty, and it has not yet completed a single circuit since." },
    { text: "It will get back to the place where it was discovered in the year twenty one seventy eight. Nobody alive today will see it happen, and that is the scale of the place." },
    { text: "The orbit is the answer to the argument about the word planet. Pluto is a Kuiper belt object, on a Kuiper belt orbit, with a Kuiper belt family around it." },
    { text: "And it is a world with mountains of ice and a moving glacier, which is what matters far more than what we call the path it takes." },
  ],
};

const p7: Chapter = {
  slug: "the-ocean",
  number: 7,
  title: "The Ocean",
  minutes: "3 min",
  cues: [
    { text: "There is a design problem on Pluto, and it is the reason people think there is an ocean inside it. The problem is the heart. A basin full of heavy material should not sit where Sputnik Planitia sits." },
    { text: "The basin is on the near side, facing Charon, and the weight of the ice in it should have moved the world over billions of years, so that the load settled toward the equator." },
    { text: "It has not moved. The explanation that fits is a dense ocean deep beneath the ice, which pulls the extra mass back and holds the whole arrangement in place against the tidal force of Charon." },
    { text: "The model has an ocean around a hundred to a hundred and eighty kilometres thick, sitting between the rocky core and the icy shell, and it has been liquid since Pluto formed." },
    { text: "That is possible because of how Pluto started. The idea is called a hot start: the material that made Pluto accreted quickly, and the energy of that accretion plus radioactive decay produced an ocean early." },
    { text: "The evidence is on the surface. If Pluto had started cold and warmed up, the ice would have expanded and left compression features. What the images show is extension, which fits the opposite story." },
    { text: "There may be an insulating layer of gas hydrate at the top of the ocean, holding heat in. There may be ammonia mixed into the water, which keeps it liquid below the usual freezing point." },
    { text: "The implications go beyond Pluto. Eris and Makemake are similar in size and composition, and if this model holds, they may have oceans as well." },
    { text: "So the most recent idea is that a frozen dwarf planet at the edge of the solar system, further from the Sun than the sunlight is meaningful, may have a deep liquid ocean that has been there the whole time." },
    { text: "An ocean world beyond Neptune. The phrase covers Pluto, Triton, and the moons of the giants, and it is a useful reminder that frozen is not the same as dead." },
  ],
};

const p8: Chapter = {
  slug: "new-horizons",
  number: 8,
  title: "New Horizons",
  minutes: "3 min",
  cues: [
    { text: "New Horizons launched on the nineteenth of January, two thousand and six, on a rocket fast enough to leave the Earth's neighbourhood directly, without spiralling out." },
    { text: "It would still take nine and a half years to reach Pluto. The spacecraft spent most of that journey in hibernation, with systems shut down and a small team on the ground checking in at intervals." },
    { text: "There was a scare in the last weeks before arrival. The spacecraft played a set of instructions while the camera was taking a sequence of images, and the collision put it into a safe mode." },
    { text: "The fault was found and fixed, and the mission resumed in time, but for two days there was no contact and the flyby was in doubt. That particular detail rarely makes the final story." },
    { text: "The encounter on the fourteenth of July, twenty fifteen, was the fastest flyby of a planet ever attempted. The spacecraft crossed the system at nearly fifteen kilometres a second." },
    { text: "That speed meant the entire close encounter lasted about a day, and the spacecraft could not slow down, circle, or come back. It was a single pass, forever." },
    { text: "The data could not be sent at once. The transmission took sixteen months, so the best images of Pluto were released slowly, week by week, long after the spacecraft had gone." },
    { text: "The mission also carried a small amount of Clyde Tombaugh's ashes, and one of the instruments contained a plate with some of the people who had worked on the project." },
    { text: "And it kept going. In twenty nineteen New Horizons flew past Arrokoth, a small object in the Kuiper belt shaped like a snowman, then the most distant world ever visited." },
    { text: "It is still going. It will reach a distance of about fifty times the Earth's orbit from the Sun, and then continue out, with the transmitter falling silent some time in the twenty thirties." },
  ],
};

const p9: Chapter = {
  slug: "the-soft-surface",
  number: 9,
  title: "The Soft Surface",
  minutes: "3 min",
  cues: [
    { text: "Pluto is not one of a kind. The Kuiper belt contains a large number of similar worlds, and the more we measure of them, the more varied they become." },
    { text: "Eris is slightly smaller than Pluto and considerably more massive, and it is the object whose discovery forced the definition of a planet to be reconsidered." },
    { text: "Haumea is larger still, spinning so fast that it is stretched into an ellipsoid, and it has two small moons and a ring discovered in twenty seventeen." },
    { text: "Makemake is smaller and bright and reddish, with one moon. Ceres, the other dwarf planet, is close by in the asteroid belt and was visited by the Dawn spacecraft." },
    { text: "So the dwarf planets are not leftovers so much as a class, and Pluto is the only one that has been seen at close range with modern instruments." },
    { text: "There are more objects out there that we have barely seen. The Kuiper belt has been mapped faintly, and the region beyond it, called the scattered disc, contains bodies on extremely elongated orbits." },
    { text: "In twenty sixteen a proposal was made that some of these distant orbits are clustered in a way that a large unseen planet could explain. The idea was called Planet Nine." },
    { text: "A decade later it is still unresolved. The survey data have improved, the evidence has been questioned, and several alternative explanations have been put forward." },
    { text: "This is what a frontier looks like. Not a map with blank spaces, but a map with an edge, and a set of objects that are being found and measured and argued about." },
    { text: "Pluto was the first of them to be seen up close, and it remains the best picture we have of what the far country is like." },
  ],
};

const p10: Chapter = {
  slug: "the-far-country",
  number: 10,
  title: "The Far Country",
  minutes: "3 min",
  cues: [
    { text: "So this is where the solar system ends, or rather where it stops being a set of worlds in a row and becomes a population." },
    { text: "Beyond Neptune, the Kuiper belt spreads out over billions of kilometres, thin and cold and full of small icy bodies, of which Pluto is the largest one we have looked at closely." },
    { text: "The news from Pluto is still arriving. In the summer of twenty twenty six, a team re-examined the images of Sputnik Planitia and found dark streaks and patches along the edges of the convection cells." },
    { text: "Their conclusion was that nitrogen ice is melting at the base of the glacier and rising through cracks to the surface. It is the first evidence of liquid currently, or very recently, flowing on Pluto." },
    { text: "That is a remarkable sentence for a world at minus two hundred and thirty degrees. Something is moving, and it is arriving from below." },
    { text: "There is no funded mission to return. A Pluto orbiter has been studied, and it would take decades to arrive, and it has not been chosen." },
    { text: "The next generation of survey telescopes will keep finding new objects out there. Some of them will be the size of Pluto, and some larger, and the names will be drawn from the same thin list of myth." },
    { text: "The definition will keep being argued. Whether Pluto is a planet matters a great deal to people, and almost nothing to the world itself." },
    { text: "It is a small, cold, bright-hearted place, with mountains of ice and a glacier that moves and a moon that it holds face to face in the dark." },
    { text: "Whatever it is called, it is out there, doing what it does, at the edge of a family of worlds, one orbit at a time. Two hundred and forty eight years each." },
  ],
};

export const PLUTO_CHAPTERS: Chapter[] = [
  p1, p2, p3, p4, p5, p6, p7, p8, p9, p10,
];
