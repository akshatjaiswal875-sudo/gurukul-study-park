import React, { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { AboutSection } from "@/components/sections/AboutSection";
import { ActivitiesSection } from "@/components/sections/ActivitiesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EmotionalIntro } from "@/components/sections/EmotionalIntro";
import { FacilitiesSection } from "@/components/sections/FacilitiesSection";
import { FoodSection } from "@/components/sections/FoodSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { Hero } from "@/components/sections/Hero";
import { LearningSection } from "@/components/sections/LearningSection";
import { ParentTrustSection } from "@/components/sections/ParentTrustSection";
import { Scrollytelling } from "@/components/sections/Scrollytelling";
import { VisitBookingSection } from "@/components/sections/VisitBookingSection";
import { HOSTEL_INFO } from "@/lib/constants/hostel";
import {
  getActiveTimeSlots,
  getPublicContentMap,
  getPublicGalleryImages,
} from "@/lib/db/queries";
import {
  DEFAULT_WHATSAPP_ENQUIRY_MESSAGE,
  buildWhatsAppUrl,
  getConfiguredWhatsAppNumber,
} from "@/lib/whatsapp";

function buildStructuredData() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3000";

  return {
    "@context": "https://schema.org",
    "@type": "Hostel",
    name: HOSTEL_INFO.name,
    description:
      "A caring student residential hostel in Gorakhpur for children from KG to Class 12, offering a family-like environment, study facilities, healthy food, activities, and responsible supervision.",
    url: siteUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: "A/248, Sainik Kunj, Nanda Nagar (Kunraghat)",
      addressLocality: "Gorakhpur",
      addressRegion: "Uttar Pradesh",
      postalCode: "273008",
      addressCountry: "IN",
    },
  };
}

async function HomePageContent() {
  const [contentMap, galleryItems, timeSlots] = await Promise.all([
    getPublicContentMap(),
    getPublicGalleryImages(),
    getActiveTimeSlots(),
  ]);

  const whatsappNumber = getConfiguredWhatsAppNumber();
  const whatsappUrl = whatsappNumber
    ? buildWhatsAppUrl(whatsappNumber, DEFAULT_WHATSAPP_ENQUIRY_MESSAGE)
    : null;

  const heroSection = contentMap.hero;
  const introSection = contentMap.emotional_intro;
  const aboutSection = contentMap.about;
  const bookingSection = contentMap.visit_booking;

  const heroContent = (heroSection?.content ?? {}) as Record<string, string>;
  const aboutContent = (aboutSection?.content ?? {}) as Record<string, string>;

  return (
    <SmoothScrollProvider>
      <Navbar whatsappUrl={whatsappUrl} />

      <main>
        <Hero
          heading={
            heroSection?.heading ?? "More Than A Hostel. A Second Home."
          }
          description={
            heroSection?.description ??
            "A place where little dreams grow, friendships bloom and every child feels cared for."
          }
          gradeIndicator={heroContent.gradeIndicator ?? "KG – Class 12"}
          primaryCta={heroContent.primaryCta ?? "Explore Our Home"}
          secondaryCta={heroContent.secondaryCta ?? "Book a Hostel Visit"}
        />

        <EmotionalIntro
          heading={
            introSection?.heading ?? "Every Child Deserves A Place To Belong."
          }
          description={
            introSection?.description ??
            "At Gurukul Study Park, we believe that childhood is about more than education. It is about care, happiness, friendship, discipline and discovering one's potential."
          }
        />

        <AboutSection
          heading={
            aboutSection?.heading ?? "Welcome To The Gurukul Family."
          }
          description={
            aboutSection?.description ??
            "Gurukul Study Park is a student residential hostel in Gorakhpur for children from Kindergarten (KG) through Class 12. We nurture a family-like atmosphere with mother-like warden care, a peaceful study environment, healthy daily routines, and meaningful friendships."
          }
          quote={
            aboutContent.quote ??
            "Here, every child is more than a resident. Every child is family."
          }
        />

        <Scrollytelling />
        <FacilitiesSection />
        <FoodSection />
        <LearningSection />
        <ActivitiesSection />
        <GallerySection items={galleryItems} />
        <ParentTrustSection />

        <VisitBookingSection
          heading={
            bookingSection?.heading ??
            "Come Visit Us. Experience The Gurukul Family."
          }
          description={
            bookingSection?.description ??
            "Pictures can show you our home, but visiting us will help you experience the warmth of Gurukul Study Park."
          }
          timeSlots={timeSlots}
        />

        <ContactSection whatsappUrl={whatsappUrl} />
      </main>

      <Footer whatsappUrl={whatsappUrl} />
      <WhatsAppButton whatsappUrl={whatsappUrl} />
      <MobileActionBar whatsappUrl={whatsappUrl} />
    </SmoothScrollProvider>
  );
}

export default function HomePage() {
  const structuredData = buildStructuredData();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#FFF9F0] px-5 text-center text-[#102A43]">
            <p className="font-display text-lg font-bold">
              Loading Gurukul Study Park...
            </p>
          </div>
        }
      >
        <HomePageContent />
      </Suspense>
    </>
  );
}
