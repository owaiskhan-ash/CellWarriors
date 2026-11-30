// Chapter scripts for "Mercury". Fourth series, read by a deep, slow voice.
// Same shape as the others: each paragraph is one cue, and the build script
// synthesises them in order and records start and end times.

import type { Chapter } from "@/data/chapters";

const m1: Chapter = {
  slug: "the-nearest-world",
  number: 1,
  title: "The Nearest World",
  minutes: "3 min",
  cues: [
    { text: "Mercury is the closest planet to the Sun, and the smallest of the eight. It is barely larger than the Moon, and if it circled any other star at any other distance we would probably call it a moon and move on." },
    { text: "It is also the hardest of the planets to see. It never leaves the Sun's neighbourhood in our sky, so it only appears for a little while after sunset or before dawn, low and close to the horizon, in the glow. Most people have never knowingly looked at it." },
    { text: "For a planet that is right next door, it has been remarkably shy. It has no moons, no rings, no atmosphere worth the name, and no weather. Everything we have learned about it has come from a handful of machines and a great deal of patient telescoping." },
    { text: "The reason it is interesting is not its size. It is what happened to it. Mercury is a planet that formed in the hottest, most violent part of the young solar system, and it has been shaped by that origin more completely than any other world we can see." },
    { text: "Its surface is a record of impacts that has not been erased, because there is no wind, no rain, and almost no geology to cover it over. The craters that were there four billion years ago are, very nearly, still there." },
    { text: "There is also something strange about its inside. Mercury is almost as dense as the Earth, which is surprising for something so small, and the best explanation is that it is mostly core. The planet may once have been larger, and lost its outer layers." },
    { text: "And then there is the day. Mercury turns three times for every two orbits it makes around the Sun, which means a single solar day on Mercury lasts two of its years. You could spend a lifetime there and see the Sun cross the sky once." },
    { text: "This series is about that planet. How it was found, how it was visited, what it is made of, and why a small, airless, cratered world at the edge of the fire is worth ten chapters of anyone's attention." },
    { text: "The answer, in advance, is that Mercury is a boundary case. It is what a rocky planet becomes when it forms too close to its star, with too little material and too much heat. If we want to understand how planets are made, we need to understand the ones that went wrong." },
    { text: "It is also beautiful, in the way that the Moon is beautiful. Grey, scarred, utterly quiet, and lit by a sun that hangs two and a half times wider in its sky than it does in ours. Nothing about it is soft. Everything about it is clear." },
  ],
};

const m2: Chapter = {
  slug: "the-fastest-planet",
  number: 2,
  title: "The Fastest Planet",
  minutes: "3 min",
  cues: [
    { text: "Mercury orbits the Sun once every eighty eight Earth days. That is the fastest of any planet, and it is the reason for its name. The Romans named it for the messenger god, the one with wings on his feet, because it moves across the sky more quickly than anything else." },
    { text: "Speed at that distance is not a coincidence. A planet close to its star has to move faster to stay in orbit, in the same way that a stone on a shorter string has to be swung harder. Mercury is moving at about forty seven kilometres every second." },
    { text: "That speed shapes everything about it. It means the planet is more strongly bound to the Sun, which is why it has no moons. Any moon it once had would have been in an unstable orbit, and would eventually have been pulled away or thrown into the planet." },
    { text: "The orbit is not a circle. It is a stretched ellipse, so Mercury is forty six million kilometres from the Sun at its closest and nearly seventy million at its furthest. That difference, small as it sounds, matters enormously for the surface temperature." },
    { text: "The orbit also drifts. The point where Mercury comes closest to the Sun slowly rotates around the Sun, a little more than a degree every century. Astronomers noticed this in the eighteen hundreds, and could not explain it with Newton's laws alone." },
    { text: "It was one of the great puzzles of nineteenth century astronomy. The drift was tiny, and it could not be accounted for by the pull of any known planet. Some people proposed a hidden planet, closer to the Sun than Mercury, that had never been seen." },
    { text: "That planet does not exist. The drift is a consequence of the way gravity works near a massive object, which Einstein described in nineteen fifteen. Mercury's orbit was the first place where the new theory matched observation better than the old one." },
    { text: "There is a small monument in that. The planet nearest the Sun, the one we understand least in other ways, was the one that confirmed the shape of space itself. The universe does not mind being tested on its smallest scales." },
    { text: "Mercury's speed also makes it hard to reach. Getting a spacecraft into orbit around it requires slowing down by an enormous amount, which means a long, looping journey with several flybys to shed the energy. No mission has ever gone there in a straight line." },
    { text: "The fastest planet is therefore also one of the most expensive to visit. That is part of why we know less about Mercury than about Mars, or the moons of Jupiter, or even the cold outer edge of the solar system." },
  ],
};

