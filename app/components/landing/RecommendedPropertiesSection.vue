<script setup lang="ts">
import PropertyCard from "./PropertyCard.vue";

import type { PropertyCardDetails } from "../../types/property";

defineProps<{
  cards: PropertyCardDetails[];
}>();
</script>

<template>
  <section id="recommended" class="section-shell scroll-mt-28 bg-white pt-6">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div
        class="flex flex-col gap-5 border-b border-[#e9efeb] pb-7 md:flex-row md:items-end md:justify-between"
      >
        <div class="max-w-2xl">
          <p
            class="text-sm font-bold uppercase tracking-[0.08em] text-(--color-primary-dark)"
          >
            Recommended For You
          </p>
          <h2
            class="mt-3 text-4xl font-black leading-tight tracking-tight text-(--color-text)"
          >
            Explore six standout properties.
          </h2>
          <p class="mt-4 text-base leading-7 text-(--color-muted)">
            A handpicked mix of homes, retreats, and city-ready residences that
            fit the same premium lifestyle you're browsing for.
          </p>
        </div>

        <a
          href="#inquiry"
          class="inline-flex items-center gap-2 self-start border-b border-[#cbd5d1] pb-1 text-sm font-bold text-[#334155] hover:border-[#94a3b8] hover:text-(--color-text) md:self-auto"
        >
          Request a Shortlist
          <svg
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5 12h14m-5-5l5 5-5 5"
            />
          </svg>
        </a>
      </div>

      <div class="mt-8 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        <PropertyCard
          v-for="card in cards"
          :key="`recommended-${card.title}`"
          :property="card"
        />
      </div>
    </div>
  </section>
</template>
