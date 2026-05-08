"use client";
import FilterStrip from "@/components/FilterStrip";

export default function FilterStripSection() {
  return (
    <section className="sticky top-20 z-40 bg-ivory/95 backdrop-blur-md border-b border-sand/40 shadow-sm">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <FilterStrip />
      </div>
    </section>
  );
}
