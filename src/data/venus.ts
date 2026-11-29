// Chapter scripts for "Venus". Third series, written and waiting to be voiced.
// Same shape as the others: each paragraph is one cue, and the build script
// synthesises them in order and records start and end times.

import type { Chapter } from "@/data/chapters";

const v1: Chapter = {
  slug: "the-morning-star",
  number: 1,
  title: "The Morning Star",
  minutes: "5 min",
  cues: [
    { text: "There is a light in the evening sky that is not a star, and it is the brightest thing up there after the Moon. Sometimes it appears after sunset. Sometimes, months later, it appears before dawn." },
    { text: "For most of history these were thought to be two different objects, and they were given two names. The evening one and the morning one. It took a long time to understand that they are the same world, seen from two sides of its orbit." },
    { text: "That world is Venus. It is almost exactly the size of the Earth, it circles a star very much like the one we circle, and it is close enough that we once sent spacecraft there and landed them." },
    { text: "It is also the closest thing to hell that we have ever explored. The temperature at the surface is hotter than the surface of Mercury, which orbits far closer to the Sun. The pressure is ninety times what it is here." },
    { text: "The clouds are not water. They are made of sulphuric acid. The rain, if it can be called rain, evaporates long before it reaches the ground, and the ground itself is a landscape of volcanic rock under a permanent yellow glow." },
    { text: "Nothing lands there and survives for more than a couple of hours. A few probes have touched down and sent back a handful of photographs before the heat and the pressure found their way through the seals." },
    { text: "Venus and the Earth were similar once. They formed out of the same disc, at almost the same distance, with almost the same material. Something happened to one of them and not the other, and the difference is the whole story." },
    { text: "Understanding what happened there is not idle curiosity. If two planets can begin the same way and end up this different, then the conditions that made our world liveable are worth understanding properly." },
    { text: "This series is about that comparison. We will look at how Venus was found, what its surface is really like, why its atmosphere turned against it, and what that may say about the planet you are sitting on." },
    { text: "Because the morning star is not a warning. It is a second version of the same experiment, run with different settings, and we are only now learning how to read the result." },
  ],
};

const v2: Chapter = {
  slug: "the-pale-yellow-world",
  number: 2,
  title: "The Pale Yellow World",
  minutes: "5 min",
  cues: [
    { text: "When we picture the planets, we picture them from a distance, and from a distance Venus is easy to draw. It is almost entirely white." },
    { text: "That white is cloud, and the cloud never breaks. There is no clear sky anywhere on the planet, in any season, at any latitude. A surface that has never been seen from outside." },
    { text: "Early observations measured the brightness and got a surprise. Venus is the most reflective object in the sky. It bounces back a large fraction of the light that reaches it, which is why it looks so bright to us." },
    { text: "That reflectivity comes from the clouds, and the clouds turned out to be one of the most important facts about the planet. They are not a weather system sitting on top of the atmosphere. They are the atmosphere, visible." },
    { text: "Under the white top layer, the cloud deck has structure, thick and layered, moving fast. The whole upper atmosphere circles the planet in about four days, while the planet itself takes two hundred and forty three to turn once." },
    { text: "That is one of the strangest things in the solar system. The air moves sixty times faster than the ground. On Earth, the atmosphere and the ground are roughly in step. On Venus, they are almost unrelated." },
    { text: "For centuries people reasoned from the brightness. Bright usually means ice or water, and so Venus was widely imagined as a warm, wet, tropical world, perhaps with swamps, perhaps with jungle." },
    { text: "There are old books that describe journeys through Venusian forests and describe the creatures found there. They were not stupid. They were reasoning from the only data available, which was a bright dot." },
    { text: "The first radio measurements from Earth changed it. Radio waves pass through the cloud, and what came back was not the signature of a warm sea. It was the signature of something far hotter than anyone had predicted." },
    { text: "Then the first probes arrived and confirmed it. A planet that looks like a soft white marble from a distance is a furnace underneath, and the two facts live in the same body, separated by a few dozen kilometres of very bad weather." },
    { text: "There is an odd lesson in that. The surface of a planet can tell you almost nothing about it. What matters is what is wrapped around it, and a beautiful white cloud can hide almost anything." },
    { text: "Every image of Earth ever taken from space shows a similar trick. The surface is mostly out of sight under cloud and ocean reflection; we infer the ground from what we already know." },
    { text: "Venus was the first place that taught us this lesson properly. The planet we imagined was real to us for hundreds of years, and it never existed at all." },
    { text: "The pale yellow world is one of the clearest cases in the history of science of a fact correcting a picture. The picture was beautiful, and the fact was worth more." },
  ],
};

