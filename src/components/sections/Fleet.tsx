'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fleet, filterCategories, categoryFilterMap } from '@/data/fleet';
import { FilterCategory } from '@/types/fleet';
import SectionHeader from '@/components/ui/SectionHeader';
import CategoryFilter from '@/components/fleet/CategoryFilter';
import CarCard from '@/components/fleet/CarCard';

export default function Fleet() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');

  const filteredCars =
    activeFilter === 'All'
      ? fleet
      : fleet.filter((car) => car.category === categoryFilterMap[activeFilter]);

  return (
    <section id="fleet" className="py-16 sm:py-24 md:py-32 relative">
      {/* Subtle background accent */}
      <div className="absolute top-0 inset-x-0 h-px section-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8">
        <SectionHeader
          tag="OUR FLEET"
          title="Choose Your Ride"
          subtitle="Every car priced below the Dubai market average. That's not a gimmick — compare us yourself."
        />

        <CategoryFilter
          categories={filterCategories}
          active={activeFilter}
          onFilterChange={setActiveFilter}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCars.map((car, i) => (
              <motion.div
                key={car.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
              >
                <CarCard car={car} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
