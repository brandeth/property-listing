<script setup lang="ts">
import type { PropertyCardDetails } from "../../types/property";

defineProps<{
  property: PropertyCardDetails;
}>();
</script>

<template>
  <NuxtLink
    :to="`/properties/${property.slug}`"
    :aria-label="`View details for ${property.title}`"
    class="group block h-full transition duration-300 hover:-translate-y-1"
  >
    <div class="relative overflow-hidden rounded-4">
      <img
        :src="property.imageSrc"
        :alt="property.imageAlt"
        :style="{ objectPosition: property.imagePosition ?? 'center center' }"
        class="aspect-[0.82] w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        loading="lazy"
      />
      <div
        class="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,rgba(15,23,42,0)_0%,rgba(15,23,42,0.22)_100%)]"
      ></div>

      <span
        v-if="property.badge"
        class="absolute left-4 top-4 inline-flex items-center rounded-4 bg-white px-3 py-1 text-[0.68rem] font-black uppercase tracking-[0.08em] text-[#334155] shadow-[0_10px_24px_rgba(15,23,42,0.08)]"
      >
        {{ property.badge }}
      </span>

      <div
        class="absolute bottom-4 right-4 rounded-4 bg-white px-4 py-3 shadow-[0_16px_32px_rgba(15,23,42,0.12)]"
      >
        <p class="text-[1.1rem] font-black tracking-tight text-(--color-text)">
          {{ property.price }}
        </p>
      </div>
    </div>

    <div class="pt-4">
      <h3
        class="text-[1.7rem] font-black leading-tight tracking-tight text-(--color-text)"
      >
        {{ property.title }}
      </h3>
      <p class="mt-2 text-[0.96rem] text-[#64748b]">{{ property.location }}</p>

      <ul
        class="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-[0.92rem] font-semibold text-[#6b7280]"
      >
        <li
          v-for="stat in property.stats"
          :key="`${property.slug}-${stat.icon}-${stat.value}`"
          class="flex items-center gap-2"
        >
          <svg
            v-if="stat.icon === 'bed'"
            class="h-4.5 w-4.5 text-[#64748b]"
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
            v-else-if="stat.icon === 'bath'"
            class="h-4.5 w-4.5 text-[#64748b]"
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
            class="h-4.5 w-4.5 text-[#64748b]"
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

          <span>
            <span class="font-black text-[#475569]">{{ stat.value }}</span>
            {{ stat.label }}
          </span>
        </li>
      </ul>
    </div>
  </NuxtLink>
</template>
