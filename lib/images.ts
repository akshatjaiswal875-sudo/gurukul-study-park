/**
 * Centralized Image Management Configuration for Gurukul Study Park.
 *
 * Combines authentic Gurukul Study Park photographs (/images/real/...)
 * with curated editorial photographs preserved in the Scrollytelling chapters
 * and Healthy Food sections.
 */

export interface HostelImageAsset {
  src: string;
  alt: string;
  caption: string;
  category:
    | "Our Building"
    | "Living Spaces"
    | "Study Area"
    | "Dining & Food"
    | "Outdoor Grounds"
    | "Sports & Activities"
    | "Hostel Trips"
    | "Happy Moments";
  isPlaceholder: boolean;
}

const SUPABASE_BASE = process.env.NEXT_PUBLIC_SUPABASE_IMAGES_BASE_URL?.replace(
  /\/$/,
  ""
);

export function resolveImageUrl(localPath: string): string {
  if (localPath.startsWith("http://") || localPath.startsWith("https://")) {
    return localPath;
  }
  if (SUPABASE_BASE && localPath.startsWith("/images/")) {
    return `${SUPABASE_BASE}${localPath.replace(/^\/images/, "")}`;
  }
  return localPath;
}

export const HOSTEL_IMAGES = {
  // Real Gurukul Study Park hero & storytelling photos
  heroCampus: {
    src: "/images/real/hero-campus-group.jpg",
    alt: "Gurukul Study Park students and hostel caretakers smiling together during an educational excursion",
    caption: "Together like one family — learning and growing side by side",
    category: "Happy Moments",
    isPlaceholder: false,
  },
  storyCare: {
    src: "/images/real/caretakers-family.jpg",
    alt: "Gurukul Study Park hostel caretakers warmly standing with students like a family",
    caption: "Mother-like care and personal guidance every day",
    category: "Happy Moments",
    isPlaceholder: false,
  },
  storyLearn: {
    src: "/images/real/school-science-model.jpg",
    alt: "Gurukul Study Park students demonstrating a science model at a school exhibition",
    caption: "Hands-on learning, curiosity, and confidence",
    category: "Study Area",
    isPlaceholder: false,
  },
  storyGrow: {
    src: "/images/real/birthday-smiles.jpg",
    alt: "Students smiling together during a hostel birthday celebration in the common lounge",
    caption: "Growing together with joyful friendships and celebrations",
    category: "Happy Moments",
    isPlaceholder: false,
  },
  aboutBuilding: {
    src: "/images/real/gurukul-group-outing.jpg",
    alt: "Gurukul Study Park hostel family and students together outdoors",
    caption: "Our caring hostel family from Gorakhpur",
    category: "Happy Moments",
    isPlaceholder: false,
  },
  aboutLiving: {
    src: "/images/real/hostel-lounge.jpg",
    alt: "Cozy common lounge space at Gurukul Study Park",
    caption: "Warm, welcoming common spaces designed like home",
    category: "Living Spaces",
    isPlaceholder: false,
  },
  aboutWarden: {
    src: "/images/real/caretakers-family.jpg",
    alt: "Gurukul Study Park hostel caretakers with students",
    caption: "Attentive supervision with the warmth of family",
    category: "Happy Moments",
    isPlaceholder: false,
  },

  // Chapter Section (Scrollytelling) — demo photos preserved as requested
  morningRoutine: {
    src: "/images/morning/morning-routine.jpg",
    alt: "Children starting their morning in a sunlit hostel courtyard",
    caption: "Fresh mornings and healthy daily habits",
    category: "Outdoor Grounds",
    isPlaceholder: true,
  },
  childrenStudying: {
    src: "/images/study/children-studying.jpg",
    alt: "Students reading and writing together in a calm study hall",
    caption: "Focused study hours in a supportive environment",
    category: "Study Area",
    isPlaceholder: true,
  },
  wardenDining: {
    src: "/images/dining/warden-dining.jpg",
    alt: "Caring hostel warden guiding children at mealtimes",
    caption: "Meals served with love and personal attention",
    category: "Dining & Food",
    isPlaceholder: true,
  },
  eveningSports: {
    src: "/images/sports/evening-sports.jpg",
    alt: "Children playing badminton and outdoor games in golden sunlight",
    caption: "Active evenings full of play and teamwork",
    category: "Sports & Activities",
    isPlaceholder: true,
  },

  // Healthy Food Section — demo photos preserved as requested
  healthyFood: {
    src: "/images/food/healthy-food.jpg",
    alt: "Wholesome Indian home-style meal with roti, dal, rice, and sabzi",
    caption: "Wholesome home-style Indian meals prepared fresh every day",
    category: "Dining & Food",
    isPlaceholder: true,
  },
  hygienicKitchen: {
    src: "/images/food/hygienic-kitchen.jpg",
    alt: "Clean, organized hostel kitchen preparation area",
    caption: "Clean, transparent kitchen and hygiene practices",
    category: "Dining & Food",
    isPlaceholder: true,
  },
  diningArea: {
    src: "/images/dining/dining-area.jpg",
    alt: "Clean family-style dining setup with freshly cooked Indian meals",
    caption: "Eating together like one big family",
    category: "Dining & Food",
    isPlaceholder: true,
  },

  // Learning, Activities & Living Spaces — real photos integrated
  schoolWindmill: {
    src: "/images/real/school-windmill.jpg",
    alt: "Gurukul Study Park students presenting their Wind Mill school science project",
    caption: "Creative science models and active school participation",
    category: "Study Area",
    isPlaceholder: false,
  },
  schoolPeriscope: {
    src: "/images/real/school-periscope.jpg",
    alt: "Students showcasing a handmade periscope science project at school",
    caption: "Curiosity and teamwork in school exhibitions",
    category: "Study Area",
    isPlaceholder: false,
  },
  birthdayCelebration: {
    src: "/images/real/birthday-celebration.jpg",
    alt: "Hostel birthday celebration with cake, snacks, and students smiling together",
    caption: "Birthday celebrations that make every child feel special",
    category: "Happy Moments",
    isPlaceholder: false,
  },
  tripStation: {
    src: "/images/real/trip-gorakhpur-station.jpg",
    alt: "Gurukul Study Park students and caretakers departing together from Gorakhpur Railway Station",
    caption: "Hostel trip departure from Gorakhpur Railway Station",
    category: "Hostel Trips",
    isPlaceholder: false,
  },
  tripTemple: {
    src: "/images/real/trip-temple-group.jpg",
    alt: "Students and hostel guardians together on an educational heritage trip",
    caption: "Shared educational excursions and memories",
    category: "Hostel Trips",
    isPlaceholder: false,
  },
  tripPillar: {
    src: "/images/real/trip-ashoka-pillar.jpg",
    alt: "Warden and students posing together during a heritage tour",
    caption: "Guided hostel outings with caring supervision",
    category: "Hostel Trips",
    isPlaceholder: false,
  },
  tripCheers: {
    src: "/images/real/trip-station-cheers.jpg",
    alt: "Students cheering together with luggage before their hostel trip",
    caption: "Excitement and friendships on hostel trips",
    category: "Hostel Trips",
    isPlaceholder: false,
  },
  terraceView: {
    src: "/images/building/terrace-view.jpg",
    alt: "Refreshing open terrace surroundings",
    caption: "Refreshing open terrace for fresh air and quiet moments",
    category: "Outdoor Grounds",
    isPlaceholder: true,
  },
  recreationRoom: {
    src: "/images/real/birthday-celebration.jpg",
    alt: "Common lounge birthday celebration and relaxation time with friends",
    caption: "Common room for celebrations, relaxation, and friendships",
    category: "Living Spaces",
    isPlaceholder: false,
  },
  celebrationMoments: {
    src: "/images/real/trip-gorakhpur-station.jpg",
    alt: "Gurukul Study Park students and guardians together at Gorakhpur Junction for a hostel trip",
    caption: "Educational trips and shared memories",
    category: "Hostel Trips",
    isPlaceholder: false,
  },

  // Facility mappings (preserving food/dining/kitchen demos; using real photos where appropriate)
  facilityLiving: {
    src: "/images/rooms/living-space.jpg",
    alt: "Clean, sunlit student hostel bedroom for comfortable everyday living",
    caption: "Comfortable Living",
    category: "Living Spaces",
    isPlaceholder: true,
  },
  facilityStudy: {
    src: "/images/study/study-room.jpg",
    alt: "Peaceful student study room with wooden desks and bookshelves",
    caption: "Dedicated Study Environment",
    category: "Study Area",
    isPlaceholder: true,
  },
  facilityFood: {
    src: "/images/food/healthy-food.jpg",
    alt: "Freshly cooked Indian thali meal with roti, dal, rice, and sabzi",
    caption: "Healthy & Hygienic Food",
    category: "Dining & Food",
    isPlaceholder: true,
  },
  facilityKitchen: {
    src: "/images/food/hygienic-kitchen.jpg",
    alt: "Clean kitchen counter for transparent hygienic food preparation",
    caption: "Transparent Food Preparation",
    category: "Dining & Food",
    isPlaceholder: true,
  },
  facilityDining: {
    src: "/images/dining/dining-area.jpg",
    alt: "Family-like dining setup with home-style Indian meals",
    caption: "Family-Like Dining",
    category: "Dining & Food",
    isPlaceholder: true,
  },
  facilityRecreation: {
    src: "/images/real/hostel-lounge.jpg",
    alt: "Common residential lounge at Gurukul Study Park",
    caption: "Recreation & Entertainment",
    category: "Living Spaces",
    isPlaceholder: false,
  },
  facilitySports: {
    src: "/images/sports/evening-sports.jpg",
    alt: "Children playing outdoor sports on a green campus ground",
    caption: "Sports & Outdoor Activities",
    category: "Sports & Activities",
    isPlaceholder: true,
  },
  facilityWifi: {
    src: "/images/real/school-windmill.jpg",
    alt: "Students presenting school science projects and educational activities",
    caption: "Strong Wi-Fi Connectivity",
    category: "Study Area",
    isPlaceholder: false,
  },
  facilityElectricity: {
    src: "/images/building/hostel-building.jpg",
    alt: "Well-lit residential hostel building with continuous electricity",
    caption: "24×7 Electricity",
    category: "Our Building",
    isPlaceholder: true,
  },
  facilityWater: {
    src: "/images/morning/morning-routine.jpg",
    alt: "Fresh morning hostel campus environment with reliable water availability",
    caption: "24×7 Water Supply",
    category: "Outdoor Grounds",
    isPlaceholder: true,
  },
  facilityTerrace: {
    src: "/images/building/terrace-view.jpg",
    alt: "Refreshing open terrace with greenery and open sky view",
    caption: "Beautiful Terrace View",
    category: "Outdoor Grounds",
    isPlaceholder: true,
  },
  facilitySecurity: {
    src: "/images/real/trip-temple-group.jpg",
    alt: "Supervised student group with hostel guardians",
    caption: "CCTV Security",
    category: "Our Building",
    isPlaceholder: false,
  },
  facilityWarden: {
    src: "/images/real/caretakers-family.jpg",
    alt: "Caring hostel caretakers supervising and guiding children warmly",
    caption: "Warden Supervision",
    category: "Happy Moments",
    isPlaceholder: false,
  },
  facilityGuidance: {
    src: "/images/real/school-science-model.jpg",
    alt: "Students presenting school projects with encouragement and mentoring",
    caption: "Guidance & Mentoring",
    category: "Study Area",
    isPlaceholder: false,
  },
} as const satisfies Record<string, HostelImageAsset>;

