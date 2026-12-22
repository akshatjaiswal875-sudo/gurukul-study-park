"use client";

import React from "react";
import { Utensils, Sparkles, Users } from "lucide-react";
import { HostelImage } from "@/components/ui/HostelImage";
import { HOSTEL_IMAGES } from "@/lib/images";

const FOOD_STORIES = [
  {
    icon: Utensils,
    title: "Freshly Prepared Meals",
    description:
      "Warm, comforting home-style Indian dishes such as soft rotis, dal, rice, and seasonal sabzi prepared fresh every day.",
    image: HOSTEL_IMAGES.healthyFood,
  },
  {
    icon: Sparkles,
    title: "Hygienic Cooking & Kitchen Practices",
    description:
      "Clean preparation areas, attentive utensil care, and transparent hygiene practices that parents are welcome to learn about during their visit.",
    image: HOSTEL_IMAGES.hygienicKitchen,
  },
  {
    icon: Users,
    title: "Eating Together Like A Family",
    description:
      "Children gather around the dining table together, building joyful mealtimes under caring warden supervision.",
    image: HOSTEL_IMAGES.diningArea,
  },
] as const;

export function FoodSection() {
  return (
    <section id="healthy-food" className="bg-white py-14 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#E69A52]/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#102A43]">
            Nourishment &amp; Care
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-4xl lg:text-5xl">
            Healthy Food. Happy Childhood.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#667085] sm:text-lg">
            Growing children need nourishing food, clean preparation and a
            positive dining experience.
          </p>
        </div>

        {/* Three Photo-Driven Food Stories */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {FOOD_STORIES.map((story) => {
            const Icon = story.icon;
            return (
              <article
                key={story.title}
                className="group flex flex-col overflow-hidden rounded-3xl bg-[#FFF9F0] shadow-md shadow-[#102A43]/6 ring-1 ring-[#102A43]/8"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <HostelImage
                    src={story.image.src}
                    alt={story.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#226B50] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#102A43]">
                      {story.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#667085] sm:text-base">
                    {story.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Transparent Food Preparation Feature Strip */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[#226B50]/15 bg-gradient-to-br from-[#174C3C] to-[#102A43] text-white shadow-xl">
          <div className="grid grid-cols-1 items-center gap-8 p-7 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex rounded-full bg-[#F5D98A]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F5D98A]">
                Open Kitchen Transparency
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                Transparent Food Preparation Parents Can Trust
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#FFF9F0]/85 sm:text-base">
                During your hostel visit, you are always welcome to see our
                dining space and understand how daily meals are planned and
                prepared with cleanliness and care.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-2 ring-white/20">
                <HostelImage
                  src={HOSTEL_IMAGES.hygienicKitchen.src}
                  alt={HOSTEL_IMAGES.hygienicKitchen.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 240px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-2 ring-white/20">
                <HostelImage
                  src={HOSTEL_IMAGES.wardenDining.src}
                  alt={HOSTEL_IMAGES.wardenDining.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 240px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