const v3: Chapter = {
  slug: "the-runaway-greenhouse",
  number: 3,
  title: "The Runaway Greenhouse",
  minutes: "5 min",
  cues: [
    { text: "The Earth keeps warm because of a blanket. Certain gases in the atmosphere let the Sun's light through, which is a short, energetic kind of light, but they absorb the longer, weaker light that the ground gives back." },
    { text: "That is the greenhouse effect. It is not a mistake or a side effect. It is the reason the Earth does not freeze, and without it our planet would be about thirty degrees colder than it is." },
    { text: "Venus has the same effect, running the same physics, at a completely different scale. The blanketing is so complete there that the surface is roughly four hundred and sixty degrees Celsius, hot enough to melt lead." },
    { text: "The atmosphere there is almost entirely carbon dioxide. On Earth that gas is a small fraction of a percent. On Venus the same molecule makes up the overwhelming majority of the air." },
    { text: "This is the crux of the whole story, and it is worth slowing down for. The difference between a habitable world and a world that melts lead is not a difference in sunlight or distance or size. It is the composition of a gas." },
    { text: "There is thought to be a threshold, or a set of them, in this process. Water is part of it. On a warm planet, water evaporates, water vapour is itself a greenhouse gas, and that warms the surface further." },
    { text: "Warmer still means more evaporation, which means more heat trapped, which means warmer still. On a world that starts warm enough, this can run without stopping. The water is the second victim: boiled off, then broken apart by sunlight, then lost to space." },
    { text: "Once the water is gone, the thermostat has nothing left to work with. The carbon dioxide that was locked in the rocks stays in the air, because there is no water to help pull it back down into minerals." },
    { text: "So Venus may once have had oceans. There is a plausible range of early conditions in which Venus was warm and wet for perhaps a few hundred million years, before the warmth tipped over into the runaway." },
    { text: "If that is right, the planet had a beginning that looked, from a distance, very like ours. The same sun, a similar world, water on the surface, and then a threshold crossed that could not be uncrossed." },
    { text: "This is the reason Venus is studied so closely today. It is not just a curiosity. It is the most direct evidence we have that a planet's climate can change from one mode to another and stay there." },
    { text: "The Earth has its own thermostat. Carbon moves between the air, the oceans, the rock and living things over long periods, and that movement has kept the surface within a narrow band for a very long time." },
    { text: "That thermostat is slow. It has always operated on timescales of hundreds of thousands of years. Nothing in it is fast enough to respond to a change that happens in a century, and that is the origin of our present concern." },
    { text: "The runaway on Venus was not caused by anyone. It was geology and sunlight and chemistry, working on their own, over a long time. It is useful precisely because it happened without us." },
  ],
};

const v4: Chapter = {
  slug: "the-ground-that-melts-lead",
  number: 4,
  title: "The Ground That Melts Lead",
  minutes: "5 min",
  cues: [
    { text: "The surface of Venus has been seen by robot eyes, and only a handful of times. The first pictures came back in the nineteen seventies, from landers that lasted one hour and then stopped talking." },
    { text: "What those pictures showed was rock. Flat, broken slabs and scattered stones, in a low light the colour of an old photograph. The sky was orange, and the horizon was close, because of the density of the air." },
    { text: "There was no dust moving. The winds at the surface are slow, barely a breeze, because the air is so thick that even a slow wind carries enormous force. A gentle movement of that air would lean on you like water." },
    { text: "The pressure is about ninety times Earth's. That is roughly the pressure a kilometre down in the ocean. A person standing on Venus would be crushed, and the heat would finish the job." },
    { text: "The rock is mostly basalt, which is ordinary volcanic rock. The surface appears young, geologically. There are few very old craters, which suggests that something has been resurfacing the planet, covering the old ground with new." },
    { text: "How that happens is one of the open questions. The Earth's surface is renewed a piece at a time, by plates that move and sink and melt. Venus has no such system, at least not one we can find." },
    { text: "The leading idea is that Venus surfaces itself all at once, every half billion years or so. The interior heats up under a lid that cannot move, until it cracks, and then the whole planet pours out lava for a long time." },
    { text: "There is evidence on the surface of exactly that kind of event. Vast areas of volcanic plains, channels that look like rivers of lava carved long ago, and shield volcanoes that appear to have been active recently." },
    { text: "There are even hints of volcanic activity now. Some instruments have found traces of gases in the atmosphere that do not last long, and something has to be producing them. It may be a planet that is not quite finished." },
    { text: "The clouds are part of the reason the surface is so invisible and so strange. Sulphuric acid in the upper atmosphere absorbs and scatters light, and it also drives an enormous circulation that carries heat around the planet." },
    { text: "At the poles there are structures that no other planet has: vast rotating vortexes, shaped like funnels, sitting above the poles and turning slowly, visible through the cloud in infrared light." },
    { text: "There is also a mystery about the rotation. Venus turns backwards compared to most of the planets, and so slowly that a day there is longer than its year. The Sun rises in the west and sets in the east." },
    { text: "Nobody knows why. It may have been a collision, or the slow braking effect of the thick atmosphere on the solid body over billions of years. It is one more reminder that we know much less about this planet than we should." },
    { text: "Everything we have learned about the surface has come from a small number of machines, each of which survived for a little while, and from radar mapping carried out by orbiters looking through the cloud." },
    { text: "The ground that melts lead has been mapped, piece by piece, by instruments that had to work very hard to see it at all. There is still a great deal there that nobody has looked at." },
  ],
};

