// Chapter scripts for "The Sun". Each paragraph is one subtitle cue; the
// build script synthesises them in order and records start/end timings, so
// the player can highlight the exact line being read.

export interface Cue {
  text: string;
}

export interface Chapter {
  slug: string;
  number: number;
  title: string;
  /**
   * Fallback label for a chapter with no audio yet. Once a track exists the
   * player asks the timings for the real running time (spokenLength), so this
   * never needs to guess at a length that has been recorded.
   */
  minutes: string;
  cues: Cue[];
}

const ch1: Chapter = {
  slug: "birth",
  number: 1,
  title: "A Cloud Begins to Fall",
  minutes: "5 min",
  cues: [
    { text: "Everything you can see began as a cloud. Not a cloud of water, the way we think of them here, but a cloud of gas so thin that it would look emptier than any vacuum ever made on Earth." },
    { text: "Four and a half billion years ago, this cloud drifted between the stars. Hydrogen, mostly. Some helium. A trace of dust, fine as smoke, carrying the ashes of older suns that had already lived and died." },
    { text: "For a long time, nothing happened. And then something did. Perhaps a nearby star went supernova, sending a shockwave through the dark. Perhaps two clouds simply drifted too close." },
    { text: "Either way, the cloud began to fall in on itself. Gravity is patient. It has all of the time there is. It asked nothing of the cloud but that it be slightly denser somewhere, and from that tiny imbalance, everything followed." },
    { text: "As the cloud collapsed, it began to spin. A slow, almost imperceptible turn became faster, the way a skater pulls their arms in to whirl. The dust and gas flattened into a disc, and in its centre, a dense and growing knot of matter." },
    { text: "That knot pulled harder as it grew heavier. It drew material from the disc around it until its heart grew so crowded that atoms could no longer politely keep their distance." },
    { text: "Temperature climbed. A thousand degrees. A million. Deep inside the knot, hydrogen was being crushed into a place where no chemist would ever recognise it." },
    { text: "And then, something that had never happened in this corner of the galaxy happened. The core ignited." },
    { text: "Not a fire, not the way wood burns. Something far older and far more patient: nuclear fusion. Four hydrogen nuclei, fused into one helium nucleus, and in the process, a tiny remainder of mass converted into light." },
    { text: "That conversion is the whole trick. Matter, giving up a sliver of itself, becomes energy. The Sun has been spending that sliver every second since, and it has barely touched its reserves." },
    { text: "When the ignition came, the newborn star blew away the last of the dust around it. The disc cleared. The planets that had begun to gather were suddenly lit by a light that had never existed before." },
    { text: "Our Sun began to shine. And the Earth, already forming in that same disc, began, for the very first time, to be warm." },
    { text: "The Sun is our home star. Not the largest, not the brightest, not the most dramatic. Our galaxy holds hundreds of billions of stars, and most of them are stranger than ours." },
    { text: "But this one is close. Its light reaches us in a little over eight minutes, and everything alive on Earth grew up under it. It is the only star whose surface we will ever truly see." },
    { text: "So when we ask how the Sun works, we are really asking how we got here. In this series, we will follow that question all the way in, from the surface you can look at, to the core nobody will ever touch." },
  ],
};