const m3: Chapter = {
  slug: "a-day-longer-than-a-year",
  number: 3,
  title: "A Day Longer Than a Year",
  minutes: "3 min",
  cues: [
    { text: "Mercury turns on its axis once every fifty eight and a half Earth days. That sounds slow already, but the orbit makes it stranger, because the planet takes eighty eight days to go around the Sun. It turns three times in every two orbits." },
    { text: "The result is that a solar day, the time from one sunrise to the next, is one hundred and seventy six Earth days. That is exactly two Mercurian years. A day on Mercury is twice as long as its own year." },
    { text: "This has a consequence that is difficult to picture. If you stood on the surface at sunrise, and waited, the Sun would take eighty eight days to climb from the horizon to its highest point. Then it would stop, go back slightly, and move forward again." },
    { text: "The backward motion is real. Because Mercury's orbital speed changes with its distance from the Sun, there are places on the surface where the Sun appears to reverse direction in the sky for a few days before continuing. Sunrise, sunset and a stutter in between." },
    { text: "The planet is also locked in what is called a spin orbit resonance. The combination of its slow spin and fast orbit means that the same side of the planet always faces the Sun when Mercury is at its closest point. The geometry repeats exactly." },
    { text: "This creates an odd pattern on the surface. There are two places, on opposite sides of the planet, where the Sun is overhead each time Mercury passes its closest point to the Sun. They take turns, and between those passes the Sun moves on. Over a year the pair still receives more sunlight than anywhere else." },
    { text: "They are called the hot poles, and there are two of them, half a planet apart. Nowhere else in the solar system has that arrangement, and it is a direct consequence of the orbit and the spin lining up as exactly as they do." },
    { text: "The slow spin also means the temperature has time to change enormously between day and night. With no atmosphere to carry the heat, the ground on the night side has nearly sixty Earth days to cool, and it goes very cold indeed." },
    { text: "The orbit itself is slightly tilted against the planet's spin, which means the Sun does not stay exactly overhead. Over the year, the point directly under the Sun moves north and south, and those hot poles shift a little in response." },
    { text: "All of this comes from a planet with no atmosphere and no water. The motion of a world is written in its sky, and Mercury's sky is the strangest of any in the solar system that we can live long enough to imagine." },
  ],
};

const m4: Chapter = {
  slug: "fire-and-ice",
  number: 4,
  title: "Fire and Ice",
  minutes: "3 min",
  cues: [
    { text: "The surface of Mercury reaches about four hundred and thirty degrees Celsius in the day. That is hot enough to melt lead, and it is hotter than the surface of Venus, even though Mercury is further from the Sun's heat than you would expect, because Venus has an atmosphere to keep its heat in and Mercury has none." },
    { text: "At night, the same ground drops to minus one hundred and eighty. That is one of the largest day to night swings of any planet, and it happens twice in every Mercurian day, taking months to complete in each direction." },
    { text: "With an atmosphere, that would be impossible. Air carries heat from the day side to the night side, and keeps the extremes in check. Mercury has no air, so the only thing that can carry heat is the rock itself, and rock is a poor conductor." },
    { text: "The ground is baked and frozen in the same rotation, over and over. The surface materials crack, flake, and slowly break down, which is part of why the planet looks the way it does: not dust, as on the Moon, but broken rock." },
    { text: "And yet, there is ice. In the floors of craters near the poles, places that the Sun has never reached, there are deposits of water ice, bright and cold, in a region where the surface is permanently in shadow." },
    { text: "This is one of the great surprises of planetary science. The planet closest to the Sun has water on it, and the water is stable because the craters have not seen sunlight in billions of years. The walls are too steep, and the Sun too low." },
    { text: "The ice was confirmed by radar from Earth, and later by a spacecraft in orbit. It is not a thick sheet. It is a layer, mixed with rock and dust, frozen in the dark, and it may have arrived on comets, or been released from the planet's interior long ago." },
    { text: "There may be organic material there as well, in the same cold traps, which makes those craters some of the most interesting places in the inner solar system. Cold, dark, and preserved, with a chemistry that has not been disturbed." },
    { text: "The same traps exist on the Moon, at its poles, and for the same reason. The geometry of a slow rotating airless body, tilted only slightly, leaves some of its craters in permanent shadow at the very top and bottom." },
    { text: "Fire and ice, on the same small world, separated by nothing more than the angle of a slope and the position of a pole. It is one of the clearest examples of how much a planet's conditions can vary across its own surface." },
  ],
};