const v5: Chapter = {
  slug: "the-night-side",
  number: 5,
  title: "The Night Side",
  minutes: "5 min",
  cues: [
    { text: "The night side of Venus has a sky that does not go dark. The atmosphere is so thick and so reflective that light is scattered all the way around the planet, and the surface stays in a dim orange twilight even at midnight." },
    { text: "There is also heat. The rocks are hot enough to glow faintly in infrared, and some instruments can see that glow through the cloud, from orbit, on the side facing away from the Sun." },
    { text: "That faint glow is one of the most useful things we have. It lets us map the surface temperature, and through it the shape of the ground, without ever landing or using radar." },
    { text: "The measurements show something odd. Some highlands are cooler than the surrounding plains by more than the change in altitude should explain. Something about the high ground behaves differently, and the reason is still debated." },
    { text: "The atmosphere on the night side also has its own weather, huge and slow, circulating heat away from the day side and spreading it around the whole planet in a matter of days." },
    { text: "That is the reason the day side and the night side are almost the same temperature. On Mercury, the difference between day and night is hundreds of degrees. On Venus, the difference is a few tens, because the air moves the heat." },
    { text: "The winds do this at the top of the cloud deck, where the air is thin and fast. At the surface, there is very little wind at all. The planet's atmosphere is layered, and each layer behaves differently." },
    { text: "There are also lightning-like discharges, or something that looks like them, detected by passing spacecraft. Some of them may be in the clouds, and if so, they are happening in a chemistry that has no water to speak of." },
    { text: "And there are the dark markings. For a long time, observers on Earth saw faint features in the clouds, and wondered what they were. They are real, and they move, and they are made of something that absorbs ultraviolet light." },
    { text: "Nobody is certain what the absorbing material is. It might be a sulphur compound, or a complex of iron and chlorine, or something else entirely. It is one of the most important unanswered questions about the planet." },
    { text: "The night side is also where the most speculative ideas live. Some scientists have argued that in the cloud layer, where the temperature and pressure are closer to Earth's, life could in principle exist, in the droplets themselves." },
    { text: "Nobody has found any evidence of that, and the chemistry would be difficult. But the fact that the question can be asked seriously, about the most hostile planet in the solar system, is remarkable in itself." },
    { text: "The night side of any planet is where things are hidden. On Venus, what is hidden is a whole hemisphere of ground, and the only way to see it is through the heat it gives off and the clouds it drives." },
    { text: "We know the shape of that ground better than we know its chemistry, and we know its chemistry better than we know its history. Each layer of knowledge is a little thinner than the one above it." },
    { text: "In the dark, the planet keeps glowing at four hundred and sixty degrees, and the clouds keep turning, and all of it is invisible to us unless we build something clever enough to look." },
  ],
};

