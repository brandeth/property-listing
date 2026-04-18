<script setup lang="ts">
import PropertyCard from "./PropertyCard.vue";

import type { PropertyCardDetails } from "../../types/property";

defineProps<{
  cards: PropertyCardDetails[];
}>();
</script>

<template>
  <section id="portfolio" class="section-shell scroll-mt-28 bg-white pt-6">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div
        class="overflow-hidden rounded-4xl border border-[#e7efe9] bg-[linear-gradient(180deg,#ffffff_0%,#f8fbf9_100%)] px-5 py-6 shadow-[0_14px_36px_rgba(15,23,42,0.05)] sm:px-7 sm:py-8 lg:px-8"
      >
        <div
          class="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div class="max-w-2xl">
            <p
              class="text-sm font-bold uppercase tracking-[0.08em] text-(--color-primary-dark)"
            >
              Signature Collection
            </p>
            <h2
              class="mt-3 text-4xl font-black leading-tight tracking-tight text-(--color-text)"
            >
              Featured Portfolios
            </h2>
            <p class="mt-4 max-w-xl text-base leading-7 text-(--color-muted)">
              Curated selections of distinctive homes and design-forward spaces,
              presented in an editorial layout that keeps the focus on price,
              place, and scale.
            </p>
          </div>

          <a
            href="#services"
            class="inline-flex items-center gap-2 self-start border-b border-[#cbd5d1] pb-1 text-sm font-bold text-[#334155] hover:border-[#94a3b8] hover:text-(--color-text) md:self-auto"
          >
            Explore Services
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

        <div class="mt-8 grid gap-6 lg:grid-cols-3">
          <PropertyCard
            v-for="card in cards"
            :key="card.title"
            :property="card"
          />
        </div>
      </div>
    </div>
  </section>
</template>