const ch2: Chapter = {
  slug: "eight-minutes",
  number: 2,
  title: "Eight Minutes of Light",
  minutes: "5 min",
  cues: [
    { text: "When you look at the Sun, you are never seeing it now. You are seeing it as it was eight minutes and twenty seconds ago, the time it takes its light to cross the emptiness between us." },
    { text: "That delay sounds enormous, and also strangely small. In those eight minutes, a photon has crossed a hundred and fifty million kilometres, and nothing you can do here will ever change what falls on your window." },
    { text: "If the Sun were to vanish, the sky would not know immediately. The light already on its way would keep arriving for eight more minutes, and the Earth would keep its warmth for eight more minutes, and then everything would change at once." },
    { text: "But light is only the beginning of the story. The Sun does not merely shine. It pushes." },
    { text: "A wind of charged particles streams continuously from its surface, outward into space. This solar wind inflates a vast bubble around the Solar System, and the Earth sits inside it, shielded by its own magnetic field." },
    { text: "The Sun also breathes. Its surface lifts and settles in slow pulses, and it cycles through quieter and more violent years, roughly every eleven of them, its magnetic field slowly twisting and flipping entirely." },
    { text: "Every one of those changes reaches us. Sometimes gently, as colour in the northern sky. Sometimes not gently at all, as disruptions in satellites and radio and power grids." },
    { text: "And yet, after four and a half billion years, the Sun is remarkably steady. The total brightness barely shifts by a tenth of a percent over a human lifetime. That steadiness is why life exists at all." },
    { text: "Picture how delicate that is. Our planet is balanced in a zone where water stays liquid, neither frozen away nor boiled off, and that balance exists because the Sun has stayed almost exactly this bright for thousands of human lifetimes." },
    { text: "A little closer to the Sun and the oceans would boil away. A little farther, and they would lock into ice. We live inside an extraordinary coincidence, held open by a star that does not change." },
  ],
};

const ch3: Chapter = {
  slug: "surface",
  number: 3,
  title: "The Burning Surface",
  minutes: "5 min",
  cues: [
    { text: "Nothing about the Sun is solid. There is no ground, no edge, no place you could stand. The Sun is a sphere of gas so hot and so dense that it holds itself into shape by gravity and pressure alone." },
    { text: "What we call its surface, the photosphere, is not a surface at all. It is simply the layer where the gas becomes thin enough to let light escape." },
    { text: "Look at it closely, and it is not smooth. The photosphere is boiling, a pattern of glowing cells called granules, thousands of kilometres across, each one a rising column of hot plasma that cools, spreads and sinks in minutes." },
    { text: "Watch it for a moment in your mind and it looks like a field of slowly turning grains of rice, bright in the centre and darker at the edges, where the cooler material dives back down." },
    { text: "The temperature of that visible surface is about five and a half thousand degrees Celsius. On either side of it, deeper in it is far hotter, and higher out it becomes far hotter again. The Sun does not share our intuitions about heat." },
    { text: "Sunspots appear in it, dark patches larger than the Earth, where the Sun's magnetic field is so strong that it chokes the flow of heat from below. Cooled by a couple of thousand degrees, they read as wounds in the bright disc." },
    { text: "They are not permanent. They drift, they grow, they split and they fade, some lasting hours, some lasting months. Their count rises and falls on that eleven year cycle, the Sun's slow magnetic heartbeat." },
    { text: "At the Sun's rim, a soft glow slips past the edge, the chromosphere, a thin, slightly reddish layer of hydrogen, visible during a total eclipse as a band of rose around the black moon." },
    { text: "And from that rim, when the Moon covers the disc just so, you can see it: streamers and loops and delicate brushstrokes of light, the corona, the Sun's outer atmosphere, spilling into space." },
    { text: "The corona is a contradiction. It is far hotter than the surface beneath it, two million degrees or more, yet so thin that it glows but barely. Why the outer layers are hotter than what lies below is one of the Sun's deepest unsolved puzzles." },
  ],
};