const v6: Chapter = {
  slug: "the-missions",
  number: 6,
  title: "The Missions",
  minutes: "5 min",
  cues: [
    { text: "The exploration of Venus has been an exercise in building things that survive very briefly. More machines have been sent there than to any other planet, and most of them died within hours of arriving." },
    { text: "The first attempts were Soviet, and the first several failed. The landers were crushed or overheated before reaching the ground, or the communication failed, and the mission left nothing behind but a lesson." },
    { text: "Eventually the engineering caught up. A lander arrived, transmitted pictures from the surface, and lasted about twenty three minutes before the heat reached its interior. That was considered a triumph, and it was one." },
    { text: "Later landers lasted longer, and sent back colour images and soil measurements. One of them survived for over two hours, which remains the record for a working machine on the surface." },
    { text: "The spacecraft that mapped the planet from orbit did the real work. Radar, sent down through the cloud, returned echoes that were assembled into maps of a surface no camera would ever photograph." },
    { text: "One of them spent years in orbit and produced a detailed map of almost the entire planet. The maps are still the basis of what we know about the shape of the ground, and they show a surface that is young." },
    { text: "There have also been flybys, by spacecraft on their way to other destinations, which used Venus as a slingshot and took the opportunity to measure what they passed. Several of these are still contributing data decades later." },
    { text: "One mission dropped a small probe into the atmosphere on the way past, to measure the composition and the winds at different altitudes. It survived about an hour before being destroyed, and gave us a profile nobody had before." },
    { text: "The Japanese space agency sent an orbiter that failed to enter orbit the first time, and then, after a five year wait, tried again and succeeded. It has been studying the atmosphere ever since." },
    { text: "Most recently, several new missions have been approved. One will use radar to map the surface at a much finer resolution. Another will study the atmosphere and the clouds. A third will attempt to land." },
    { text: "These missions are being built now, and will arrive in the coming decade. They are the first dedicated return to the planet in a generation, and the reason is simple: Venus is the closest thing to a test case for our own climate." },
    { text: "The engineering problem is still enormous. Electronics that work at four hundred degrees centigrade have to be developed, and the material for them, silicon carbide, is difficult to work with and expensive to produce." },
    { text: "There is also a cheaper approach. Some of the proposed missions would not land at all. They would float, in the cloud layer, where the temperature and pressure are close to Earth's and a balloon can survive for weeks." },
    { text: "A balloon is a strange thing to send to Venus, but it is also a sensible one. The atmosphere at the right altitude is the most Earth-like environment in the solar system outside Earth itself." },
    { text: "The missions are a reminder that knowledge of a hostile place costs a great deal. Every instrument there has been designed against a furnace, and the data we have is data somebody went to considerable trouble to get." },
  ],
};

const v7: Chapter = {
  slug: "the-lost-water",
  number: 7,
  title: "The Lost Water",
  minutes: "5 min",
  cues: [
    { text: "The question that matters most about Venus is simple. Did it ever have water, and if it did, where did the water go?" },
    { text: "The evidence is indirect, but it is suggestive. The atmosphere has a strange ratio of two kinds of hydrogen, one heavier than the other, which is what you would expect if a great deal of ordinary water had been lost to space over time." },
    { text: "The mechanism is understood in outline. Water vapour rises high in the atmosphere, where ultraviolet light from the Sun breaks the molecules apart into hydrogen and oxygen, and the hydrogen, being light, escapes into space." },
    { text: "The oxygen does not escape so easily, and most of it is thought to have been absorbed by the rocks, or lost through some other route. What remains is the hydrogen signature, in the form of that unusual ratio." },
    { text: "There is a second clue in the surface. Some features look like they were carved by flowing material, and while lava is the most likely explanation, some channels have shapes that are easier to explain with water or with a dense fluid." },
    { text: "There is a third clue in the rocks themselves. If Venus had oceans, the water would have reacted with the rock and left minerals that carry water in their structure, and those minerals might still be present, buried." },
    { text: "We have not been able to check that directly, because nobody has analysed rocks on Venus with the instruments that would be needed. That is one of the things a returned sample, or a better lander, could answer." },
    { text: "The strongest argument is still the runaway greenhouse itself. The physics says that a warm planet with water will tend to lose it, once the temperature crosses a certain threshold, and Venus has the runaway in full." },
    { text: "If the water went, it went a long time ago. The current atmosphere is almost free of water vapour, at a few parts per million, which is what you would expect after billions of years of loss and escape." },
    { text: "That is a stark number. On Earth, the oceans hold enough water to cover the planet to a depth of several kilometres. On Venus, there is essentially none, and the difference is total." },
    { text: "It is possible that Venus started dry, and never had oceans at all. The arguments for an early wet period are plausible but not conclusive, and the question is one of the most actively debated in planetary science." },
    { text: "Either way, the difference between the two planets is instructive. One kept its water, and the other did not, and the reason appears to lie in where the planet sat relative to the Sun and how its atmosphere developed." },
    { text: "Water is also why the Earth can regulate its own temperature. It moves between the sea, the air and the rock, and in doing so it carries carbon with it, pulling it out of the atmosphere and burying it." },
    { text: "Without water, that machinery does not work. The carbon stays in the air, the heat stays trapped, and the planet has no way to cool itself except the slow, geological processes that take hundreds of thousands of years." },
    { text: "So the lost water is not a side detail. It is the difference between a world with a thermostat and a world without one, and that is the difference between the planet we live on and the planet next door." },
  ],
};