const m5: Chapter = {
  slug: "a-surface-without-weather",
  number: 5,
  title: "A Surface Without Weather",
  minutes: "3 min",
  cues: [
    { text: "There is no wind on Mercury. There is no rain, no snow, no river, and no sea. The planet has what is called an exosphere, a very thin scattering of atoms that are technically there but do not behave like a gas, and do not push on anything." },
    { text: "Atoms in the exosphere come from the surface, knocked loose by the solar wind or by sunlight, and they do not last long. Gravity on Mercury is weak, and the Sun is close, so the particles are either blown away or fall back down." },
    { text: "The exosphere is therefore a constant exchange rather than a stable thing. Sodium, oxygen, hydrogen, helium and potassium have all been detected, and the amounts change with the solar cycle and with the planet's position in its orbit." },
    { text: "One consequence is that the surface is not shielded. The Earth's atmosphere stops most of the particles and radiation coming from the Sun. Mercury has nothing to stop them, and the ground is exposed to everything the Sun emits." },
    { text: "The planet also has almost no magnetic field to speak of. The Earth's field deflects the solar wind around the planet. Mercury has a weak field, about one percent as strong, and it is enough to make a small bubble, but not enough to protect the surface." },
    { text: "That field is a puzzle. A planet that small should have cooled long ago, and a cooled core should be solid, and a solid core cannot generate a magnetic field. Mercury's core has not fully frozen, and the field it makes is small but real." },
    { text: "The solar wind does more than erode. It can also deposit material. Some of the sodium in the exosphere is thought to come from the surface, but some may arrive from the solar wind itself, and the balance is still being worked out." },
    { text: "At the surface, the sky is black, even in the day. With no atmosphere to scatter light, there is no blue, no haze, and no glow. The Sun is a hard white disc in a black sky, and the ground is lit like the Moon, but a great deal more intensely." },
    { text: "Sunrise on Mercury is therefore not a gradual thing. The edge of the Sun appears over the horizon, and the light goes from nothing to full brightness in a few minutes, without any of the softness the Earth's atmosphere provides." },
    { text: "A place with no weather still changes. The surface reacts to the Sun, the particles, and the impacts, slowly and invisibly. It is just that the changes take millions of years, and nothing in the sky announces them." },
  ],
};

const m6: Chapter = {
  slug: "the-scarred-world",
  number: 6,
  title: "The Scarred World",
  minutes: "3 min",
  cues: [
    { text: "Mercury looks like the Moon, and at first glance it is hard to tell them apart. Grey ground, craters everywhere, a horizon that curves away too quickly for a planet. But the closer you look, the more the differences show." },
    { text: "The craters are the most obvious feature, and they are everywhere, at every scale. Small ones sit inside the rims of large ones, and the largest are hundreds of kilometres across, with rings of mountains around their edges." },
    { text: "One of them, Caloris, is enormous. It is about fifteen hundred kilometres wide, which is roughly the distance from Mumbai to Delhi, and it was made by an impact that would have shaken the entire planet." },
    { text: "On the opposite side of Mercury from Caloris, there is terrain that looks like it has been broken and jumbled, hills and ridges thrown together in a way that no normal process would produce. The shockwave from the impact went through the planet and came out the other side." },
    { text: "That is one of the most spectacular pieces of evidence in planetary science. A single event, a few billion years ago, wrote on both sides of a world at once, and we can still read it." },
    { text: "Mercury also has something the Moon does not. It has enormous cliffs, called scarps, that run for hundreds of kilometres and rise a kilometre or more. They are not impact features. They are the surface folding as the planet shrank." },
    { text: "As the core cooled, the whole planet contracted, slightly, by a few kilometres across its diameter. The crust had to fit into a smaller sphere, and it buckled. The scarps are the wrinkles, and they cut across craters, which tells us they came later." },
    { text: "That shrinkage is still one of the best constraints we have on Mercury's interior. The amount of shortening we can measure at the surface sets a limit on how much the planet can have cooled, and therefore on how much of its core is still liquid." },
    { text: "There are also volcanoes, though far fewer than on Mars or Venus. Some of the plains on Mercury appear to be lava flows that filled older basins, and their age suggests the planet was volcanically active for a period after it formed." },
    { text: "The scarred world is a record of its own history, written in stone. Unlike the Earth, where weather and movement erase the past, and unlike Venus, where the surface is hidden and resurfaced, Mercury keeps almost everything." },
  ],
};

