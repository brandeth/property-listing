<script setup lang="ts">
import type { PropertyStat } from "../../types/property";

defineProps<{
  stats: PropertyStat[];
}>();
</script>

<template>
  <div
    class="grid gap-4 sm:grid-cols-[repeat(3,max-content)] sm:gap-x-7 sm:gap-y-4 lg:gap-x-9"
  >
    <article
      v-for="stat in stats"
      :key="stat.label"
      class="flex items-start gap-3 lg:gap-2.5"
    >
      <span
        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/75 ring-1 ring-[#dfe9e2] lg:h-8.5 lg:w-8.5"
      >
        <svg
          v-if="stat.label === 'Bedrooms'"
          class="h-5 w-5 text-[#64748b]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M4 10V7.5A1.5 1.5 0 015.5 6h3A1.5 1.5 0 0110 7.5V10m0 0V8.5A1.5 1.5 0 0111.5 7h3A1.5 1.5 0 0116 8.5V10m-6 0h6m-12 0h16v6H4v-6zm2 6v2m12-2v2"
          />
        </svg>
        <svg
          v-else-if="stat.label === 'Bathrooms'"
          class="h-5 w-5 text-[#64748b]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M7 6a5 5 0 0110 0v5H7V6z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 11h12v4H6z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M9 15v3m6-3v3"
          />
        </svg>
        <svg
          v-else
          class="h-5 w-5 text-[#64748b]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 4h12v16H6z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M9 4v16M15 4v16M6 9h12M6 15h12"
          />
        </svg>
      </span>

      <div>
        <p
          class="text-[1.85rem] font-black leading-none text-(--color-text) lg:text-[1.72rem] xl:text-[1.85rem]"
        >
          {{ stat.value }}
        </p>
        <p
          class="mt-1 text-sm leading-5 text-(--color-muted) lg:leading-[1.15rem]"
        >
          {{ stat.label }}
        </p>
      </div>
    </article>
  </div>
</template>
