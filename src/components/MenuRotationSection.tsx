"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Sprout, Star, Utensils } from "lucide-react";
import { SectionHeader, FadeIn, EASE_SMOOTH } from "./MotionPrimitives";

const WEEKS = [
  {
    id: "week-1",
    label: "Week 1",
    theme: "North & South Indian Comfort Classics",
    days: [
      {
        day: "Monday",
        cuisine: "North Indian",
        meal: "Paneer Bhurji, Multigrain Phulkas, Cucumber Mint Raita & Seasonal Fruit",
      },
      {
        day: "Tuesday",
        cuisine: "South Indian",
        meal: "Mini Vegetable Idlis, Drumstick Sambar, Coconut Chutney & Roasted Makhana",
      },
      {
        day: "Wednesday",
        cuisine: "Global Wholesome",
        meal: "Herb-Tossed Whole Wheat Penne, Sautéed Broccoli & Bell Peppers, Sweet Corn",
      },
      {
        day: "Thursday",
        cuisine: "West Indian",
        meal: "Gujarati Methi Thepla, Sweet-Tangy Aloo Sabzi, Curd & Carrot Sticks",
      },
      {
        day: "Friday",
        cuisine: "North Indian",
        meal: "Punjabi Rajma Masala, Jeera Steamed Rice, Kachumber Salad & Papad",
      },
    ],
  },
  {
    id: "week-2",
    label: "Week 2",
    theme: "Regional Greens & Protein-Rich Bowls",
    days: [
      {
        day: "Monday",
        cuisine: "North Indian",
        meal: "Palak Corn Curry, Soft Ajwain Parathas, Boondi Raita & Apple Slices",
      },
      {
        day: "Tuesday",
        cuisine: "East Indian",
        meal: "Vegetable Pulao with Cashews, Chana Dal Tadka, Beetroot Peanut Salad",
      },
      {
        day: "Wednesday",
        cuisine: "South Indian",
        meal: "Rava Vegetable Uttapam, Tomato Onion Chutney & Spiced Buttermilk",
      },
      {
        day: "Thursday",
        cuisine: "Global Wholesome",
        meal: "Paneer Tikka Whole-Wheat Wrap, Mint Yogurt Dip & Herbed Potato Wedges",
      },
      {
        day: "Friday",
        cuisine: "West Indian",
        meal: "Poha-Moong Dal Cutlets, Pav Bhaji (Low-Oil Seasonal Veg) & Lemon Slaw",
      },
    ],
  },
  {
    id: "week-3",
    label: "Week 3",
    theme: "Super-Nutrition & Student-Voted Favorites",
    days: [
      {
        day: "Monday",
        cuisine: "North Indian",
        meal: "Chole Masala, Whole-Wheat Kulcha, Pickled Onions & Fresh Orange Segments",
      },
      {
        day: "Tuesday",
        cuisine: "South Indian",
        meal: "Lemon Curry-Leaf Rice, Moong Sprouts Sundal, Crispy Papad & Curd",
      },
      {
        day: "Wednesday",
        cuisine: "Global Wholesome",
        meal: "Veg Hakka Millet Noodles, Tofu & Seasonal Stir-Fry Greens",
      },
      {
        day: "Thursday",
        cuisine: "North Indian",
        meal: "Dal Makhani (Light Home-Style), Laccha Paratha & Cucumber Dill Salad",
      },
      {
        day: "Friday",
        cuisine: "Student Choice",
        meal: "Top-Rated Dish of the Cycle — selected via weekly student & parent ratings",
      },
    ],
  },
];

const ROTATION_HIGHLIGHTS = [
  {
    icon: CalendarDays,
    title: "Strict 3-Week Cycle",
    desc: "Zero repeated combinations across 15 consecutive school days, keeping students excited for lunch every single day.",
  },
  {
    icon: Sprout,
    title: "Regional & Seasonal Focus",
    desc: "North, South, East, West & international cuisines enriched with seasonal greens and nutrient-dense regional produce.",
  },
  {
    icon: Star,
    title: "Feedback-Driven Repeats",
    desc: "Dishes only re-enter the menu rotation when backed by direct student and parent satisfaction ratings.",
  },
];

export function MenuRotationSection() {
  const [selectedWeek, setSelectedWeek] = useState(0);
  const current = WEEKS[selectedWeek];

  return (
    <section
      id="menu-rotation"
      className="py-20 sm:py-28 bg-sand/70 border-y border-warm-border/80 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Banishing Menu Monotony"
          title="3-Week Dynamic Menu Rotation"
          subtitle="Zero repetition across a full 3-week cycle, powered by fresh seasonal produce, regional super-nutrition, and dedicated Jain equivalents for every meal."
          align="center"
        />

        {/* 3 Rotation Highlights */}
        <FadeIn
          delay={0.08}
          className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {ROTATION_HIGHLIGHTS.map((h) => (
            <div
              key={h.title}
              className="p-5 rounded-2xl bg-cream border border-warm-border flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-maroon-900 text-gold-300 flex items-center justify-center shrink-0">
                <h.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-maroon-900">
                  {h.title}
                </h3>
                <p className="mt-1 text-sm text-ink/80 leading-relaxed">
                  {h.desc}
                </p>
              </div>
            </div>
          ))}
        </FadeIn>

        {/* Interactive 3-Week Cycle Explorer */}
        <FadeIn delay={0.16} className="mt-10">
          <div className="rounded-3xl bg-cream border border-warm-border shadow-[0_16px_48px_rgba(88,17,26,0.08)] overflow-hidden">
            {/* Week Selector Header */}
            <div className="p-5 sm:p-6 bg-maroon-900 text-cream flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Utensils className="w-5 h-5 text-gold-300" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-gold-300 font-semibold">
                    Sample Illustrative Cycle • Jain Option Daily
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-bold">
                    {current.theme}
                  </h3>
                </div>
              </div>

              <div className="inline-flex p-1 rounded-full bg-maroon-950/60 border border-cream/15 self-start sm:self-auto">
                {WEEKS.map((week, idx) => (
                  <button
                    key={week.id}
                    type="button"
                    onClick={() => setSelectedWeek(idx)}
                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      selectedWeek === idx
                        ? "bg-gold-300 text-maroon-950 shadow-sm"
                        : "text-cream/80 hover:text-cream"
                    }`}
                  >
                    {week.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Days Grid */}
            <div className="p-5 sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: EASE_SMOOTH }}
                  className="grid grid-cols-1 md:grid-cols-5 gap-4"
                >
                  {current.days.map((d, i) => (
                    <div
                      key={d.day}
                      className="p-4 rounded-2xl bg-sand/55 border border-warm-border/90 flex flex-col justify-between hover:border-maroon-900/35 transition-colors"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span className="font-display font-bold text-maroon-900 text-base">
                            {d.day}
                          </span>
                          <span className="text-[11px] font-bold text-gold-700">
                            0{i + 1}
                          </span>
                        </div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-maroon-900/10 text-maroon-900 text-[11px] font-semibold mb-2.5">
                          {d.cuisine}
                        </span>
                        <p className="text-sm text-ink/85 leading-relaxed">
                          {d.meal}
                        </p>
                      </div>
                      <p className="mt-4 pt-2.5 border-t border-warm-border/70 text-[11px] font-medium text-slate-700">
                        Pure Veg • Jain Available
                      </p>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