const m7: Chapter = {
  slug: "the-missions",
  number: 7,
  title: "The Missions",
  minutes: "3 min",
  cues: [
    { text: "Getting to Mercury is difficult, and the history of the attempts shows it. The first mission to try was Mariner ten, in the nineteen seventies, and it could only fly past. It took years of careful work to arrange three passes at the right angles." },
    { text: "Those three passes gave us our first close look at the planet. They mapped about half the surface, at a resolution you could charitably call rough, and discovered the magnetic field, which nobody had expected on a world that small." },
    { text: "Then there was a gap of thirty years. No mission returned to Mercury until MESSENGER, which launched in two thousand and four and took six and a half years to arrive, with a series of flybys past the Earth, Venus and Mercury itself." },
    { text: "The reason for all that looping is that a spacecraft arriving at Mercury has too much energy to be captured. It has to slow down, and the most economical way to do that is to use the gravity of other planets to change its path and speed." },
    { text: "MESSENGER went into orbit in twenty eleven, and became the first spacecraft ever to do so. Over the next four years it mapped the whole surface, measured the composition, tracked the magnetic field and found the water ice at the poles." },
    { text: "It also had to deal with the heat. The side facing the Sun had to be protected by a ceramic shield, and the spacecraft had to be designed so that the instruments could work while the body of the probe stayed cool, by tilting it constantly." },
    { text: "The mission ended in twenty fifteen, when the fuel ran out and the spacecraft was deliberately crashed into the surface. It left us a complete map and a set of measurements that are still being analysed." },
    { text: "The current mission is BepiColombo, a joint European and Japanese spacecraft that launched in twenty eighteen and arrived in November twenty twenty six, after nine planetary flybys and a long low thrust cruise that ran into trouble with its power system along the way." },
    { text: "It carries two orbiters, and they are only now separating. One is aimed at the surface and the interior, the other at the magnetic field and the exosphere, and together they should answer questions that MESSENGER could only raise. Their science campaign begins in twenty twenty seven." },
    { text: "A mission to Mercury is one of the hardest things a space agency can do. The planet is small, close to the Sun, hard to reach, and hostile to the electronics that have to survive the journey. That we have now put two spacecraft into orbit around it is remarkable." },
  ],
};

const m8: Chapter = {
  slug: "the-iron-heart",
  number: 8,
  title: "The Iron Heart",
  minutes: "3 min",
  cues: [
    { text: "Mercury is small, but it is heavy. Its density is almost as high as the Earth's, and the Earth is the densest planet in the solar system. For a world that formed so close to the Sun, and lost so much material to heat and impacts, that is a puzzle." },
    { text: "The explanation is that Mercury is mostly core. If you could cut it open, you would find a huge sphere of iron and nickel, taking up most of the planet's radius, with only a thin layer of rock wrapped around it." },
    { text: "The Earth's core is about half the planet's radius. Mercury's is about eighty five percent. In proportion, it is the most metallic planet we know of, and the proportion is large enough to argue about how it came to be." },
    { text: "One idea is that Mercury formed with more material than it has now, and the outer layers were stripped away by impacts. The young Sun's neighbourhood was violent, and a body that lost its rocky shell would be left with the dense centre behind." },
    { text: "Another is that the material at that distance from the Sun was already rich in metal. The solar nebula was hotter closer in, and the heavier elements condensed first, so the building blocks of Mercury may simply have been denser than the ones that built the Earth." },
    { text: "There is also the possibility that the planet evaporated. If Mercury was once much larger, the heat of the early Sun could have boiled away some of its rocky outer layers, leaving the iron behind, in a process that would have taken millions of years." },
    { text: "The evidence is not settled, and it is one of the central questions the new orbiters were sent to answer. The measurements that will decide it are subtle: the exact ratios of elements in the surface rock, and the details of the planet's shape and gravity." },
    { text: "Mercury also has a surprising internal structure. Its core appears to be partly liquid, which is odd for a body that should have frozen long ago. Something is keeping it warm, and the leading candidate is a slow radioactive decay in the rock around it." },
    { text: "The liquid core is what makes the magnetic field, in the same way as on Earth, but on a much smaller scale. It is an active process, happening now, on a planet that many assumed was dead." },
    { text: "The iron heart is the reason Mercury matters. It is the closest thing we have to a planet that has been stripped to its core, and that makes it the best place to study what the inside of a planet is actually like." },
  ],
};

