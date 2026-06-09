// ============================================================
// game.js: Story Data and Game Logic (Example 2)
// ============================================================
// This file contains the branching story data and the current
// story state. It does not draw anything; drawing is handled by
// scenes.js, and p5.js entry points live in sketch.js.
// ============================================================

const STORY_TITLE = "Exploring the Cosmos: The Shattered Signal";

const START_SCENE = {
  text:
    "Your exploration vessel, the Aster Vale, exits warp near an uncharted star system. " +
    "Two urgent signals reach your console at the same time: one from the Glass Region, " +
    "a glittering nebula-world of living crystal, and one from Kythra-9, a planet overrun " +
    "by rapidly reproducing insects and insect-based biotechnology. You only have fuel to " +
    "investigate one signal first.",
};

const STORY = {
  level1: {
    level: 1,
    theme: "space",
    heading: "Two Distress Signals",
    text:
      "The Aster Vale hangs between two emergencies. The Glass Region flashes with " +
      "fractured light, while Kythra-9 broadcasts from behind fortified city walls. " +
      "Your first destination will decide which crisis you can reach in time.",
    choices: [
      { label: "GLASS REGION", nextScene: "glassRegion" },
      { label: "KYTHRA-9", nextScene: "kythra9" },
    ],
  },

  glassRegion: {
    level: 2,
    theme: "glass",
    heading: "The Glass Region",
    text:
      "You enter a silent field of prism-like forests and glass oceans. Transparent " +
      "creatures move carefully through the landscape, their bodies ringing softly like " +
      "chimes. A cracked glass envoy warns that a strange vibration is shattering entire " +
      "cities. The source may be beneath the crystal sea or on an ancient glass moon.",
    choices: [
      { label: "CRYSTAL SEA", nextScene: "crystalSea" },
      { label: "GLASS MOON", nextScene: "glassMoon" },
    ],
  },

  kythra9: {
    level: 2,
    theme: "kythra",
    heading: "Kythra-9",
    text:
      "You land outside a fortified humanoid city built from chitin, resin, and living " +
      "bio-machines. Beyond the walls, billions of insects surge across the plains. The " +
      "leaders ask you to either strengthen their swarm defenses or search for the breeding " +
      "source driving the insect explosion.",
    choices: [
      { label: "SWARM DEFENSES", nextScene: "swarmDefenses" },
      { label: "BREEDING SOURCE", nextScene: "breedingSource" },
    ],
  },

  crystalSea: {
    level: 3,
    theme: "glass",
    heading: "Beneath the Crystal Sea",
    text:
      "Your ship descends into a transparent ocean. At the bottom, you find a massive " +
      "glass heart pulsing with unstable sound waves. It seems alive, but badly damaged.",
    choices: [
      { label: "REPAIR HEART", ending: "ending1" },
      { label: "REMOVE HEART", ending: "ending2" },
    ],
  },

  glassMoon: {
    level: 3,
    theme: "glass",
    heading: "The Glass Moon",
    text:
      "You land on the moon and find an abandoned observatory made of mirror-like towers. " +
      "Inside, an alien machine is amplifying cosmic radiation into destructive sound.",
    choices: [
      { label: "SHUT DOWN", ending: "ending3" },
      { label: "REPROGRAM", ending: "ending4" },
    ],
  },

  swarmDefenses: {
    level: 3,
    theme: "kythra",
    heading: "Swarm Defenses",
    text:
      "You work with Kythra-9's scientists to upgrade their living weapons. The loyal " +
      "swarm organisms become faster, smarter, and more coordinated, but they begin " +
      "developing independent behavior.",
    choices: [
      { label: "AUTONOMY", ending: "ending5" },
      { label: "CONTROL", ending: "ending6" },
    ],
  },

  breedingSource: {
    level: 3,
    theme: "kythra",
    heading: "The Breeding Source",
    text:
      "You trace the insect surge to a deep crater filled with glowing eggs. At its center " +
      "is a queen organism altered by ancient alien technology, forcing it to reproduce " +
      "endlessly.",
    choices: [
      { label: "DESTROY QUEEN", ending: "ending7" },
      { label: "DISABLE TECH", ending: "ending8" },
    ],
  },
};

const ENDINGS = {
  ending1: {
    theme: "glass",
    heading: "Keeper of Resonance",
    text:
      "The vibration becomes a healing song. The Glass Region stabilizes, and its life " +
      "forms name you a keeper of resonance.",
  },
  ending2: {
    theme: "glass",
    heading: "A Silent Rescue",
    text:
      "The shattering stops, but the region grows still and silent. You save the cities, " +
      "but the Glass Region loses its living voice.",
  },
  ending3: {
    theme: "glass",
    heading: "Secrets Lost",
    text:
      "The Glass Region survives, though the ancient machine's secrets are lost forever.",
  },
  ending4: {
    theme: "glass",
    heading: "Shield of Light",
    text:
      "You turn the harmful vibration into a defensive shield, protecting the Glass Region " +
      "from future threats.",
  },
  ending5: {
    theme: "kythra",
    heading: "A New Society",
    text:
      "The swarms defeat the invading insects, then form a new society beside the humanoids.",
  },
  ending6: {
    theme: "kythra",
    heading: "Walls Still Standing",
    text:
      "The city survives the attack, but the war continues. The humanoids remain trapped " +
      "behind their walls.",
  },
  ending7: {
    theme: "kythra",
    heading: "Recovery at a Cost",
    text:
      "The insect population collapses, and Kythra-9 begins to recover, though many " +
      "ecosystems are permanently changed.",
  },
  ending8: {
    theme: "kythra",
    heading: "A Chance at Peace",
    text:
      "The queen stops reproducing uncontrollably. The insects become part of the planet's " +
      "balance again, and the humanoids gain a chance at peace.",
  },
};

let currentScene = "level1";
let currentLevel = 1;
let endingState = null;

function getCurrentScene() {
  return STORY[currentScene];
}

function getCurrentEnding() {
  return endingState === null ? null : ENDINGS[endingState];
}

function getCurrentTheme() {
  if (endingState !== null) {
    return ENDINGS[endingState].theme;
  }

  return STORY[currentScene].theme;
}

function chooseStoryOption(choiceIndex) {
  let scene = getCurrentScene();
  let choice = scene.choices[choiceIndex];

  if (choice.ending) {
    endingState = choice.ending;
    return;
  }

  currentScene = choice.nextScene;
  currentLevel = STORY[currentScene].level;
}

function resetGame() {
  currentScene = "level1";
  currentLevel = 1;
  endingState = null;
}