const ch4: Chapter = {
  slug: "core",
  number: 4,
  title: "The Furnace Within",
  minutes: "5 min",
  cues: [
    { text: "Everything we have looked at so far is the Sun's skin. Now we go inward, to a place no light has ever escaped from directly." },
    { text: "At the centre, the temperature is fifteen million degrees Celsius. The pressure is hundreds of billions of times what you feel at sea level. The density is heavier than gold." },
    { text: "This is the core, and it is the only place in the Sun where the real business happens. Everything else, every bright cell and curling loop, runs on energy it did not make." },
    { text: "Inside the core, hydrogen nuclei are moving so fast, and squeezed so tightly, that they can overcome their mutual repulsion and fuse. Four protons become one helium nucleus." },
    { text: "The new helium nucleus weighs slightly less than the four protons that made it. The missing mass does not disappear. It becomes energy, in the most complete and literal sense: matter converted into light." },
    { text: "Each second, something like six hundred million tonnes of hydrogen are fused in that core, and a few million tonnes of mass become pure sunlight." },
    { text: "It sounds like a colossal number, and it is. But the Sun is nine hundred quadrillion tonnes of gas. Even burning that fast, it is losing an amount of mass so small against its own that it can keep this up for billions of years." },
    { text: "That balance is the Sun's whole existence. Gravity pulls every layer inward. Fusion pushes outward. For four and a half billion years, the two have held each other still to within a fraction of a percent." },
    { text: "A star, in other words, is not a body that burns. It is a body that has stopped falling, because it is burning. A truce between collapse and explosion, negotiated every moment." },
    { text: "Nothing in the Sun touches anything else in any ordinary way. The core is not a fuel tank; it is a reaction, held steady by its own heat." },
  ],
};

const ch5: Chapter = {
  slug: "long-journey",
  number: 5,
  title: "The Long Journey Out",
  minutes: "5 min",
  cues: [
    { text: "A photon of light created in the Sun's core is, in a sense, a piece of matter looking for a way out. Its journey begins with a problem: the Sun is so dense that light cannot travel in a straight line through it." },
    { text: "The particles in the layers above the core are packed so tightly that a photon can move only a fraction of a millimetre before it collides with something and is scattered in a new direction." },
    { text: "Every second of its escape is a frantic pinball. It is absorbed, re-emitted, deflected, absorbed again, wandering up toward the surface like a traveller who has lost every map." },
    { text: "This journey is not quick. The light from the core does not reach the surface in eight minutes. Estimates for how long it takes hover around a hundred thousand years, though the number is uncertain. Some say a million." },
    { text: "Think about the scale of that. The light warming your face this morning may have begun its life deep in the Sun's core before modern humans existed." },
    { text: "Somewhere below the surface begins the convection zone. Here the Sun works much the same way a pot of water does: plasma in the lower part is heated, rises, cools, and falls. Light is carried outward by the motion of the material itself." },
    { text: "The granules you saw earlier are the tops of those rising columns, the visible surface of the Sun's slow, enormous boiling." },
    { text: "Then, in the last few hundred kilometres, something changes. The gas becomes transparent. The light stops being bounced, absorbed and re-emitted. It simply leaves." },
    { text: "In that moment, on the surface, the photon that spent a hundred thousand years struggling upward is released into space. Eight minutes later, it can reach your eye." },
    { text: "So the light you are seeing is not young at all, not by the standards of light. It is older than our species, older than our continents, older than perhaps the entire story of us, and its destination happened to be you." },
  ],
};

const ch6: Chapter = {
  slug: "weather",
  number: 6,
  title: "Weather of the Sun",
  minutes: "5 min",
  cues: [
    { text: "The Sun has weather. Not clouds of water, but a weather of magnetic fields: storms that flare, that rise in loops, that tear, that toss charged material into space." },
    { text: "It all comes from the Sun's rotation. The Sun is not a solid body. Its equator rotates faster than its poles, and that shearing between them winds up the magnetic field, twisting it into knots." },
    { text: "Where those twisted fields break through the surface, they form sunspots and the loops and arches we see in every picture of solar activity." },
    { text: "When the twisting becomes too much, the field snaps. A solar flare can release in minutes the energy of billions of nuclear weapons, light and radiation travelling outward at the speed of light." },
    { text: "And sometimes, alongside the light, entire threads of the Sun's surface lift and leave: a coronal mass ejection, a cloud of plasma and magnetic field, thrown into space." },
    { text: "When it reaches Earth a day or two later, our magnetic field takes the blow. Charged particles are funnelled along the field lines toward the poles, and where they meet the atmosphere, they make the sky glow." },
    { text: "The aurora. Green light, mostly, from oxygen. Flecks of red and violet from nitrogen, scattered across the dark, as though the sky itself were being slowly rewritten." },
    { text: "Most storms do no harm. But the biggest ones are not gentle. In 1859, a solar storm set telegraph wires sparking and lit the sky across the world; in 1989, one brought down power grids across Canada." },
    { text: "A storm of that size today would touch satellites, navigation, pipelines, electrical systems, the quiet infrastructure of our daily lives." },
    { text: "Which is why we watch. A fleet of spacecraft stares at the Sun continuously, measuring its light and its wind, and gives us a warning of, at best, a couple of days before the biggest storms arrive." },
  ],
};

