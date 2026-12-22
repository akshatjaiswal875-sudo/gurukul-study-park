export const HOSTEL_INFO = {
  name: "Gurukul Study Park",
  tagline: "A Home Away From Home.",
  supportingMessage: "Where children learn, play, grow and feel loved.",
  gradeRange: "KG – Class 12",
  addressLine1: "A/248, Sainik Kunj,",
  addressLine2: "Nanda Nagar (Kunraghat),",
  cityStatePin: "Gorakhpur, Uttar Pradesh – 273008, India.",
  fullAddress:
    "Gurukul Study Park, A/248, Sainik Kunj, Nanda Nagar (Kunraghat), Gorakhpur, Uttar Pradesh – 273008, India.",
  landmarks: "Near Sanatan Dharm Mandir and HP Defence Academy.",
} as const;

export function getGoogleMapsDirectionsUrl(): string {
  const customUrl = process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL?.trim();
  if (customUrl) {
    return customUrl;
  }
  const destination = encodeURIComponent(
    "Gurukul Study Park, A/248, Sainik Kunj, Nanda Nagar, Kunraghat, Gorakhpur, Uttar Pradesh 273008, India"
  );
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
}

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  imageKey: string;
}

export const HOSTEL_FACILITIES: FacilityItem[] = [
  {
    id: "comfortable-living",
    title: "Comfortable Living",
    description: "Clean and comfortable spaces designed for everyday living.",
    imageKey: "facilityLiving",
  },
  {
    id: "dedicated-study",
    title: "Dedicated Study Environment",
    description: "A peaceful atmosphere where children can concentrate on learning.",
    imageKey: "facilityStudy",
  },
  {
    id: "healthy-food",
    title: "Healthy & Hygienic Food",
    description: "Nutritious meals and attention to cleanliness.",
    imageKey: "facilityFood",
  },
  {
    id: "transparent-kitchen",
    title: "Transparent Food Preparation",
    description:
      "Parents can learn about the food preparation and hygiene practices.",
    imageKey: "facilityKitchen",
  },
  {
    id: "family-dining",
    title: "Family-Like Dining",
    description:
      "Sharing meals together and enjoying the warmth of togetherness.",
    imageKey: "facilityDining",
  },
  {
    id: "recreation",
    title: "Recreation & Entertainment",
    description:
      "A common space where children can relax, watch television and enjoy cartoons.",
    imageKey: "facilityRecreation",
  },
  {
    id: "sports-outdoor",
    title: "Sports & Outdoor Activities",
    description: "Opportunities to play, participate and stay active.",
    imageKey: "facilitySports",
  },
  {
    id: "wifi",
    title: "Strong Wi-Fi Connectivity",
    description: "Connectivity for learning and educational activities.",
    imageKey: "facilityWifi",
  },
  {
    id: "electricity",
    title: "24×7 Electricity",
    description: "Continuous electricity availability.",
    imageKey: "facilityElectricity",
  },
  {
    id: "water",
    title: "24×7 Water Supply",
    description: "Reliable water availability.",
    imageKey: "facilityWater",
  },
  {
    id: "terrace-view",
    title: "Beautiful Terrace View",
    description: "A refreshing place to enjoy the surroundings.",
    imageKey: "facilityTerrace",
  },
  {
    id: "cctv",
    title: "CCTV Security",
    description:
      "Camera-monitored common areas to support a secure environment.",
    imageKey: "facilitySecurity",
  },
  {
    id: "warden-supervision",
    title: "Warden Supervision",
    description: "Responsible supervision and personal attention.",
    imageKey: "facilityWarden",
  },
  {
    id: "guidance-mentoring",
    title: "Guidance & Mentoring",
    description:
      "Encouragement and guidance for educational and personal growth.",
    imageKey: "facilityGuidance",
  },
];

export const DEFAULT_TIME_SLOTS = [
  {
    slotLabel: "Morning (10:00 AM – 12:00 PM)",
    startTime: "10:00:00",
    endTime: "12:00:00",
    isActive: true,
    maxBookings: 5,
  },
  {
    slotLabel: "Afternoon (12:30 PM – 2:30 PM)",
    startTime: "12:30:00",
    endTime: "14:30:00",
    isActive: true,
    maxBookings: 5,
  },
  {
    slotLabel: "Evening (4:00 PM – 6:30 PM)",
    startTime: "16:00:00",
    endTime: "18:30:00",
    isActive: true,
    maxBookings: 5,
  },
] as const;

export const DEFAULT_WEBSITE_CONTENT = [
  {
    sectionKey: "hero",
    heading: "More Than A Hostel. A Second Home.",
    description:
      "A place where little dreams grow, friendships bloom and every child feels cared for.",
    content: {
      tagline: "A Home Away From Home.",
      gradeIndicator: "KG – Class 12",
      primaryCta: "Explore Our Home",
      secondaryCta: "Book a Hostel Visit",
    },
  },
  {
    sectionKey: "emotional_intro",
    heading: "Every Child Deserves A Place To Belong.",
    description:
      "At Gurukul Study Park, we believe that childhood is about more than education. It is about care, happiness, friendship, discipline and discovering one's potential.",
    content: {
      supportingMessage: "Where children learn, play, grow and feel loved.",
    },
  },
  {
    sectionKey: "about",
    heading: "Welcome To The Gurukul Family.",
    description:
      "Gurukul Study Park is a student residential hostel in Gorakhpur for children from Kindergarten (KG) through Class 12. We nurture a family-like atmosphere with mother-like warden care, a peaceful study environment, healthy daily routines, and meaningful friendships.",
    content: {
      quote: "Here, every child is more than a resident. Every child is family.",
    },
  },
  {
    sectionKey: "visit_booking",
    heading: "Come Visit Us. Experience The Gurukul Family.",
    description:
      "Pictures can show you our home, but visiting us will help you experience the warmth of Gurukul Study Park.",
    content: {},
  },
] as const;

export const GALLERY_CATEGORIES = [
  "Gurukul Family",
  "School & Projects",
  "Celebrations & Lounge",
  "Hostel Trips",
  "Campus & Dining",
  "Our Building",
  "Living Spaces",
  "Study Area",
  "Dining & Food",
  "Outdoor Grounds",
  "Sports & Activities",
  "Happy Moments",
] as const;

export const GALLERY_FOLDERS = [
  {
    id: "Gurukul Family",
    label: "Gurukul Family",
    subtitle: "Students, warden & hostel guardians together",
  },
  {
    id: "School & Projects",
    label: "School & Projects",
    subtitle: "Science models, exhibitions & school pride",
  },
  {
    id: "Celebrations & Lounge",
    label: "Celebrations & Lounge",
    subtitle: "Birthday parties, common lounge & videos",
  },
  {
    id: "Hostel Trips",
    label: "Hostel Trips",
    subtitle: "Excursions, heritage tours, station cheers & videos",
  },
  {
    id: "Campus & Dining",
    label: "Campus & Dining",
    subtitle: "Campus environment, study rooms, meals & sports",
  },
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];