const m9: Chapter = {
  slug: "the-record-keeper",
  number: 9,
  title: "The Record Keeper",
  minutes: "3 min",
  cues: [
    { text: "There is a way of thinking about Mercury that is not about what it is, but about what it has kept. The Earth's surface is young, because the planet is active and its rocks are recycled. The Moon keeps a record, but it is a small sample of one place." },
    { text: "Mercury has been sitting in the same place, mostly unchanged, for four billion years. Its surface is a record of the impacts that happened in the early solar system, and of the particles that have arrived since, and of the slow shrinking of the planet itself." },
    { text: "That record is written in a way we can read. The density of craters is a clock: older surfaces have more of them, newer ones fewer. The composition of the surface tells us what the early solar system was made of, at that distance from the Sun." },
    { text: "There is also a record of the Sun itself. Over its lifetime, the Sun has been slowly brightening, and its output of particles has changed. Mercury has been exposed to that for its whole existence, and the surface chemistry may preserve some of it." },
    { text: "The planet is therefore a kind of archive. Not a perfect one, and not an easy one to read, but a place where the history of the inner solar system has been left behind in a form that has not been erased." },
    { text: "That is why the missions matter. Every measurement from orbit and from the surface adds something to the archive. The instruments are not just looking at a planet. They are reading a record that exists nowhere else." },
    { text: "There is something fitting about this. The smallest planet, the one closest to the fire, the one hardest to reach and least visited, is the one that remembers the most. Its lack of activity is exactly what makes it valuable." },
    { text: "It is also a reminder that the solar system we see now is a snapshot. The planets have changed, and continue to change, but at wildly different rates. Mercury is the slow one, the one that froze in place while the others kept moving." },
    { text: "The record is not only in the rocks. It is in the way the planet is oriented today, in the spin and orbit that were set by the same events. The whole body is a document of its own formation, and we are only just learning the language." },
    { text: "Four billion years of history, in a place with no air, no water, and no weather to disturb it. The quietest world in the solar system turns out to be the one with the most to say, if you can stay long enough to listen." },
  ],
};

const m10: Chapter = {
  slug: "the-next-mercury",
  number: 10,
  title: "The Next Mercury",
  minutes: "3 min",
  cues: [
    { text: "Mercury is a boundary case, and boundary cases are useful. It sits at the innermost edge of the region where rocky planets can form and survive, and everything about it is shaped by that position." },
    { text: "That makes it a test of our models. When we find a small planet close to another star, which we now do regularly, the question is what it looks like. Mercury says that such a planet may be mostly iron, stripped of its outer layers, and airless." },
    { text: "Astronomers now find planets in that same hot, close region elsewhere, some of them larger than the Earth and far hotter than anything here. Mercury is the closest thing we have to a comparison point, and the only one close enough to visit." },
    { text: "It is also a test of how planets lose their atmospheres. Mercury has essentially none, and the reasons are the same ones that will strip the air from any small planet close to its star: weak gravity, strong solar wind, and no magnetic shield large enough to help." },
    { text: "The lesson is not that everyone ends up like Mercury. The lesson is that the outcome depends on a set of variables that are easy to measure from afar: the size of the planet, the mass of its star, the distance, and the history of impacts in the system." },
    { text: "There is a more local point as well. Everything we send into the inner solar system has to cope with the same conditions that made Mercury what it is. The heat, the radiation, the speed of the orbit, and the difficulty of reaching it are all lessons for spacecraft design." },
    { text: "Missions to Mercury are, in that sense, a training ground. The technology that lets an instrument work in that environment is the same technology that will be needed for anything sent close to the Sun, including the missions that study it directly." },
    { text: "There is also a philosophical point, and it is worth making plainly. Mercury is a planet, and it is part of the family, and it is not a failure. It is a world that did exactly what the laws of physics required of it, given where it formed." },
    { text: "The Earth is the lucky one, with its atmosphere and its water and its plate tectonics and its moon. Mercury is the one that shows us what we were spared, and what the same process can produce when the conditions are different." },
    { text: "The nearest world to the Sun is not a place we would ever call home. It is a place we should know, because it is the first and smallest of the planets, and because the story of the solar system starts there, in the heat, with a small grey world learning to keep still." },
  ],
};

export const MERCURY_CHAPTERS: Chapter[] = [
  m1, m2, m3, m4, m5, m6, m7, m8, m9, m10,
];