const ch7: Chapter = {
  slug: "dying",
  number: 7,
  title: "The Long Slow Dying",
  minutes: "5 min",
  cues: [
    { text: "The Sun is about four and a half billion years old. It is roughly halfway through its life. But that life has been a very long one, and it will end, as it began, with a slow collapse." },
    { text: "The first sign will be almost imperceptible. Over the next billion years or so, the Sun will gradually grow brighter, as the helium left in its core slowly makes everything inside it hotter." },
    { text: "A few percent brighter sounds harmless. It is not. A brighter Sun means a hotter Earth, and eventually an Earth where liquid water no longer survives, perhaps in about a billion years from now." },
    { text: "Then, as the hydrogen in the core runs out, the Sun will change. The core will contract, the outer layers will swell, and the Sun will become a red giant." },
    { text: "In that phase, the Sun will be vast. Mercury will be swallowed. Venus will be swallowed. The swollen Sun may reach the orbit of Earth, and its atmosphere will boil." },
    { text: "When people ask whether the Earth will be destroyed, the honest answer is: yes, eventually. Whether it is engulfed or simply scorched is a detail. The outcome is the same." },
    { text: "After a few hundred million years as a red giant, the Sun will end the only way a star of its mass can. It will shed its outer layers into space." },
    { text: "Those layers will slowly disperse, forming a glowing cloud of gas around the dead core: a planetary nebula, an object of quiet, undeniable beauty." },
    { text: "What will remain at the centre is a white dwarf, the exposed core of the Sun, no bigger than the Earth, unimaginably dense, cooling slowly into the dark." },
    { text: "The Sun will shine on, faintly, for hundreds of billions of years more, but it will not be a star in the way it is now." },
  ],
};

const ch8: Chapter = {
  slug: "cycle",
  number: 8,
  title: "The Cycle of Worlds",
  minutes: "5 min",
  cues: [
    { text: "Here is the strangest thing about the Sun. The light it gives off is not made of the elements of the Earth. It is made in a place that has never known anything like the Earth." },
    { text: "And yet, they are the same matter. The carbon in your body, the oxygen in your blood, the iron in your bones, none of these were made in the Sun." },
    { text: "Hydrogen and helium were made in the first minutes of the universe. Everything apart from those two elements had to be cooked, in stars, and in the explosions of stars." },
    { text: "The Sun itself is a simple star. It has fused and will fuse hydrogen into helium, and it will produce only helium, carbon, and some nitrogen and oxygen along the way. That is all." },
    { text: "Heavier elements, the iron and calcium and iodine in us, came from other stars, far older and more massive, that ended themselves in supernovae and seeded that material into the gas clouds that would become this Sun." },
    { text: "So the Sun is not the parent of our matter. It is the caretaker. It gathered the ashes of dead stars, and for four and a half billion years it has been quietly warming them into life." },
    { text: "And it will keep doing so. Billions of years from now, when it sheds its layers, those layers will drift into the space it once warmed and quietly join the vast cycle of gas between the stars." },
    { text: "Perhaps they will be gathered again, somewhere else, by another young star, and in a very distant future be part of a planet where something alive looks up at its own sun, wondering who warmed the atoms that made them." },
    { text: "We are, quite literally, made of stars that came before ours. The Sun is the one that has been close enough to matter to us." },
    { text: "So when you stand outside on a warm morning, and everything around you is quietly doing the work of living, remember it is not a simple thing, or a small thing, that made this day possible." },
  ],
};