const v8: Chapter = {
  slug: "the-slow-spin",
  number: 8,
  title: "The Slow Spin",
  minutes: "5 min",
  cues: [
    { text: "Venus takes two hundred and forty three Earth days to turn once on its axis. It takes two hundred and twenty five to go around the Sun. A day there is longer than a year, which is a sentence that does not quite fit in the head." },
    { text: "It is also turning the wrong way. Compared with the other planets, it rotates backwards, so that if you could stand on the surface and see the Sun through the cloud, it would rise in the west and set in the east." },
    { text: "There are two obvious explanations, and neither is certain. One is that the planet was struck by something large early in its history, which knocked it over and reversed its spin, the way a billiard ball can be sent spinning the other way." },
    { text: "The other is the atmosphere. A thick atmosphere exerts a drag on the solid body, and the tides it raises can slowly brake a planet's rotation, or even stop and reverse it, over billions of years." },
    { text: "The Earth has something similar, with the Moon. The tides raised by the Moon slow the Earth's spin by a tiny amount each century, and the Moon drifts away because of it. On Venus, the same process could be far more powerful." },
    { text: "The slowness matters for the climate. A planet that turns slowly has a day side that is heated for months and a night side that cools for months, and the temperature difference across the terminator would be enormous." },
    { text: "It is not enormous, and the reason is the atmosphere. The winds carry heat from the day side to the night side in days, faster than the slow rotation can build up a difference. The atmosphere is doing what the rotation would otherwise prevent." },
    { text: "That is a useful lesson in how planetary systems work. The rotation, the atmosphere and the temperature are not independent. Change one and the others respond, sometimes in ways that are not obvious." },
    { text: "The slowness also makes the planet odd in another way. Its magnetic field is absent or extremely weak. Earth has one because its interior is liquid and moving, which requires a fast enough spin and a source of heat." },
    { text: "Venus has no such field that we can detect. Whatever is happening inside it, the dynamo that powers Earth's field has stopped, or never started, or is running in a way that does not produce a detectable magnetic shield." },
    { text: "Without a field, the solar wind reaches the upper atmosphere directly, and that is part of why the water could be lost. The shield that protects the Earth's air is a product of the Earth's rotation and its interior." },
    { text: "So the slow spin is not a curiosity. It is connected to the missing field, which is connected to the lost water, which is connected to the runaway greenhouse. Everything on that planet is linked to everything else." },
    { text: "The Earth is also slowing, and will eventually, in a very long time, end up with one face turned to the Moon, the way the Moon now faces us. That is the direction the tides push all slow-spinning worlds." },
    { text: "It is not a thing to worry about. The Sun will change before that happens, and the timescale is measured in billions of years. But it is a reminder that the rotation we take for granted is not permanent either." },
    { text: "A day on Venus is longer than its year, and the Sun rises in the west, and the reason is buried in the distant past of a planet nobody has been able to study closely." },
  ],
};

