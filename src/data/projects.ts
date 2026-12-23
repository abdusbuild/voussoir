export type Category =
  | "Residential"
  | "Hospitality"
  | "Institutional"
  | "Commercial"
  | "Industrial"
  | "Interiors"
  | "Urban & Large-Scale"
  | "Green & Responsive";

export const categories: { key: Category; description: string; image: string }[] = [
  { key: "Residential", description: "Homes, villas, apartments, private residences", image: "/categories/residential.webp" },
  { key: "Hospitality", description: "Hotels, resorts, restaurants, guest experiences", image: "/categories/hospitality.webp" },
  { key: "Commercial", description: "Offices, retail, workplaces, mixed-use developments", image: "/categories/commercial.webp" },
  { key: "Institutional", description: "Educational, healthcare, cultural, public environments", image: "/categories/institutional.webp" },
  { key: "Industrial", description: "Factories, manufacturing facilities, breweries, distilleries", image: "/categories/industrial.webp" },
  { key: "Interiors", description: "Residential, hospitality, workplace, commercial interiors", image: "/categories/interiors.webp" },
  { key: "Urban & Large-Scale", description: "Townships, campuses, masterplanning, urban interventions", image: "/categories/urban-large-scale.webp" },
  { key: "Green & Responsive", description: "Climate-responsive architecture, sustainable strategies, green building integration", image: "/categories/green-responsive.webp" },
];

// URL form of a category, e.g. "Green & Responsive" → "green-responsive".
export function categorySlug(category: Category) {
  return category.toLowerCase().replace(/[^a-z]+/g, "-");
}

export type ProjectStatus = "Completed" | "Under construction" | "In design";

export type Project = {
  slug: string;
  title: string;
  client?: string;
  location: string;
  // Short place name for the /projects meta line; `location` stays the
  // full address shown on the detail page.
  city: string;
  completed: string;
  categories: Category[];
  // The one category shown on /projects cards. The full list is only on
  // the detail page.
  primaryCategory: Category;
  // Shown at the end of the /projects meta line unless "Completed".
  status?: ProjectStatus;
  // Position on /projects, ascending.
  order: number;
  summary: string;
  // Search-result and link-preview description, 140–160 characters.
  // Written from the summary; keep the two in step.
  description: string;
  // Optional long-form write-up for the detail page, one string per
  // paragraph. Paragraphs are set between the photographs in order. *Asterisks*
  // around a phrase are stripped on the page. Paragraphs
  // prefixed "TODO:" are drafts — shown in development only.
  narrative?: string[];
  // Optional detail-page facts — each row is left out when not set.
  area?: string;
  team?: string[];
  photographers?: string[];
  cover: string;
  gallery: string[];
  // Plans and concept boards in the gallery: photo number → the brightness
  // that lifts its paper to white, so it blends into the page (see Visual).
  // Darker paper needs a higher value; pure white is 1.
  drawings?: Record<number, number>;
  // One-sentence line shown under the project card.
  hook?: string;
};

// Images live in public/projects/<folder>/01.webp, 02.webp, … — the first is the cover.
function images(folder: string, count: number) {
  const gallery = Array.from(
    { length: count },
    (_, i) => `/projects/${folder}/${String(i + 1).padStart(2, "0")}.webp`,
  );
  return { cover: gallery[0], gallery };
}

