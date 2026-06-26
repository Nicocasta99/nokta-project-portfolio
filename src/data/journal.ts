/**
 * JOURNAL / LIFESTYLE — NOKTA Project.
 * Sección editorial y personal de Nicolás Castaño.
 * Imágenes en /public/images/journal/
 */

export type JournalCategory =
  | "Lifestyle"
  | "Música"
  | "Fotografía"
  | "Viajes"
  | "Entrenamiento"
  | "Reflexiones"
  | "Experiencias";

export type JournalEntry = {
  id: string;
  category: JournalCategory;
  title: string;
  excerpt: string;
  date: string;
  image: string | null;
  featured?: boolean;
};

export const journalEntries: JournalEntry[] = [
  {
    id: "j-01",
    category: "Reflexiones",
    title: "El proceso como destino",
    excerpt:
      "Hay una trampa silenciosa en mirar siempre hacia el final: pierdes el único momento en que de verdad existes. Ser tú mismo no es un punto de llegada es la única forma honesta de avanzar. El camino no te lleva a algún lugar; el camino es el lugar.",
    date: "Dic 2025",
    image: "/images/journal/j-01.jpeg",
    featured: true,
  },
  {
    id: "j-02",
    category: "Música",
    title: "Bocanadas, festivales y el síndrome de no saber en qué género caer",
    excerpt:
      "Fanático confeso de Gustavo Cerati. sí, esa foto es Bocanadas, no es casualidad. Rock en español, electrónica, festivales hasta las 3 a.m. Y salsa. Siempre salsa. Mi cerebro aún no decide si eso es contradicción o simplemente buen gusto.",
    date: "2025",
    image: "/images/journal/j-02.jpeg",
  },
  {
    id: "j-03",
    category: "Fotografía",
    title: "Capturar lo que los ojos ven mejor que las palabras",
    excerpt:
      "La fotografía me enseñó que la realidad tiene más colores de los que el lenguaje puede nombrar. Me obsesionan los blogs de viaje y esas imágenes que te recuerdan que el mundo es ridículamente hermoso si uno le presta suficiente atención.",
    date: "2025",
    image: "/images/journal/j-03.jpeg",
  },
  {
    id: "j-04",
    category: "Viajes",
    title: "Cada destino te deja una versión distinta de ti",
    excerpt:
      "Viajar no es escapar, es llegar. Conocer culturas distintas expande la mente, reorganiza las ideas y te recuerda que tus certezas son solo una posibilidad entre miles. Y si el viaje es con las personas que quieres, cada kilómetro vale el doble.",
    date: "2025",
    image: "/images/journal/j-04.jpeg",
  },
  {
    id: "j-05",
    category: "Entrenamiento",
    title: "Correr, fútbol y otras formas heroicas de sufrir voluntariamente",
    excerpt:
      "El running me recuerda que soy capaz de más de lo que creo. El fútbol me recuerda que no siempre. Pero los dos me enseñan lo mismo: el cuerpo es el primer proyecto donde aprendes a no rendirte. Y también el primero en el que marcas gol en propia puerta.",
    date: "2025",
    image: "/images/journal/j-05.png",
  },
  {
    id: "j-06",
    category: "Lifestyle",
    title: "Existir con atención",
    excerpt:
      "Creo que no hay nada más urgente que experimentar el mundo: conocer personas, conectar con la naturaleza, detenerse a leer el arte que adorna cada rincón del universo. Vivir sin prestar atención es el desperdicio más silencioso de todos.",
    date: "2026",
    image: "/images/journal/j-06.jpeg",
  },
  {
    id: "j-07",
    category: "Experiencias",
    title: "Vivimos de historias",
    excerpt:
      "Cada persona que conoces, cada momento que interrumpe la rutina, cada ser que llega a tu vida deja algo. Todo se convierte en recuerdo. Todo recuerdo, en historia. Al final somos exactamente lo que hemos vivido.",
    date: "2026",
    image: "/images/journal/j-07.jpeg",
  },
];

/** Categorías disponibles para filtros del Journal. */
export const journalCategories: JournalCategory[] = [
  "Lifestyle",
  "Música",
  "Fotografía",
  "Viajes",
  "Entrenamiento",
  "Reflexiones",
  "Experiencias",
];
