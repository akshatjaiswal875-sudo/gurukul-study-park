/**
 * Centralized Image & Media Management Configuration for Gurukul Study Park.
 *
 * Combines authentic Gurukul Study Park photos & videos (/images/real/..., /videos/...)
 * with curated editorial photographs preserved in the Scrollytelling chapters
 * and Healthy Food sections.
 */

export interface HostelImageAsset {
  src: string;
  alt: string;
  caption: string;
  category: string;
  isPlaceholder: boolean;
}

export interface GalleryMediaItem {
  id: string;
  title: string;
  mediaUrl: string;
  mediaType: "image" | "video";
  folder:
    | "Gurukul Family"
    | "School & Projects"
    | "Celebrations & Lounge"
    | "Hostel Trips"
    | "Campus & Dining";
  altText: string;
  displayOrder: number;
  isHighlight?: boolean;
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
  // Real Gurukul Study Park Hero & Emotional Intro / About photos
  heroCampus: {
    src: "/images/real/hero-excursion-group.jpg",
    alt: "Gurukul Study Park students and hostel caretakers smiling together",
    caption: "Together like one family — learning and growing side by side",
    category: "Gurukul Family",
    isPlaceholder: false,
  },
  storyCare: {
    src: "/images/real/family-caretakers-group.jpg",
    alt: "Gurukul Study Park hostel caretakers standing warmly with students",
    caption: "Mother-like care and personal guidance every day",
    category: "Gurukul Family",
    isPlaceholder: false,
  },
  storyLearn: {
    src: "/images/facilities/school-project-4x3.jpg",
    alt: "Gurukul Study Park students presenting their project at school",
    caption: "Hands-on learning, curiosity, and confidence",
    category: "School & Projects",
    isPlaceholder: false,
  },
  storyGrow: {
    src: "/images/real/birthday-smiles.jpg",
    alt: "Students celebrating a hostel birthday together in the common lounge",
    caption: "Growing together with joyful friendships and celebrations",
    category: "Celebrations & Lounge",
    isPlaceholder: false,
  },
  aboutBuilding: {
    src: "/images/real/family-buddha-group.jpg",
    alt: "Gurukul Study Park hostel family and students together outdoors",
    caption: "Our caring hostel family from Gorakhpur",
    category: "Gurukul Family",
    isPlaceholder: false,
  },
  aboutLiving: {
    src: "/images/facilities/lounge-4x3.jpg",
    alt: "Students relaxing and celebrating together in the Gurukul hostel lounge",
    caption: "Warm common lounge where children feel at home",
    category: "Celebrations & Lounge",
    isPlaceholder: false,
  },
  aboutWarden: {
    src: "/images/real/family-caretakers-group.jpg",
    alt: "Gurukul Study Park hostel caretakers with students",
    caption: "Attentive supervision with the warmth of family",
    category: "Gurukul Family",
    isPlaceholder: false,
  },

