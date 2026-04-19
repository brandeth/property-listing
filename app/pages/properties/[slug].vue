<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

import InquiryForm from "../../components/landing/InquiryForm.vue";
import PropertyStats from "../../components/landing/PropertyStats.vue";
import SiteHeader from "../../components/landing/SiteHeader.vue";
import PropertyContactCard from "../../components/property/PropertyContactCard.vue";
import PropertyEssentialsCard from "../../components/property/PropertyEssentialsCard.vue";
import PropertyLocationMap from "../../components/property/PropertyLocationMap.vue";
import RelatedPropertiesSection from "../../components/property/RelatedPropertiesSection.vue";
import { featuredProperty } from "../../data/property";
import {
  getRelatedProperties,
  getPropertyBySlug,
  hasPropertySlug,
} from "../../data/property-details";

import type { NavItem, PropertyStat } from "../../types/property";

definePageMeta({
  validate: (route) => {
    const slug = Array.isArray(route.params.slug)
      ? route.params.slug[0]
      : route.params.slug;

    return typeof slug === "string" && hasPropertySlug(slug);
  },
});

const route = useRoute();

const property = computed(() => {
  const slug = Array.isArray(route.params.slug)
    ? route.params.slug[0]
    : route.params.slug;
  const detail = typeof slug === "string" ? getPropertyBySlug(slug) : null;

  if (!detail) {
    throw createError({
      statusCode: 404,
      statusMessage: "Property not found",
    });
  }

  return detail;
});