const ch9: Chapter = {
  slug: "earth",
  number: 9,
  title: "The Earth Beneath It",
  minutes: "5 min",
  cues: [
    { text: "An ordinary morning on Earth is a gift of an impossible star. Plants open, water lifts, wind stirs, and none of it would happen without an orbit that puts us exactly here." },
    { text: "The Sun's energy falls on Earth in a river of light, and that river powers everything. Every plant and every algae cell is a device for turning sunlight into life, and everything else on the planet eats what they make." },
    { text: "Your meals, your coffee, the wood of your chair, the oxygen in your lungs, all of it traces back to a leaf, and every leaf traces back to the Sun." },
    { text: "The Sun also gave the Earth its time. Our days are the turn of the planet under sunlight and our years are the orbit around it. Every calendar and every season is a reading of a relationship with a star." },
    { text: "The Sun even set the rhythm of the tides, though gently compared with the Moon's pull. Its light told life when to hunt and when to rest, long before anything had eyes." },
    { text: "When you watch a sunset, you are watching a star cross the sky. Not a picture of one, not a model of one, but the Sun itself, close enough to turn the horizon red." },
    { text: "That distance is a hundred and fifty million kilometres, which sounds enormous and is, by the standards of stars, almost nothing. If the Sun were a beach ball, the Earth would be tiny and just out of reach." },
    { text: "Which makes the silence between them feel different. The Sun is massive enough to hold every planet in orbit and far enough to leave us mostly untouched, and for a few billion years that has been exactly the arrangement that works." },
    { text: "It is the most ordinary thing in the universe, and it is also the reason there is anyone here to notice how ordinary it is." },
    { text: "The Sun does not know we exist. It has no need to. But our existence is, in effect, part of what it produced, and that is the only meaning the relationship needs." },
  ],
};

const ch10: Chapter = {
  slug: "ending",
  number: 10,
  title: "Everything the Sun Has Been",
  minutes: "5 min",
  cues: [
    { text: "And so we return to where we began. A cloud of gas, falling slowly toward itself, until it lit, and then kept going." },
    { text: "The Sun has shone for four and a half billion years. It made the elements that make up the world, warmed the surface of the Earth, set the rhythms of our seasons, and lit the sky of every human life that has ever been lived." },
    { text: "People have looked at it for a long time. They built temples to the sunrise and buried their dead facing the light. They called it a chariot and a lion, a great eye, a god." },
    { text: "Now we know it for what it is: a star, like a hundred billion others, held in place by a balance that has to continue if we are to continue." },
    { text: "It is not a gentle thing. It will outlive us and long outlast the world we live on. It does not watch, it does not listen, and it cannot be reasoned with." },
    { text: "But it is beautiful, in the way that any accurate thing tends to be. A sphere of shining gas, five and a half thousand degrees, in a quiet orbit of the ordinary part of a quiet galaxy." },
    { text: "And once we learned to look at it carefully, we could tell what it is made of. We will never touch its surface, but its light tells us everything." },
    { text: "If you go outside on a clear night and look away from the Sun, at the stars that crowd the dark, remember that each one of those is a sun of its own, doing the same quiet work, with worlds we have not yet seen." },
    { text: "We are not the centre of the universe. Our Sun is not the centre of the universe. But for us, for our world, it is the beginning and the end of nearly everything that matters." },
    { text: "Thank you for listening. If tonight's sky is clear, the Sun has been busy all day earning one more quiet, ordinary, beautiful evening." },
  ],
};

export const CHAPTERS: Chapter[] = [
  ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8, ch9, ch10,
];

export const SERIES = {
  id: "sun",
  title: "The Sun",
  subtitle: "Series One · How our star came to be",
  cover: "/space/sun.jpg",
} as const;