export type HostelImageKey = keyof typeof HOSTEL_IMAGES;

export const DEFAULT_GALLERY_ITEMS = [
  {
    title: "Together Like One Family",
    imageUrl: HOSTEL_IMAGES.storyCare.src,
    category: "Happy Moments",
    altText: HOSTEL_IMAGES.storyCare.alt,
    displayOrder: 1,
    isPublished: true,
  },
  {
    title: "Hostel Birthday Celebrations",
    imageUrl: HOSTEL_IMAGES.storyGrow.src,
    category: "Happy Moments",
    altText: HOSTEL_IMAGES.storyGrow.alt,
    displayOrder: 2,
    isPublished: true,
  },
  {
    title: "School Science Exhibition — Wind Mill",
    imageUrl: HOSTEL_IMAGES.schoolWindmill.src,
    category: "Study Area",
    altText: HOSTEL_IMAGES.schoolWindmill.alt,
    displayOrder: 3,
    isPublished: true,
  },
  {
    title: "Educational Heritage Excursion",
    imageUrl: HOSTEL_IMAGES.heroCampus.src,
    category: "Hostel Trips",
    altText: HOSTEL_IMAGES.heroCampus.alt,
    displayOrder: 4,
    isPublished: true,
  },
  {
    title: "Gorakhpur Junction Trip Departure",
    imageUrl: HOSTEL_IMAGES.tripStation.src,
    category: "Hostel Trips",
    altText: HOSTEL_IMAGES.tripStation.alt,
    displayOrder: 5,
    isPublished: true,
  },
  {
    title: "Fresh Home-Style Meals",
    imageUrl: HOSTEL_IMAGES.healthyFood.src,
    category: "Dining & Food",
    altText: HOSTEL_IMAGES.healthyFood.alt,
    displayOrder: 6,
    isPublished: true,
  },
  {
    title: "Cake & Samosa Birthday Party",
    imageUrl: HOSTEL_IMAGES.birthdayCelebration.src,
    category: "Happy Moments",
    altText: HOSTEL_IMAGES.birthdayCelebration.alt,
    displayOrder: 7,
    isPublished: true,
  },
  {
    title: "Student Science Model Showcase",
    imageUrl: HOSTEL_IMAGES.storyLearn.src,
    category: "Study Area",
    altText: HOSTEL_IMAGES.storyLearn.alt,
    displayOrder: 8,
    isPublished: true,
  },
  {
    title: "Warm Hostel Lounge",
    imageUrl: HOSTEL_IMAGES.aboutLiving.src,
    category: "Living Spaces",
    altText: HOSTEL_IMAGES.aboutLiving.alt,
    displayOrder: 9,
    isPublished: true,
  },
  {
    title: "Evening Badminton & Outdoor Play",
    imageUrl: HOSTEL_IMAGES.eveningSports.src,
    category: "Sports & Activities",
    altText: HOSTEL_IMAGES.eveningSports.alt,
    displayOrder: 10,
    isPublished: true,
  },
  {
    title: "Guided Heritage Tour",
    imageUrl: HOSTEL_IMAGES.tripPillar.src,
    category: "Hostel Trips",
    altText: HOSTEL_IMAGES.tripPillar.alt,
    displayOrder: 11,
    isPublished: true,
  },
  {
    title: "Joyful Trip Moments",
    imageUrl: HOSTEL_IMAGES.tripCheers.src,
    category: "Hostel Trips",
    altText: HOSTEL_IMAGES.tripCheers.alt,
    displayOrder: 12,
    isPublished: true,
  },
] as const;