const inquiryHref = computed(
  () => `/properties/${property.value.slug}#inquiry`,
);
const galleryLead = computed(() => property.value.gallery[0]);
const gallerySecondary = computed(() => property.value.gallery.slice(1));
const sectionNavSentinel = ref<HTMLDivElement | null>(null);
const isSectionNavPinned = ref(false);
const detailSections: NavItem[] = [
  { label: "Overview", href: "#overview" },
  { label: "Quick Facts", href: "#essentials" },
  { label: "Features", href: "#features" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Inquiry", href: "#inquiry" },
];
const relatedProperties = computed(() =>
  getRelatedProperties(property.value.slug, 3),
);

let sectionNavObserver: IntersectionObserver | null = null;

const propertyStats = computed<PropertyStat[]>(() =>
  property.value.stats.map((stat) => ({
    label:
      stat.icon === "bed"
        ? "Bedrooms"
        : stat.icon === "bath"
          ? "Bathrooms"
          : /sqm/i.test(stat.label)
            ? "Lot Area"
            : /sq\s*ft/i.test(stat.label) || /sqft/i.test(stat.label)
              ? "Floor Area"
              : stat.label,
    value: stat.value,
  })),
);

useSeoMeta({
  title: () => `${property.value.title} | VerdeVista Realty`,
  description: () => property.value.summary,
  ogTitle: () => property.value.title,
  ogDescription: () => property.value.summary,
  ogImage: () => property.value.imageSrc,
  twitterCard: "summary_large_image",
});

onMounted(() => {
  if (
    !sectionNavSentinel.value ||
    typeof IntersectionObserver === "undefined"
  ) {
    return;
  }

  sectionNavObserver = new IntersectionObserver(
    ([entry]) => {
      isSectionNavPinned.value = !entry.isIntersecting;
    },
    {
      rootMargin: "-76px 0px 0px 0px",
      threshold: 0,
    },
  );

  sectionNavObserver.observe(sectionNavSentinel.value);
});

onBeforeUnmount(() => {
  sectionNavObserver?.disconnect();
  sectionNavObserver = null;
});
</script>

<template>
  <div class="min-h-screen bg-white text-(--color-text)">
    <SiteHeader
      mode="detail"
      :action-href="inquiryHref"
      action-label="Schedule a Viewing"
    />

    <main
      class="bg-[linear-gradient(180deg,#f8fbf9_0%,#ffffff_34%)] pb-10 pt-6 sm:pt-8 xl:pb-14"
    >
      <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2 text-sm font-bold text-[#334155] hover:text-(--color-text)"
        >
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
              d="M19 12H5m5-5l-5 5 5 5"
            />
          </svg>
          Back to homepage
        </NuxtLink>

        <article
          class="mt-5 overflow-hidden rounded-4xl border border-[#e3ede5] bg-white shadow-[0_18px_42px_rgba(15,23,42,0.06)]"
        >
          <div class="grid lg:grid-cols-[1.18fr_0.82fr]">
            <div class="relative min-h-80 sm:min-h-105 lg:min-h-140">
              <img
                :src="property.imageSrc"
                :alt="property.imageAlt"
                :style="{
                  objectPosition: property.imagePosition ?? 'center center',
                }"
                class="h-full w-full object-cover"
              />
              <div
                class="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.08)_0%,rgba(15,23,42,0.02)_48%,rgba(15,23,42,0.24)_100%)]"
              ></div>

              <span
                v-if="property.badge"
                class="absolute left-5 top-5 inline-flex items-center rounded-full bg-white px-3 py-1.5 text-[0.7rem] font-black uppercase tracking-[0.08em] text-[#334155] shadow-[0_10px_24px_rgba(15,23,42,0.08)]"
              >
                {{ property.badge }}
              </span>
            </div>

            <div class="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <p
                class="text-sm font-bold uppercase tracking-[0.08em] text-(--color-primary-dark)"
              >
                Property Details
              </p>

              <h1
                class="mt-4 text-4xl font-black leading-tight tracking-tight text-(--color-text) sm:text-[2.9rem]"
              >
                {{ property.title }}
              </h1>

              <p
                class="mt-4 flex items-center gap-2 text-[0.98rem] text-[#475569]"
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
                class="mt-5 text-[2rem] font-black leading-none text-(--color-primary) sm:text-[2.2rem]"
              >
                {{ property.price }}
              </p>

              <p
                class="mt-5 max-w-2xl text-base leading-7 text-(--color-muted)"
              >
                {{ property.summary }}
              </p>

              <PropertyStats :stats="propertyStats" class="mt-7" />

              <div class="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  :href="inquiryHref"
                  class="inline-flex items-center justify-center rounded-xl bg-(--color-primary) px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(22,163,74,0.16)] hover:bg-(--color-primary-dark)"
                >
                  Schedule a Viewing
                </a>
                <a
                  v-if="property.brochureHref"
                  :href="property.brochureHref"
                  download
                  class="inline-flex items-center justify-center rounded-xl border border-(--color-primary) bg-white px-5 py-3 text-sm font-semibold text-(--color-primary-dark) hover:bg-[#f6fbf7]"
                >
                  Download Brochure
                </a>
                <NuxtLink
                  v-else
                  to="/#recommended"
                  class="inline-flex items-center justify-center rounded-xl border border-(--color-primary) bg-white px-5 py-3 text-sm font-semibold text-(--color-primary-dark) hover:bg-[#f6fbf7]"
                >
                  Browse More Properties
                </NuxtLink>
              </div>
            </div>
          </div>
        </article>

        <div
          ref="sectionNavSentinel"
          class="h-px w-full"
          aria-hidden="true"
        ></div>

        <nav
          :class="
            isSectionNavPinned ? 'rounded-b-2xl rounded-t-none' : 'rounded-2xl'
          "
          class="sticky top-19 z-900 mt-6 overflow-hidden border border-[#e3ede5] bg-white/95 shadow-[0_12px_30px_rgba(15,23,42,0.06)] backdrop-blur-sm"
          aria-label="Property section navigation"
        >
          <div class="flex gap-2 overflow-x-auto px-3 py-3">
            <a
              v-for="item in detailSections"
              :key="item.href"
              :href="item.href"
              class="shrink-0 rounded-full border border-[#dce7df] bg-[#f8fbf9] px-4 py-2 text-sm font-semibold text-[#334155] hover:border-[#c4d5ca] hover:bg-white hover:text-(--color-text)"
            >
              {{ item.label }}
            </a>
          </div>
        </nav>

        <div
          class="mt-10 grid gap-8 xl:grid-cols-[1.02fr_0.98fr] xl:items-start"
        >
          <section
            id="overview"
            class="scroll-mt-40 rounded-4xl border border-[#e3ede5] bg-white p-6 shadow-[0_14px_36px_rgba(15,23,42,0.05)] sm:p-8 xl:sticky xl:top-36 xl:self-start"
          >
            <p
              class="text-sm font-bold uppercase tracking-[0.08em] text-(--color-primary-dark)"
            >
              Overview
            </p>
            <h2
              class="mt-3 text-3xl font-black leading-tight tracking-tight text-(--color-text)"
            >
              A closer look at the property.
            </h2>
            <p class="mt-4 text-base leading-7 text-(--color-muted)">
              {{ property.overview }}
            </p>

            <div class="mt-6 space-y-4 text-[0.98rem] leading-7 text-[#475569]">
              <p v-for="paragraph in property.storyParagraphs" :key="paragraph">
                {{ paragraph }}
              </p>
            </div>
          </section>

          <div class="grid gap-8">
            <section id="essentials" class="scroll-mt-40">
              <PropertyEssentialsCard :items="property.essentials" />
            </section>

            <PropertyContactCard
              :contact="featuredProperty.contact"
              :property-title="property.title"
              :location="property.location"
              :inquiry-href="inquiryHref"
            />
          </div>
        </div>

        <section
          id="features"
          class="mt-10 scroll-mt-40 rounded-4xl border border-[#e3ede5] bg-[#f8fbf9] p-6 shadow-[0_14px_36px_rgba(15,23,42,0.05)] sm:p-8"
        >
          <p
            class="text-sm font-bold uppercase tracking-[0.08em] text-(--color-primary-dark)"
          >
            Standout Features
          </p>
          <h2
            class="mt-3 text-3xl font-black leading-tight tracking-tight text-(--color-text)"
          >
            Key reasons this listing stands out.
          </h2>

          <ul class="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <li
              v-for="highlight in property.highlights"
              :key="highlight"
              class="flex min-h-24 items-start gap-3 rounded-3xl border border-[#dce7df] bg-white px-4 py-4 text-sm font-semibold leading-6 text-[#334155] shadow-[0_8px_22px_rgba(15,23,42,0.04)]"
            >
              <span
                class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#dff3e5] text-(--color-primary-dark)"
              >
                <svg
                  class="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  aria-hidden="true"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M5 12l4 4L19 6"
                  />
                </svg>
              </span>
              <span>{{ highlight }}</span>
            </li>
          </ul>
        </section>

        <section id="gallery" class="mt-10 scroll-mt-40">
          <div
            class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p
                class="text-sm font-bold uppercase tracking-[0.08em] text-(--color-primary-dark)"
              >
                Gallery
              </p>
              <h2
                class="mt-3 text-3xl font-black leading-tight tracking-tight text-(--color-text)"
              >
                A visual sense of the home.
              </h2>
            </div>

            <NuxtLink
              to="/#recommended"
              class="inline-flex items-center gap-2 self-start border-b border-[#cbd5d1] pb-1 text-sm font-bold text-[#334155] hover:border-[#94a3b8] hover:text-(--color-text) sm:self-auto"
            >
              Browse more properties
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
            </NuxtLink>
          </div>

          <div class="mt-6 grid gap-4 lg:grid-cols-[1.16fr_0.84fr]">
            <article
              class="group relative overflow-hidden rounded-4xl border border-[#e3ede5] bg-white shadow-[0_14px_36px_rgba(15,23,42,0.05)]"
            >
              <img
                :src="galleryLead.src"
                :alt="galleryLead.alt"
                :style="{
                  objectPosition: galleryLead.imagePosition ?? 'center center',
                }"
                class="h-80 w-full object-cover sm:h-96 lg:h-136"
              />
              <div
                class="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,rgba(15,23,42,0)_0%,rgba(15,23,42,0.6)_100%)] px-5 py-5 text-white"
              >
                <p class="text-sm font-semibold leading-6">
                  {{ galleryLead.caption }}
                </p>
              </div>
            </article>

            <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <article
                v-for="item in gallerySecondary"
                :key="`${item.src}-${item.caption}`"
                class="relative overflow-hidden rounded-4xl border border-[#e3ede5] bg-white shadow-[0_14px_36px_rgba(15,23,42,0.05)]"
              >
                <img
                  :src="item.src"
                  :alt="item.alt"
                  :style="{
                    objectPosition: item.imagePosition ?? 'center center',
                  }"
                  class="h-64 w-full object-cover"
                />
                <div class="border-t border-[#e9efeb] px-5 py-4">
                  <p class="text-sm font-semibold leading-6 text-[#334155]">
                    {{ item.caption }}
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <div
          class="mt-10 grid gap-8 xl:grid-cols-[0.95fr_1.05fr] xl:items-start"
        >
          <section
            id="location"
            class="scroll-mt-40 overflow-hidden rounded-4xl border border-[#e3ede5] bg-white shadow-[0_14px_36px_rgba(15,23,42,0.05)]"
          >
            <div
              class="border-b border-[#e9efeb] bg-[linear-gradient(135deg,#edf8f0_0%,#f9fcfa_100%)] px-6 py-6 sm:px-8 sm:py-8"
            >
              <p
                class="text-sm font-bold uppercase tracking-[0.08em] text-(--color-primary-dark)"
              >
                {{ property.map.title }}
              </p>
              <h2
                class="mt-3 text-3xl font-black leading-tight tracking-tight text-(--color-text)"
              >
                {{ property.map.address }}
              </h2>
              <p class="mt-4 text-base leading-7 text-(--color-muted)">
                {{ property.map.description }}
              </p>

              <a
                :href="property.map.directionsHref"
                target="_blank"
                rel="noreferrer"
                class="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-(--color-primary-dark) shadow-[0_10px_24px_rgba(15,23,42,0.06)] hover:bg-[#f6fbf7]"
              >
                Get Directions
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

            <div class="p-6 sm:p-8">
              <PropertyLocationMap :map-content="property.map" />

              <div class="mt-6 grid gap-3 sm:grid-cols-2">
                <article
                  v-for="place in property.map.nearbyPlaces"
                  :key="place"
                  class="rounded-3xl border border-[#e3ede5] bg-[#f8fbf9] px-4 py-4 text-sm font-semibold leading-6 text-[#334155]"
                >
                  {{ place }}
                </article>
              </div>
            </div>
          </section>

          <InquiryForm
            class="xl:sticky xl:top-36 xl:self-start"
            :contact="featuredProperty.contact"
            :default-message="property.inquiryMessage"
            prefill-message
          />
        </div>
      </section>

      <RelatedPropertiesSection :cards="relatedProperties" />
    </main>
  </div>
</template>
