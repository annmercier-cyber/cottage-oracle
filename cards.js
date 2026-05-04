const cards = [
  {
    title: "Earth",
    family: "Elements",
    icon: "♁",
    keywords: "Ground · Body · Enough",
    color: "#7b6b4f",
    message: "Return to what is real, touchable, and already beneath you.",
    light: "Stability, patience, nourishment, and practical care.",
    shadow: "Stagnation, heaviness, scarcity thinking, or clinging too tightly.",
    ritual: "Place both feet on the floor and name three things that are supporting you."
  },
  {
    title: "Water",
    family: "Elements",
    icon: "≈",
    keywords: "Feeling · Flow · Softening",
    color: "#718ca3",
    message: "Let the feeling move before you decide what it means.",
    light: "Emotional honesty, intuition, tenderness, release.",
    shadow: "Flooding, avoidance, blurred boundaries, emotional over-identification.",
    ritual: "Pour a glass of water slowly. Take one sip as permission to soften."
  },
  {
    title: "Air",
    family: "Elements",
    icon: "✧",
    keywords: "Thought · Breath · Perspective",
    color: "#9ea9b1",
    message: "A little distance may reveal what closeness has hidden.",
    light: "Clarity, communication, ideas, spaciousness.",
    shadow: "Overthinking, detachment, scattered attention, restless analysis.",
    ritual: "Open a window, breathe three times, and write the simplest true sentence."
  },
  {
    title: "Fire",
    family: "Elements",
    icon: "✹",
    keywords: "Spark · Will · Becoming",
    color: "#b66a3c",
    message: "There is life here. Let it warm you before it asks you to act.",
    light: "Courage, desire, creative force, transformation.",
    shadow: "Burnout, impatience, reaction, consuming more than you can tend.",
    ritual: "Light a candle and ask: what wants my brave attention?"
  },
  {
    title: "Samhain",
    family: "Sabbats",
    icon: "✦",
    keywords: "Ancestor · Ending · Threshold",
    color: "#51465f",
    message: "Something old is asking to be honored before it is released.",
    light: "Ancestral wisdom, sacred endings, truth beneath appearances.",
    shadow: "Haunting, refusal to grieve, living from old ghosts.",
    ritual: "Set down one object that represents what you are ready to lay to rest."
  },
  {
    title: "Yule",
    family: "Sabbats",
    icon: "✶",
    keywords: "Return · Ember · Hope",
    color: "#445f7a",
    message: "The light is small, but it has already begun returning.",
    light: "Renewal, faith, quiet restoration, inner warmth.",
    shadow: "Hopelessness, isolation, rushing the season of rest.",
    ritual: "Sit in low light for one minute and notice the smallest source of warmth."
  },
  {
    title: "Imbolc",
    family: "Sabbats",
    icon: "✿",
    keywords: "Stirring · Tending · First Light",
    color: "#c2b698",
    message: "The beginning is delicate. Protect it from too much exposure too soon.",
    light: "Gentle renewal, devotion, preparation, early promise.",
    shadow: "Neglecting small beginnings, impatience, self-doubt.",
    ritual: "Tidy one small surface as an act of welcome."
  },
  {
    title: "Ostara",
    family: "Sabbats",
    icon: "☘",
    keywords: "Balance · Sprout · Opening",
    color: "#91a66f",
    message: "Growth is returning through balance, not force.",
    light: "Freshness, equilibrium, possibility, new life.",
    shadow: "False starts, imbalance, comparing your season to another’s.",
    ritual: "Write one thing you are ready to nurture and one thing you are ready to stop feeding."
  },
  {
    title: "Beltane",
    family: "Sabbats",
    icon: "❋",
    keywords: "Bloom · Desire · Vitality",
    color: "#bc6f58",
    message: "Let aliveness be information, not a thing to tame immediately.",
    light: "Joy, attraction, fertility, embodiment, creative heat.",
    shadow: "Overindulgence, entanglement, intensity without care.",
    ritual: "Choose one beautiful thing today simply because it delights you."
  },
  {
    title: "Litha",
    family: "Sabbats",
    icon: "☀",
    keywords: "Radiance · Fullness · Power",
    color: "#d6a348",
    message: "Stand in the fullness of what has grown. Do not shrink from the light.",
    light: "Confidence, visibility, celebration, abundance.",
    shadow: "Exposure, pride, overextension, fear of being seen.",
    ritual: "Step into sunlight or bright light and name what you are proud of."
  },
  {
    title: "Lughnasadh",
    family: "Sabbats",
    icon: "✺",
    keywords: "Harvest · Skill · Offering",
    color: "#b88d4a",
    message: "Notice what your labor has made possible.",
    light: "Craft, gratitude, first harvest, shared nourishment.",
    shadow: "Perfectionism, exhaustion, inability to receive.",
    ritual: "Eat something slowly and thank one effort that brought it to you."
  },
  {
    title: "Mabon",
    family: "Sabbats",
    icon: "◐",
    keywords: "Balance · Gratitude · Reckoning",
    color: "#8b6848",
    message: "Take inventory with tenderness. Both gain and loss belong at the table.",
    light: "Integration, gratitude, mature balance, honest accounting.",
    shadow: "Bitterness, denial, measuring worth only by yield.",
    ritual: "Write one blessing and one lesson from the current season."
  },
  {
    title: "Wolf Moon",
    family: "Special Moons",
    icon: "☾",
    keywords: "Hunger · Instinct · Voice",
    color: "#596175",
    message: "Listen for the need beneath the noise.",
    light: "Instinct, loyalty, calling, survival wisdom.",
    shadow: "Fear, loneliness, unmet needs becoming sharp.",
    ritual: "Ask: what am I hungry for that I have not admitted?"
  },
  {
    title: "Snow Moon",
    family: "Special Moons",
    icon: "❄",
    keywords: "Quiet · Endurance · Stillness",
    color: "#9aa7b2",
    message: "The pause is not empty. It is preserving something essential.",
    light: "Patience, purity, rest, inward strength.",
    shadow: "Numbness, isolation, frozen feeling.",
    ritual: "Sit in silence for thirty seconds before answering the next demand."
  },
  {
    title: "Pink Moon",
    family: "Special Moons",
    icon: "✿",
    keywords: "Tenderness · Return · Bloom",
    color: "#c98c93",
    message: "Tender growth is still growth.",
    light: "Gentle opening, healing, softness, renewal.",
    shadow: "Fragility mistaken for weakness, fear of being touched by life again.",
    ritual: "Offer yourself one kind sentence without correcting it."
  },
  {
    title: "Harvest Moon",
    family: "Special Moons",
    icon: "●",
    keywords: "Gather · Receive · Enough",
    color: "#d09a47",
    message: "You may gather what is ready. You do not have to earn rest forever.",
    light: "Receiving, completion, nourishment, visible results.",
    shadow: "Hoarding, guilt around abundance, fearing the empty field.",
    ritual: "Name one thing you can receive without apologizing."
  }
];
