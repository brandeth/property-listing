<script setup lang="ts">
import PropertyStats from "./PropertyStats.vue";

import type { PropertyListing } from "../../types/property";

defineProps<{
  property: PropertyListing;
}>();
</script>

<template>
  <section id="home" class="scroll-mt-28 bg-white pt-0 pb-0 xl:pt-6 xl:pb-8">
    <div class="w-full xl:mx-auto xl:max-w-7xl xl:px-8">
      <article
        class="relative overflow-hidden bg-white xl:mt-6 xl:rounded-4xl xl:border xl:border-[#e3ede5] xl:shadow-[0_16px_42px_rgba(15,23,42,0.06)]"
      >
        <img
          :src="property.heroImage"
          :alt="property.heroImageAlt"
          class="absolute inset-0 h-full w-full object-cover object-[74%_18%] xl:object-[70%_18%]"
          fetchpriority="high"
        />
        <div
          class="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.99)_0%,rgba(255,255,255,0.96)_18%,rgba(255,255,255,0.9)_40%,rgba(255,255,255,0.5)_52%,rgba(255,255,255,0.16)_64%,rgba(255,255,255,0)_76%)]"
        ></div>

        <div
          class="relative z-10 flex min-h-[calc(100svh-5.5rem)] items-center px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14 xl:min-h-136 xl:px-8 xl:py-9"
        >
          <div class="w-full max-w-136 sm:max-w-152 lg:max-w-160 xl:max-w-156">
            <span
              class="inline-flex w-fit items-center rounded-full bg-[#dff3e5] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-(--color-primary-dark)"
            >
              {{ property.badge }}
            </span>

            <h1
              class="mt-5 max-w-[12.5ch] text-4xl font-black leading-[1.02] tracking-tight text-(--color-text) sm:max-w-[14.25ch] sm:text-[3rem] lg:max-w-[15ch] lg:text-[2.8rem] xl:max-w-[15.5ch] xl:text-[2.95rem]"
            >
              {{ property.title }}
            </h1>

            <p
              class="mt-3 flex items-center gap-2 text-[0.98rem] text-[#475569]"
            >
              <svg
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
                  d="M12 21s6-4.35 6-10a6 6 0 10-12 0c0 5.65 6 10 6 10z"
                />
                <circle cx="12" cy="11" r="2.25" />
              </svg>
              {{ property.location }}
            </p>

            <p
              class="mt-4 text-[1.85rem] font-black leading-none text-(--color-primary) sm:text-[2rem] lg:text-[1.95rem]"
            >
              {{ property.price }}
            </p>

            <PropertyStats :stats="property.stats" class="mt-6" />

            <div class="mt-6 flex flex-col gap-3 sm:flex-row">
              <NuxtLink
                :to="`/properties/${property.detailSlug}`"
                class="inline-flex items-center justify-center rounded-xl bg-(--color-primary) px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(22,163,74,0.16)] hover:bg-(--color-primary-dark)"
              >
                {{ property.ctaPrimary }}
              </NuxtLink>
              <a
                :href="property.brochureHref"
                download
                class="inline-flex items-center justify-center rounded-xl border border-(--color-primary) bg-white px-5 py-3 text-sm font-semibold text-(--color-primary-dark) hover:bg-[#f6fbf7]"
              >
                {{ property.ctaSecondary }}
              </a>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
