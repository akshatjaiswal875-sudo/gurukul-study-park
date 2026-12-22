/**
 * Centralized Image Management Configuration for Gurukul Study Park.
 *
 * Replace the placeholder files in /public/images/... or update URLs here
 * (or set NEXT_PUBLIC_SUPABASE_IMAGES_BASE_URL) when authentic hostel photos
 * are supplied by the owner.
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
  heroCampus: {
    src: "/images/hero/hero-campus.jpg",
    alt: "Placeholder view of Gurukul Study Park residential hostel campus surrounded by greenery in morning light",
    caption: "A welcoming residential campus surrounded by calm greenery",
    category: "Our Building",
    isPlaceholder: true,
  },
  storyCare: {
    src: "/images/about/warden-care.jpg",
    alt: "Placeholder photo of caring hostel warden guiding young students warmly",
    caption: "Mother-like care and personal guidance every day",
    category: "Happy Moments",
    isPlaceholder: true,
  },
  storyLearn: {
    src: "/images/study/study-room.jpg",
    alt: "Placeholder photo of students studying quietly in a bright study room",
    caption: "Peaceful study hours built around focus and curiosity",
    category: "Study Area",
    isPlaceholder: true,
  },
  storyGrow: {
    src: "/images/activities/happy-friends.jpg",
    alt: "Placeholder photo of cheerful school friends walking together in the hostel garden",
    caption: "Growing together with joyful friendships",
    category: "Happy Moments",
    isPlaceholder: true,
  },
  aboutBuilding: {
    src: "/images/building/hostel-building.jpg",
    alt: "Placeholder photo of a warm residential hostel building with balcony and garden",
    caption: "Our safe, sunlit home in Sainik Kunj, Gorakhpur",
    category: "Our Building",
    isPlaceholder: true,
  },
  aboutLiving: {
    src: "/images/rooms/living-space.jpg",
    alt: "Placeholder photo of clean and tidy student hostel living quarters",
    caption: "Bright, tidy rooms designed for comfortable everyday living",
    category: "Living Spaces",
    isPlaceholder: true,
  },
  aboutWarden: {
    src: "/images/about/warden-care.jpg",
    alt: "Placeholder photo of hostel warden speaking affectionately with students",
    caption: "Attentive warden supervision with the warmth of family",
    category: "Happy Moments",
    isPlaceholder: true,
  },
  morningRoutine: {
    src: "/images/morning/morning-routine.jpg",
    alt: "Placeholder photo of children starting their morning in a sunlit hostel courtyard",
    caption: "Fresh mornings and healthy daily habits",
    category: "Outdoor Grounds",
    isPlaceholder: true,
  },
  childrenStudying: {
    src: "/images/study/children-studying.jpg",
    alt: "Placeholder photo of students reading and writing together in study hall",
    caption: "Focused study hours in a supportive environment",
    category: "Study Area",
    isPlaceholder: true,
  },
  wardenDining: {
    src: "/images/dining/warden-dining.jpg",
    alt: "Placeholder photo of warden serving freshly cooked meals to children at the dining table",
    caption: "Meals served with love and personal attention",
    category: "Dining & Food",
    isPlaceholder: true,
  },
  eveningSports: {
    src: "/images/sports/evening-sports.jpg",
    alt: "Placeholder photo of children playing badminton and outdoor games in golden sunlight",
    caption: "Active evenings full of play and teamwork",
    category: "Sports & Activities",
    isPlaceholder: true,
  },
  healthyFood: {
    src: "/images/food/healthy-food.jpg",
    alt: "Placeholder photo of wholesome Indian home-style meal with roti, dal, rice, and sabzi",
    caption: "Wholesome home-style Indian meals prepared fresh every day",
    category: "Dining & Food",
    isPlaceholder: true,
  },
  hygienicKitchen: {
    src: "/images/food/hygienic-kitchen.jpg",
    alt: "Placeholder photo of clean, organized hostel kitchen preparation area",
    caption: "Clean, transparent kitchen and hygiene practices",
    category: "Dining & Food",
    isPlaceholder: true,
  },
  diningArea: {
    src: "/images/dining/dining-area.jpg",
    alt: "Placeholder photo of children dining together in a clean family-style dining hall",
    caption: "Eating together like one big family",
    category: "Dining & Food",
    isPlaceholder: true,
  },
  terraceView: {
    src: "/images/building/terrace-view.jpg",
    alt: "Placeholder photo of open hostel rooftop terrace with plants and neighborhood breeze",
    caption: "Refreshing open terrace for fresh air and quiet moments",
    category: "Outdoor Grounds",
    isPlaceholder: true,
  },
  recreationRoom: {
    src: "/images/activities/recreation-room.jpg",
    alt: "Placeholder photo of cozy common recreation room with indoor games and TV lounge",
    caption: "Common room for cartoons, indoor games, and evening relaxation",
    category: "Living Spaces",
    isPlaceholder: true,
  },
  celebrationMoments: {
    src: "/images/activities/celebration.jpg",
    alt: "Placeholder photo of children smiling together during hostel group activities",
    caption: "Shared celebrations, group activities, and joyful memories",
    category: "Hostel Trips",
    isPlaceholder: true,
  },
  // Facility mappings
  facilityLiving: {
    src: "/images/rooms/living-space.jpg",
    alt: "Clean, sunlit hostel bedroom for comfortable everyday student living (placeholder)",
    caption: "Comfortable Living",
    category: "Living Spaces",
    isPlaceholder: true,
  },
  facilityStudy: {
    src: "/images/study/study-room.jpg",
    alt: "Peaceful student study room with wooden desks and bookshelves (placeholder)",
    caption: "Dedicated Study Environment",
    category: "Study Area",
    isPlaceholder: true,
  },
  facilityFood: {
    src: "/images/food/healthy-food.jpg",
    alt: "Freshly cooked Indian thali meal with roti, dal, rice, and sabzi (placeholder)",
    caption: "Healthy & Hygienic Food",
    category: "Dining & Food",
    isPlaceholder: true,
  },
  facilityKitchen: {
    src: "/images/food/hygienic-kitchen.jpg",
    alt: "Spotless kitchen counter for transparent hygienic food preparation (placeholder)",
    caption: "Transparent Food Preparation",
    category: "Dining & Food",
    isPlaceholder: true,
  },
  facilityDining: {
    src: "/images/dining/dining-area.jpg",
    alt: "Children sharing meals together in a clean family-like dining hall (placeholder)",
    caption: "Family-Like Dining",
    category: "Dining & Food",
    isPlaceholder: true,
  },
  facilityRecreation: {
    src: "/images/activities/recreation-room.jpg",
    alt: "Common lounge for relaxation, indoor games, and cartoon viewing (placeholder)",
    caption: "Recreation & Entertainment",
    category: "Living Spaces",
    isPlaceholder: true,
  },
  facilitySports: {
    src: "/images/sports/evening-sports.jpg",
    alt: "Children playing outdoor sports on a green campus ground (placeholder)",
    caption: "Sports & Outdoor Activities",
    category: "Sports & Activities",
    isPlaceholder: true,
  },
  facilityWifi: {
    src: "/images/study/children-studying.jpg",
    alt: "Students learning with study resources and connectivity support (placeholder)",
    caption: "Strong Wi-Fi Connectivity",
    category: "Study Area",
    isPlaceholder: true,
  },
  facilityElectricity: {
    src: "/images/building/hostel-building.jpg",
    alt: "Well-lit residential hostel building with continuous electricity (placeholder)",
    caption: "24×7 Electricity",
    category: "Our Building",
    isPlaceholder: true,
  },
  facilityWater: {
    src: "/images/morning/morning-routine.jpg",
    alt: "Fresh morning hostel campus environment with reliable water availability (placeholder)",
    caption: "24×7 Water Supply",
    category: "Outdoor Grounds",
    isPlaceholder: true,
  },
  facilityTerrace: {
    src: "/images/building/terrace-view.jpg",
    alt: "Refreshing open terrace with greenery and open sky view (placeholder)",
    caption: "Beautiful Terrace View",
    category: "Outdoor Grounds",
    isPlaceholder: true,
  },
  facilitySecurity: {
    src: "/images/hero/hero-campus.jpg",
    alt: "Secure residential campus exterior and monitored common areas (placeholder)",
    caption: "CCTV Security",
    category: "Our Building",
    isPlaceholder: true,
  },
  facilityWarden: {
    src: "/images/about/warden-care.jpg",
    alt: "Caring hostel warden supervising and guiding children warmly (placeholder)",
    caption: "Warden Supervision",
    category: "Happy Moments",
    isPlaceholder: true,
  },
  facilityGuidance: {
    src: "/images/dining/warden-dining.jpg",
    alt: "Personal mentoring and caring supervision in daily hostel life (placeholder)",
    caption: "Guidance & Mentoring",
    category: "Happy Moments",
    isPlaceholder: true,
  },
} as const satisfies Record<string, HostelImageAsset>;

export type HostelImageKey = keyof typeof HOSTEL_IMAGES;

export const DEFAULT_GALLERY_ITEMS = [
  {
    title: "Our Welcoming Campus",
    imageUrl: HOSTEL_IMAGES.heroCampus.src,
    category: "Our Building",
    altText: HOSTEL_IMAGES.heroCampus.alt,
    displayOrder: 1,
    isPublished: true,
  },
  {
    title: "Warm Residential Living Spaces",
    imageUrl: HOSTEL_IMAGES.aboutLiving.src,
    category: "Living Spaces",
    altText: HOSTEL_IMAGES.aboutLiving.alt,
    displayOrder: 2,
    isPublished: true,
  },
  {
    title: "Peaceful Study Hall",
    imageUrl: HOSTEL_IMAGES.storyLearn.src,
    category: "Study Area",
    altText: HOSTEL_IMAGES.storyLearn.alt,
    displayOrder: 3,
    isPublished: true,
  },
  {
    title: "Fresh Home-Style Meals",
    imageUrl: HOSTEL_IMAGES.healthyFood.src,
    category: "Dining & Food",
    altText: HOSTEL_IMAGES.healthyFood.alt,
    displayOrder: 4,
    isPublished: true,
  },
  {
    title: "Morning Campus Courtyard",
    imageUrl: HOSTEL_IMAGES.morningRoutine.src,
    category: "Outdoor Grounds",
    altText: HOSTEL_IMAGES.morningRoutine.alt,
    displayOrder: 5,
    isPublished: true,
  },
  {
    title: "Evening Badminton & Outdoor Play",
    imageUrl: HOSTEL_IMAGES.eveningSports.src,
    category: "Sports & Activities",
    altText: HOSTEL_IMAGES.eveningSports.alt,
    displayOrder: 6,
    isPublished: true,
  },
  {
    title: "Group Activities & Shared Trips",
    imageUrl: HOSTEL_IMAGES.celebrationMoments.src,
    category: "Hostel Trips",
    altText: HOSTEL_IMAGES.celebrationMoments.alt,
    displayOrder: 7,
    isPublished: true,
  },
  {
    title: "Caring Warden & Happy Moments",
    imageUrl: HOSTEL_IMAGES.storyCare.src,
    category: "Happy Moments",
    altText: HOSTEL_IMAGES.storyCare.alt,
    displayOrder: 8,
    isPublished: true,
  },
  {
    title: "Open Terrace Breeze",
    imageUrl: HOSTEL_IMAGES.terraceView.src,
    category: "Outdoor Grounds",
    altText: HOSTEL_IMAGES.terraceView.alt,
    displayOrder: 9,
    isPublished: true,
  },
  {
    title: "Common Recreation Lounge",
    imageUrl: HOSTEL_IMAGES.recreationRoom.src,
    category: "Living Spaces",
    altText: HOSTEL_IMAGES.recreationRoom.alt,
    displayOrder: 10,
    isPublished: true,
  },
  {
    title: "Hygienic Kitchen Standards",
    imageUrl: HOSTEL_IMAGES.hygienicKitchen.src,
    category: "Dining & Food",
    altText: HOSTEL_IMAGES.hygienicKitchen.alt,
    displayOrder: 11,
    isPublished: true,
  },
  {
    title: "Friendships & Campus Smiles",
    imageUrl: HOSTEL_IMAGES.storyGrow.src,
    category: "Happy Moments",
    altText: HOSTEL_IMAGES.storyGrow.alt,
    displayOrder: 12,
    isPublished: true,
  },
] as const;