  // Chapter Section (Scrollytelling) — demo photos preserved as requested
  morningRoutine: {
    src: "/images/morning/morning-routine.jpg",
    alt: "Children starting their morning in a sunlit hostel courtyard",
    caption: "Fresh mornings and healthy daily habits",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  childrenStudying: {
    src: "/images/study/children-studying.jpg",
    alt: "Students reading and writing together in a calm study hall",
    caption: "Focused study hours in a supportive environment",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  wardenDining: {
    src: "/images/dining/warden-dining.jpg",
    alt: "Caring hostel warden guiding children at mealtimes",
    caption: "Meals served with love and personal attention",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  eveningSports: {
    src: "/images/sports/evening-sports.jpg",
    alt: "Children playing badminton and outdoor games in golden sunlight",
    caption: "Active evenings full of play and teamwork",
    category: "Campus & Dining",
    isPlaceholder: true,
  },

  // Healthy Food Section — demo photos preserved as requested
  healthyFood: {
    src: "/images/food/healthy-food.jpg",
    alt: "Wholesome Indian home-style meal with roti, dal, rice, and sabzi",
    caption: "Wholesome home-style Indian meals prepared fresh every day",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  hygienicKitchen: {
    src: "/images/food/hygienic-kitchen.jpg",
    alt: "Clean, organized hostel kitchen preparation area",
    caption: "Clean, transparent kitchen and hygiene practices",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  diningArea: {
    src: "/images/dining/dining-area.jpg",
    alt: "Clean family-style dining setup with freshly cooked Indian meals",
    caption: "Eating together like one big family",
    category: "Campus & Dining",
    isPlaceholder: true,
  },

  // Learning & Activities
  schoolWindmill: {
    src: "/images/facilities/school-windmill-3x4.jpg",
    alt: "Gurukul Study Park students presenting their Wind Mill school science project",
    caption: "Creative science models and active school participation",
    category: "School & Projects",
    isPlaceholder: false,
  },
  schoolHindiModel: {
    src: "/images/facilities/school-hindi-3x4.jpg",
    alt: "Students presenting their creative classroom project model at school",
    caption: "Curiosity and confidence in school exhibitions",
    category: "School & Projects",
    isPlaceholder: false,
  },
  birthdayCelebration: {
    src: "/images/real/birthday-celebration.jpg",
    alt: "Hostel birthday celebration with cake, snacks, and students smiling together",
    caption: "Birthday celebrations that make every child feel special",
    category: "Celebrations & Lounge",
    isPlaceholder: false,
  },
  terraceView: {
    src: "/images/building/terrace-view.jpg",
    alt: "Refreshing open terrace surroundings",
    caption: "Refreshing open terrace for fresh air and quiet moments",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  recreationRoom: {
    src: "/images/facilities/recreation-16x10.jpg",
    alt: "Students relaxing and celebrating together on the sofa in the hostel lounge",
    caption: "Common lounge for celebrations, relaxation, and friendships",
    category: "Celebrations & Lounge",
    isPlaceholder: false,
  },
  celebrationMoments: {
    src: "/images/real/trip-gorakhpur-station.jpg",
    alt: "Gurukul Study Park students and guardians departing from Gorakhpur Railway Station",
    caption: "Educational trips and shared memories",
    category: "Hostel Trips",
    isPlaceholder: false,
  },

  // Facility mappings — every single card properly matched & aspect-cropped (16:10)
  facilityLiving: {
    src: "/images/rooms/living-space.jpg",
    alt: "Clean, sunlit student hostel bedroom for comfortable everyday living",
    caption: "Comfortable Living",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  facilityStudy: {
    src: "/images/study/study-room.jpg",
    alt: "Peaceful student study room with wooden desks and bookshelves",
    caption: "Dedicated Study Environment",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  facilityFood: {
    src: "/images/food/healthy-food.jpg",
    alt: "Freshly cooked Indian thali meal with roti, dal, rice, and sabzi",
    caption: "Healthy & Hygienic Food",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  facilityKitchen: {
    src: "/images/food/hygienic-kitchen.jpg",
    alt: "Clean kitchen counter for transparent hygienic food preparation",
    caption: "Transparent Food Preparation",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  facilityDining: {
    src: "/images/dining/dining-area.jpg",
    alt: "Family-like dining setup with home-style Indian meals",
    caption: "Family-Like Dining",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  facilityRecreation: {
    src: "/images/facilities/recreation-16x10.jpg",
    alt: "Students relaxing together in the hostel common lounge",
    caption: "Recreation & Entertainment",
    category: "Celebrations & Lounge",
    isPlaceholder: false,
  },
  facilitySports: {
    src: "/images/sports/evening-sports.jpg",
    alt: "Children playing outdoor sports on a green campus ground",
    caption: "Sports & Outdoor Activities",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  facilityWifi: {
    src: "/images/study/children-studying.jpg",
    alt: "Students studying with learning resources and educational connectivity",
    caption: "Strong Wi-Fi Connectivity",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  facilityElectricity: {
    src: "/images/building/hostel-building.jpg",
    alt: "Well-lit residential hostel building with continuous electricity",
    caption: "24×7 Electricity",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  facilityWater: {
    src: "/images/morning/morning-routine.jpg",
    alt: "Fresh morning hostel campus environment with reliable water availability",
    caption: "24×7 Water Supply",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  facilityTerrace: {
    src: "/images/building/terrace-view.jpg",
    alt: "Refreshing open terrace with greenery and open sky view",
    caption: "Beautiful Terrace View",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  facilitySecurity: {
    src: "/images/hero/hero-campus.jpg",
    alt: "Secure residential campus courtyard with monitored common areas",
    caption: "CCTV Security",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
  facilityWarden: {
    src: "/images/facilities/warden-16x10.jpg",
    alt: "Caring hostel wardens and guardians warmly standing with students",
    caption: "Warden Supervision",
    category: "Gurukul Family",
    isPlaceholder: false,
  },
  facilityGuidance: {
    src: "/images/about/warden-care.jpg",
    alt: "Caring mentor guiding and encouraging students in a warm study space",
    caption: "Guidance & Mentoring",
    category: "Campus & Dining",
    isPlaceholder: true,
  },
} as const satisfies Record<string, HostelImageAsset>;

export type HostelImageKey = keyof typeof HOSTEL_IMAGES;

/**
 * Complete folder-organized gallery items covering EVERY unique photo and video
 * from s:\hero, s:\school, s:\birthday, and s:\Trip, plus campus highlights.
 */
export const FULL_GALLERY_MEDIA: GalleryMediaItem[] = [
  // --- Folder: Gurukul Family (s:\hero) ---
  {
    id: "fam-1",
    title: "Caretakers & Students — One Family",
    mediaUrl: "/images/real/family-caretakers-group.jpg",
    mediaType: "image",
    folder: "Gurukul Family",
    altText: "Hostel caretakers standing warmly with Gurukul Study Park students",
    displayOrder: 1,
    isHighlight: true,
  },
  {
    id: "fam-2",
    title: "Gurukul Excursion Group",
    mediaUrl: "/images/real/hero-excursion-group.jpg",
    mediaType: "image",
    folder: "Gurukul Family",
    altText: "Gurukul Study Park students and caretakers seated together on an outing",
    displayOrder: 2,
    isHighlight: true,
  },
  {
    id: "fam-3",
    title: "Together at Heritage Grounds",
    mediaUrl: "/images/real/family-buddha-group.jpg",
    mediaType: "image",
    folder: "Gurukul Family",
    altText: "Full hostel family and students smiling together outdoors",
    displayOrder: 3,
  },
  {
    id: "fam-4",
    title: "Caring Bond & Affection",
    mediaUrl: "/images/real/family-warden-hug.jpg",
    mediaType: "image",
    folder: "Gurukul Family",
    altText: "Hostel guardian warmly hugging a young student",
    displayOrder: 4,
  },
  {
    id: "fam-5",
    title: "Students Together Outdoors",
    mediaUrl: "/images/real/family-statue-group.jpg",
    mediaType: "image",
    folder: "Gurukul Family",
    altText: "Gurukul Study Park students and guardians standing together outdoors",
    displayOrder: 5,
  },

  // --- Folder: School & Projects (s:\school) ---
  {
    id: "sch-1",
    title: "Wind Mill Science Project",
    mediaUrl: "/images/real/school-windmill.jpg",
    mediaType: "image",
    folder: "School & Projects",
    altText: "Students presenting their Wind Mill model at school exhibition",
    displayOrder: 6,
    isHighlight: true,
  },
  {
    id: "sch-2",
    title: "Architectural Model Showcase",
    mediaUrl: "/images/real/school-science-model.jpg",
    mediaType: "image",
    folder: "School & Projects",
    altText: "Students demonstrating a handmade architectural model at school",
    displayOrder: 7,
    isHighlight: true,
  },
  {
    id: "sch-3",
    title: "Hindi Grammar Craft Display",
    mediaUrl: "/images/real/school-hindi-model.jpg",
    mediaType: "image",
    folder: "School & Projects",
    altText: "Student showcasing a creative Hindi project model at school",
    displayOrder: 8,
  },
  {
    id: "sch-4",
    title: "Periscope Science Project",
    mediaUrl: "/images/real/school-periscope-1.jpg",
    mediaType: "image",
    folder: "School & Projects",
    altText: "Students presenting a handmade periscope project",
    displayOrder: 9,
  },
  {
    id: "sch-5",
    title: "School Exhibition Team",
    mediaUrl: "/images/real/school-periscope-2.jpg",
    mediaType: "image",
    folder: "School & Projects",
    altText: "Students standing proudly beside their science project table",
    displayOrder: 10,
  },

  // --- Folder: Celebrations & Lounge (s:\birthday) ---
  {
    id: "bday-1",
    title: "Birthday Smiles in the Lounge",
    mediaUrl: "/images/real/birthday-smiles.jpg",
    mediaType: "image",
    folder: "Celebrations & Lounge",
    altText: "Students smiling together with birthday cake in the hostel lounge",
    displayOrder: 11,
    isHighlight: true,
  },
  {
    id: "bday-2",
    title: "Cake & Samosa Celebration",
    mediaUrl: "/images/real/birthday-celebration.jpg",
    mediaType: "image",
    folder: "Celebrations & Lounge",
    altText: "Friends celebrating a hostel birthday with cake and snacks",
    displayOrder: 12,
    isHighlight: true,
  },
  {
    id: "bday-3",
    title: "Hostel Birthday Party Video",
    mediaUrl: "/videos/birthday/birthday-celebration.mp4",
    mediaType: "video",
    folder: "Celebrations & Lounge",
    altText: "Video clip from a cheerful birthday celebration at Gurukul Study Park",
    displayOrder: 13,
  },
  {
    id: "bday-4",
    title: "Birthday Trio Together",
    mediaUrl: "/images/real/birthday-cake-trio.jpg",
    mediaType: "image",
    folder: "Celebrations & Lounge",
    altText: "Three friends sharing cake and laughter in the hostel lounge",
    displayOrder: 14,
  },
  {
    id: "bday-5",
    title: "Relaxing in the Living Lounge",
    mediaUrl: "/images/real/birthday-lounge-portrait.jpg",
    mediaType: "image",
    folder: "Celebrations & Lounge",
    altText: "Student standing in the neatly decorated hostel living lounge",
    displayOrder: 15,
  },
  {
    id: "bday-6",
    title: "Common Room Moments",
    mediaUrl: "/images/real/birthday-lounge-friends.jpg",
    mediaType: "image",
    folder: "Celebrations & Lounge",
    altText: "Student in the warm hostel common lounge",
    displayOrder: 16,
  },
  {
    id: "bday-7",
    title: "Warm Hostel Interiors",
    mediaUrl: "/images/real/birthday-living-room.jpg",
    mediaType: "image",
    folder: "Celebrations & Lounge",
    altText: "Hostel common area with seating and warm lighting",
    displayOrder: 17,
  },

  // --- Folder: Hostel Trips (s:\Trip) ---
  {
    id: "trip-1",
    title: "Gorakhpur Railway Station Departure",
    mediaUrl: "/images/real/trip-gorakhpur-station.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Gurukul Study Park students and caretakers at Gorakhpur Railway Station",
    displayOrder: 18,
    isHighlight: true,
  },
  {
    id: "trip-2",
    title: "Excitement Before the Journey",
    mediaUrl: "/images/real/trip-station-cheers.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Students cheering together with luggage at Gorakhpur station",
    displayOrder: 19,
    isHighlight: true,
  },
  {
    id: "trip-3",
    title: "Temple Courtyard Group",
    mediaUrl: "/images/real/trip-temple-courtyard.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Students and guardians gathered at the heritage temple courtyard",
    displayOrder: 20,
  },
  {
    id: "trip-4",
    title: "Heritage Ashoka Pillar Visit",
    mediaUrl: "/images/real/trip-ashoka-pillar.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Hostel warden and students posing near the Ashoka Lion Capital",
    displayOrder: 21,
    isHighlight: true,
  },
  {
    id: "trip-5",
    title: "Hostel Trip Video — Moments 1",
    mediaUrl: "/videos/trip/trip-moments-1.mp4",
    mediaType: "video",
    folder: "Hostel Trips",
    altText: "Video memory from the Gurukul Study Park student excursion",
    displayOrder: 22,
  },
  {
    id: "trip-6",
    title: "Hostel Trip Video — Moments 2",
    mediaUrl: "/videos/trip/trip-moments-2.mp4",
    mediaType: "video",
    folder: "Hostel Trips",
    altText: "Students enjoying their educational excursion together",
    displayOrder: 23,
  },
  {
    id: "trip-7",
    title: "Hostel Trip Video — Moments 3",
    mediaUrl: "/videos/trip/trip-moments-3.mp4",
    mediaType: "video",
    folder: "Hostel Trips",
    altText: "Short clip from the Gurukul Study Park hostel trip",
    displayOrder: 24,
  },
  {
    id: "trip-8",
    title: "Hostel Trip Video — Moments 4",
    mediaUrl: "/videos/trip/trip-moments-4.mp4",
    mediaType: "video",
    folder: "Hostel Trips",
    altText: "Group excursion video clip with students and guardians",
    displayOrder: 25,
  },
  {
    id: "trip-9",
    title: "Hostel Trip Video — Moments 5",
    mediaUrl: "/videos/trip/trip-moments-5.mp4",
    mediaType: "video",
    folder: "Hostel Trips",
    altText: "Highlights from the Gurukul Study Park educational tour",
    displayOrder: 26,
  },
  {
    id: "trip-10",
    title: "Station Arrival Smiles",
    mediaUrl: "/images/real/trip-station-arrival.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Students and warden arriving together at Gorakhpur Junction",
    displayOrder: 27,
  },
  {
    id: "trip-11",
    title: "Buddhist Temple Excursion",
    mediaUrl: "/images/real/trip-temple-smile.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Students seated with guardians outside a heritage temple",
    displayOrder: 28,
  },
  {
    id: "trip-12",
    title: "Temple Steps Group Photo",
    mediaUrl: "/images/real/trip-temple-steps.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Group portrait on the heritage temple courtyard steps",
    displayOrder: 29,
  },
  {
    id: "trip-13",
    title: "Friends by the Lion Pillar",
    mediaUrl: "/images/real/trip-lion-pillar-boys.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Four students standing together beside the Lion Capital sculpture",
    displayOrder: 30,
  },
  {
    id: "trip-14",
    title: "Sarnath Museum Visit",
    mediaUrl: "/images/real/trip-museum-trio-1.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Three young students exploring the museum gallery",
    displayOrder: 31,
  },
  {
    id: "trip-15",
    title: "Discovering Indian Heritage",
    mediaUrl: "/images/real/trip-museum-trio-2.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Students posing beside historic stone sculptures in the museum",
    displayOrder: 32,
  },
  {
    id: "trip-16",
    title: "Ancient Carved Wheel Exhibit",
    mediaUrl: "/images/real/trip-museum-wheel.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Students learning beside a large carved stone wheel exhibit",
    displayOrder: 33,
  },
  {
    id: "trip-17",
    title: "Museum Lion Capital Gallery",
    mediaUrl: "/images/real/trip-museum-pillar.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Historic Ashoka Lion Capital inside the museum",
    displayOrder: 34,
  },
  {
    id: "trip-18",
    title: "Park Statue Excursion",
    mediaUrl: "/images/real/trip-buddha-trio.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Three students smiling in front of the monumental statue",
    displayOrder: 35,
  },
  {
    id: "trip-19",
    title: "Rainy Riverfront Walk",
    mediaUrl: "/images/real/trip-riverfront-rain.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Students enjoying a scenic riverfront walk during the trip",
    displayOrder: 36,
  },
  {
    id: "trip-20",
    title: "Stone Wall Group Memory",
    mediaUrl: "/images/real/trip-stone-wall-trio.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Three friends posing beside a stone wall during the excursion",
    displayOrder: 37,
  },
  {
    id: "trip-21",
    title: "Playful Moments on Trip",
    mediaUrl: "/images/real/trip-warden-hug-boys.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Hostel guardian sharing a joyful laugh with students",
    displayOrder: 38,
  },
  {
    id: "trip-22",
    title: "Sharing a Warm Hug",
    mediaUrl: "/images/real/trip-rainy-walk.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Caretaker hugging a student warmly during the trip",
    displayOrder: 39,
  },
  {
    id: "trip-23",
    title: "Meal Stop Friends",
    mediaUrl: "/images/real/trip-cafe-friends-1.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Friends relaxing together at a meal stop during the journey",
    displayOrder: 40,
  },
  {
    id: "trip-24",
    title: "Journey Refreshments",
    mediaUrl: "/images/real/trip-cafe-friends-2.jpg",
    mediaType: "image",
    folder: "Hostel Trips",
    altText: "Students enjoying refreshments together during the excursion",
    displayOrder: 41,
  },

  // --- Folder: Campus & Dining (Demo Spaces preserved) ---
  {
    id: "camp-1",
    title: "Fresh Home-Style Meals",
    mediaUrl: "/images/food/healthy-food.jpg",
    mediaType: "image",
    folder: "Campus & Dining",
    altText: "Wholesome Indian home-style thali with roti, dal, rice, and sabzi",
    displayOrder: 42,
    isHighlight: true,
  },
  {
    id: "camp-2",
    title: "Evening Badminton & Outdoor Play",
    mediaUrl: "/images/sports/evening-sports.jpg",
    mediaType: "image",
    folder: "Campus & Dining",
    altText: "Children playing badminton and outdoor games in golden sunlight",
    displayOrder: 43,
    isHighlight: true,
  },
  {
    id: "camp-3",
    title: "Peaceful Study Room",
    mediaUrl: "/images/study/study-room.jpg",
    mediaType: "image",
    folder: "Campus & Dining",
    altText: "Quiet, bright study room with wooden desks and bookshelves",
    displayOrder: 44,
    isHighlight: true,
  },
  {
    id: "camp-4",
    title: "Comfortable Student Living Space",
    mediaUrl: "/images/rooms/living-space.jpg",
    mediaType: "image",
    folder: "Campus & Dining",
    altText: "Clean, sunlit student hostel bedroom",
    displayOrder: 45,
  },
  {
    id: "camp-5",
    title: "Hygienic Kitchen Standards",
    mediaUrl: "/images/food/hygienic-kitchen.jpg",
    mediaType: "image",
    folder: "Campus & Dining",
    altText: "Clean and organized meal preparation area",
    displayOrder: 46,
  },
  {
    id: "camp-6",
    title: "Welcoming Campus Courtyard",
    mediaUrl: "/images/hero/hero-campus.jpg",
    mediaType: "image",
    folder: "Campus & Dining",
    altText: "Sunlit hostel building and green courtyard",
    displayOrder: 47,
  },
];

export const DEFAULT_GALLERY_ITEMS = FULL_GALLERY_MEDIA.filter(
  (item) => item.mediaType === "image"
).map((item) => ({
  title: item.title,
  imageUrl: item.mediaUrl,
  category: item.folder,
  altText: item.altText,
  displayOrder: item.displayOrder,
  isPublished: true,
}));
