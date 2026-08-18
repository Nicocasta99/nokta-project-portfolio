import type { JournalEntry, JournalCategory } from "../types";

export const journalEntries: JournalEntry[] = [
  {
    id: "j-01",
    category: "Reflections",
    title: "The process as destination",
    excerpt:
      "There's a quiet trap in always looking toward the end: you miss the only moment you truly exist in. Being yourself isn't a destination — it's the only honest way to move forward. The road doesn't take you somewhere; the road is the place.",
    date: "Dec 2025",
    image: "/images/journal/j-01.jpeg",
    featured: true,
  },
  {
    id: "j-02",
    category: "Music",
    title: "Bocanadas, festivals, and the syndrome of not knowing which genre to fall into",
    excerpt:
      "Confessed Gustavo Cerati fan — yes, that photo is Bocanadas, it's not a coincidence. Spanish rock, electronic, festivals until 3 a.m. And salsa. Always salsa. My brain still hasn't decided if that's a contradiction or just good taste.",
    date: "2025",
    image: "/images/journal/j-02.jpeg",
  },
  {
    id: "j-03",
    category: "Photography",
    title: "Capturing what the eyes see better than words",
    excerpt:
      "Photography taught me that reality has more colors than language can name. I'm obsessed with travel blogs and the kind of images that remind you the world is ridiculously beautiful if you pay it enough attention.",
    date: "2025",
    image: "/images/journal/j-03.jpeg",
  },
  {
    id: "j-04",
    category: "Travel",
    title: "Every destination leaves you a different version of yourself",
    excerpt:
      "Traveling isn't escaping, it's arriving. Getting to know different cultures expands the mind, reorganizes your ideas, and reminds you that your certainties are just one possibility among thousands. And if the trip is with the people you love, every mile counts double.",
    date: "2025",
    image: "/images/journal/j-04.jpeg",
  },
  {
    id: "j-05",
    category: "Training",
    title: "Running, football and other heroic ways of suffering voluntarily",
    excerpt:
      "Running reminds me I'm capable of more than I think. Football reminds me that's not always true. But both teach me the same thing: the body is the first project where you learn not to give up — and the first one where you score an own goal, too.",
    date: "2025",
    image: "/images/journal/j-05.png",
  },
  {
    id: "j-06",
    category: "Lifestyle",
    title: "Existing with attention",
    excerpt:
      "I don't think there's anything more urgent than experiencing the world: meeting people, connecting with nature, stopping to read the art that decorates every corner of the universe. Living without paying attention is the quietest waste of all.",
    date: "2026",
    image: "/images/journal/j-06.jpeg",
  },
  {
    id: "j-07",
    category: "Experiences",
    title: "We live on stories",
    excerpt:
      "Every person you meet, every moment that interrupts routine, every being that enters your life leaves something behind. Everything becomes memory. Every memory becomes a story. In the end, we're exactly what we've lived.",
    date: "2026",
    image: "/images/journal/j-07.jpeg",
  },
];

/** Available categories for Journal filters. */
export const journalCategories: JournalCategory[] = [
  "Lifestyle",
  "Music",
  "Photography",
  "Travel",
  "Training",
  "Reflections",
  "Experiences",
];