const v9: Chapter = {
  slug: "the-warning",
  number: 9,
  title: "The Warning",
  minutes: "5 min",
  cues: [
    { text: "Venus is the only planet in the solar system that can be described, without exaggeration, as a warning. It is not a threat to us. It is a demonstration of something that could happen to a world." },
    { text: "The demonstration is this. Two planets, made of similar material, at similar distances from a similar star, ended up in completely different states. One has oceans and forests. The other has an atmosphere of carbon dioxide and a surface that glows." },
    { text: "The difference is not a mystery. It is carbon dioxide, water and temperature, interacting in a way that has been understood since the nineteenth century. The greenhouse effect is not a modern idea." },
    { text: "What Venus adds is scale. It shows what happens when the greenhouse effect runs to completion, and what the end state looks like. The end state is a planet with no water, no weather like ours, and no way back." },
    { text: "The Earth is not Venus, and it will not become Venus. The conditions are different, and the process that took Venus to its present state took hundreds of millions of years. Nobody is suggesting otherwise." },
    { text: "But the underlying physics is the same. Adding a greenhouse gas to an atmosphere makes it trap more heat. On Earth, we are adding carbon dioxide by burning material that was buried for hundreds of millions of years." },
    { text: "The Earth's atmosphere is a small fraction of a percent carbon dioxide. Venus is over ninety six percent. The two numbers are not comparable, and the point is not that we are heading for the same state tomorrow." },
    { text: "The point is that the direction of change is the same, and the process is well understood. Every doubling of carbon dioxide traps a predictable extra amount of heat, and the planet responds in ways we can measure." },
    { text: "Venus also shows what happens when the feedbacks take over. Once the water was gone, the planet could not cool itself, and the state became stable. There was no mechanism left to return it to a cooler condition." },
    { text: "That is the part worth sitting with. A planet can change state and stay in the new state. It is not a dial that returns to the middle when the disturbance stops. It is a system with more than one stable configuration." },
    { text: "The Earth has been in different states before. It has been frozen for long periods, and it has been much warmer than now, and it has recovered from both. But the recovery has always taken a very long time." },
    { text: "The question is not whether the Earth will survive. It will, in some form, for billions of years. The question is whether the particular set of conditions that made it possible for us to build a civilisation will survive." },
    { text: "Venus does not answer that question. It just shows what the alternative looks like, in detail, and we are one of only two places in the solar system where the comparison can be made at all." },
    { text: "There is a certain respect owed to that planet. It is not a failed Earth. It is a world that did something the Earth has not done, and it has been doing it patiently for a very long time, waiting for us to look." },
    { text: "The morning star is the first thing you see in the evening and the last thing you see in the morning. It has been there the whole time, showing us the other way a planet can turn out." },
  ],
};

const v10: Chapter = {
  slug: "the-next-venus",
  number: 10,
  title: "The Next Venus",
  minutes: "5 min",
  cues: [
    { text: "We have now found thousands of planets around other stars, and the ones that are closest in size to the Earth are the ones that interest us most. Trouble is, a great many of them sit at just the kind of distance where Venus sits." },
    { text: "When astronomers talk about the habitable zone, they mean the range of distances where a planet could have liquid water on its surface. Venus is outside that range now, because of its atmosphere, not because of its position." },
    { text: "The zone also has an inner edge. Somewhere closer to the star than the Earth, the sunlight becomes strong enough that a runaway greenhouse becomes likely, no matter what the planet is made of." },
    { text: "Where that edge lies is an open question, and the answer depends on things we do not yet know well: how quickly clouds form, how much water a planet can hold, and how the atmosphere responds to a hotter star over time." },
    { text: "Venus is the only test case we have. It sits inside that inner edge, and it is the only planet where we can measure the result of crossing it. Everything we infer about other star systems depends on understanding it." },
    { text: "Exoplanet surveys keep finding worlds in that ambiguous range, close enough to their star that they may be Venus-like rather than Earth-like. Without a good model of Venus, we cannot say which is which." },
    { text: "That is the practical value of the planet next door. It is a calibration point. Every time we assume a planet around another star has water and a habitable surface, we are implicitly relying on a model that Venus can correct." },
    { text: "The new Venus missions are partly motivated by exactly this. They are not just exploring a planet. They are collecting the data that will let us interpret worlds around other stars that we will never visit." },
    { text: "One of the most interesting questions is whether a planet can stay in a temperate state for a long time. The Earth has, for billions of years, and we do not fully understand why the thermostat has held so well." },
    { text: "Venus suggests that the stable state on a hot world is not temperate. It is the runaway. A planet that tips over does not slide back down on its own, and that asymmetry is central to how we think about habitability." },
    { text: "There is also an important point about the Sun. It has been getting brighter over its lifetime, by roughly a percent every hundred million years. The amount of sunlight arriving at the Earth today is more than it was for the young Earth." },
    { text: "If the Earth has stayed habitable through that brightening, it is because something else compensated, by removing carbon dioxide from the atmosphere. That is the thermostat working, and it is one of the reasons Venus matters." },
    { text: "Everything that makes a planet a good place to live is a temporary arrangement of a small set of conditions. Venus is what the same arrangement becomes when one condition changes, and stays changed." },
    { text: "There are other worlds out there, and we will keep finding them. The ones that look like this one will be the ones we study hardest, and what we learn from Venus is the key to reading them." },
    { text: "The morning star has been the evening star for as long as we have been looking. It is the closest thing to our own world that has taken a different path, and the only one we can reach with a machine." },
  ],
};

export const VENUS_CHAPTERS: Chapter[] = [
  v1, v2, v3, v4, v5, v6, v7, v8, v9, v10,
];