export const projects: Project[] = [
  {
    slug: "meatzza-factory-processing-unit",
    title: "Meatzza Factory & Processing Unit",
    client: "Darshan Food Pvt Ltd",
    location: "Bawal, Haryana",
    city: "Bawal",
    completed: "2026",
    categories: ["Industrial"],
    primaryCategory: "Industrial",
    order: 3,
    summary:
      "A food processing plant for Darshan Food in Bawal, Haryana. A perforated jaali screens the stair tower, and there are planters on every floor.",
    description:
      "Meatzza Factory & Processing Unit in Bawal, Haryana: a food processing plant by Voussoir, with a perforated jaali stair tower and planters on every floor.",
    narrative: [
      "TODO: The street front is made of solid masonry blocks framed by brick-red fins, with the windows set well back from the face of the wall. A perforated jaali screens the stair tower and glows after dark.",
      "TODO: There are planters at each level, a planted forecourt, and trees along the service yard. This is a working factory, and the planting is there for the people who spend their shifts in it.",
    ],
    hook: "TODO: Solid masonry, a jaali stair tower and planters on every floor.",
    ...images("meatzza", 4),
    drawings: { 4: 1.06 },
  },
  {
    slug: "vana-residence",
    title: "Vana Residence",
    location: "GAIL Society, Noida, UP",
    city: "Noida",
    completed: "2026",
    categories: ["Residential", "Interiors", "Green & Responsive"],
    primaryCategory: "Residential",
    order: 1,
    summary:
      "A family house over several floors in GAIL Society, Noida. Climbers run the full height of the street front, and a planted pergola covers the roof.",
    description:
      "Vana Residence is a family house in Noida by Voussoir, built in stone and timber, with climbers up the full height of the street front and a roof garden.",
    narrative: [
      "TODO: The street front is stone cladding, timber louvres and deep balconies. One strip of it, running the full height of the house, is given over to climbers. On the roof there is a garden under a pergola.",
      "TODO: The sitting room, dining table and kitchen share one open floor. A marble wall marks the sitting area, and full-height glass puts the balcony planting right beside the table.",
      "TODO: The bedrooms keep to the same wood, stone and pale plaster. One has a window seat built into a deep reveal; the child's room has a painted wall. The bathrooms are lined in veined marble.",
    ],
    hook: "TODO: A family house with climbers up the front and a garden on the roof.",
    ...images("vana", 18),
    drawings: { 18: 1.03 },
  },
  {
    slug: "farmhouse-greater-noida",
    title: "Farmhouse",
    location: "Greater Noida, UP",
    city: "Greater Noida",
    completed: "2025",
    categories: ["Residential"],
    primaryCategory: "Residential",
    order: 5,
    summary:
      "A five-bedroom farmhouse in Greater Noida, planned as three wings around a courtyard and pool.",
    description:
      "A five-bedroom farmhouse in Greater Noida by Voussoir, planned as three wings around a courtyard and pool, with a double-height living room and verandah.",
    narrative: [
      "TODO: The plan is a U. Living and dining fill one wing and look straight across the pool to the verandah, the kitchen and two bedrooms on the far side. A double-height entrance hall joins the two.",
      "TODO: Three more bedrooms are upstairs, reached by a walkway that looks down into the courtyard. The living room rises through both floors, with a spiral stair at one end.",
      "TODO: The site photographs were taken while the walls and roof frame were going up.",
    ],
    hook: "TODO: Three wings around a courtyard and a pool.",
    ...images("farmhouse", 10),
    drawings: { 5: 1.14, 10: 1.08 },
  },
  {
    slug: "escon-office",
    title: "Escon Office",
    location: "Noida, UP",
    city: "Noida",
    completed: "2024",
    categories: ["Commercial", "Interiors"],
    primaryCategory: "Commercial",
    order: 4,
    summary:
      "A 3,200 sq ft office in Noida with 22 workstations, planned around a curved reception under a ribbon ceiling.",
    description:
      "Escon Office is a 3,200 sq ft workplace interior in Noida by Voussoir, with 22 workstations planned around a curved reception and a terrazzo-clad desk.",
    narrative: [
      "TODO: You come in under a ribbon ceiling that winds across the reception. The desk below it is clad in brick-red terrazzo, and the seating follows the curve of the room, with planters in between.",
      "TODO: The conference room has full-height glass on one side and looks out over the city.",
      "TODO: The workstations are at the far end, next to the conference room. The MD's office, two smaller offices, a private lounge and the pantry are arranged around the reception.",
    ],
    hook: "TODO: A 3,200 sq ft office planned around its reception.",
    ...images("escon", 5),
    area: "3,200 sq ft",
    drawings: { 5: 1 },
  },
  {
    slug: "panache-villa",
    title: "Panache Villa",
    location: "Escon Villas, Greater Noida, UP",
    city: "Greater Noida",
    completed: "2026",
    categories: ["Residential", "Interiors"],
    primaryCategory: "Residential",
    order: 2,
    summary:
      "A house in Escon Villas, Greater Noida, with arched niches, sculpted wall panels and a garden court.",
    description:
      "Panache Villa is a house in Escon Villas, Greater Noida, by Voussoir, finished in stone, wood and brass, with arched niches, sculpted walls and a garden court.",
    narrative: [
      "TODO: Tall stone fins line the front of the house. Inside, most of the lines are curved: the niches are arched, the wall panels are rounded, and coves run around the ceilings.",
      "TODO: The living and dining rooms share a large marble wall with brass inlay. Each bedroom has its own headboard wall, one in sculpted leaf panels, another in fluted upholstery. The colours stay pale throughout.",
      "TODO: Outside there is a small meditation garden, a bar under a timber pergola, and a spa on the terrace. The photographs at the end were taken on site; the images before them are renders.",
    ],
    hook: "TODO: A villa of arches and curved walls, shown in renders and on site.",
    ...images("panache", 19),
    drawings: { 19: 1.08 },
  },
  {
    slug: "serene-residence",
    title: "Serene Residence",
    location: "Private Residence, Greater Noida",
    city: "Greater Noida",
    completed: "2024",
    categories: ["Interiors", "Residential"],
    primaryCategory: "Interiors",
    order: 6,
    summary:
      "An apartment in Greater Noida with pale panelled walls and a glass and brass screen between the living and dining rooms.",
    description:
      "Serene Residence is an apartment interior in Greater Noida by Voussoir, with pale panelled walls and a glass and brass screen between living and dining.",
    narrative: [
      "TODO: The living room is kept pale so that it holds the daylight. The walls are panelled, the ceiling is stepped, and the lights are plain ring pendants.",
      "TODO: A textured glass and brass screen stands between living and dining. It separates the rooms and still lets light through. The bedroom is warmer, with timber slats behind the bed and a wood floor.",
    ],
    hook: "TODO: A pale, quiet apartment with a glass and brass screen between living and dining.",
    ...images("serene", 4),
  },
  {
    slug: "aria-vista",
    title: "Aria Vista",
    location: "Private Residence, Noida",
    city: "Noida",
    completed: "2024",
    categories: ["Residential", "Interiors"],
    primaryCategory: "Residential",
    order: 7,
    summary:
      "A three-bedroom apartment in Noida, planned around daylight and ventilation and finished in light, neutral colours.",
    description:
      "Aria Vista is a three-bedroom apartment in Noida by Voussoir, planned around daylight and ventilation, with light panelling, brass trim and arched details.",
    narrative: [
      "TODO: The living room has light panelling with brass trim, and a botanical mural set inside an arch.",
      "TODO: No two bedrooms are alike. One is blush pink, with a round textured wall behind the bed and an arched reading nook. The child's room has a climbing wall and arched storage.",
      "TODO: The kitchen is in timber. The furnished plan is the last image.",
    ],
    hook: "TODO: A three-bedroom apartment planned around daylight and ventilation.",
    ...images("aria-vista", 6),
    drawings: { 6: 1.07 },
  },
  {
    slug: "the-alcove",
    title: "The Alcove",
    location: "Private Residence, Greater Noida",
    city: "Greater Noida",
    completed: "2025",
    categories: ["Residential", "Interiors"],
    primaryCategory: "Residential",
    order: 8,
    summary:
      "A home in Greater Noida with one large room for living and dining, detailed with arched niches and fluted panelling.",
    description:
      "The Alcove is a home in Greater Noida by Voussoir, with one large living and dining room, marble-clad walls, arched niches and fluted panelling throughout.",
    narrative: [
      "TODO: Living and dining share one large room, with marble on the walls and a crystal chandelier under a stepped ceiling.",
      "TODO: Long walls can look blank in a room this size. Arched niches, fluted panels and brass-trimmed recesses break them up.",
      "TODO: The bedrooms are plainer. One has a botanical mural inside an arched headboard. In the other, the bed floats against a panelled wall.",
    ],
    hook: "TODO: One large living and dining room, with arched niches and fluted panels.",
    ...images("the-alcove", 6),
  },
  {
    slug: "vijayvargiya-residence",
    title: "Vijayvargiya Residence",
    location: "Byvara, Madhya Pradesh",
    city: "Byvara",
    completed: "2001",
    categories: ["Residential"],
    primaryCategory: "Residential",
    order: 9,
    summary:
      "A courtyard house in Byvara, Madhya Pradesh, completed in 2001. It is the earliest project shown here.",
    description:
      "Vijayvargiya Residence is a courtyard house in Byvara, Madhya Pradesh, completed in 2001, with red plaster bands, a timber pergola and a cylindrical tower.",
    narrative: [
      "TODO: The rooms are arranged around a planted courtyard, which brings light and air into the middle of the house. Living and dining are at the front by the entrance, with the kitchen and bedrooms further in.",
      "TODO: Red bands run around both floors. A timber pergola shades the upper terrace, a cylindrical tower stands behind it, and the boundary wall dips in curves along the street.",
    ],
    hook: "TODO: A courtyard house from 2001, the earliest project shown here.",
    ...images("vijayvargiya", 2),
    drawings: { 2: 1 },
  },
];

// Homepage "Selected Work" order (max 9). The first card is full width;
// see ProjectGrid for the row pattern.
export const featuredSlugs = [
  "vana-residence",
  "panache-villa",
  "farmhouse-greater-noida",
  "meatzza-factory-processing-unit",
  "escon-office",
  "serene-residence",
  "aria-vista",
  "the-alcove",
  "vijayvargiya-residence",
];
