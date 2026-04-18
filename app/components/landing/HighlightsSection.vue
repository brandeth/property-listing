<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from "vue";

import type {
  CommunityBenefitCard,
  CommunityBenefitTheme,
  HomeFeatureCard,
} from "../../types/property";

defineProps<{
  intro: string;
  homeFeatures: HomeFeatureCard[];
  communityBenefits: CommunityBenefitCard[];
}>();

const featureGridRef = ref<HTMLElement | null>(null);
const benefitsSectionRef = ref<HTMLElement | null>(null);
const benefitsGridRef = ref<HTMLElement | null>(null);
const desktopBenefitsGridHeight = ref<number | null>(null);

let layoutObserver: ResizeObserver | null = null;
let resizeAnimationFrame = 0;

const updateBenefitsGridHeight = () => {
  if (typeof window === "undefined") {
    return;
  }

  if (window.innerWidth < 1024) {
    desktopBenefitsGridHeight.value = null;
    return;
  }

  const featureGridElement = featureGridRef.value;
  const benefitsGridElement = benefitsGridRef.value;

  if (!featureGridElement || !benefitsGridElement) {
    return;
  }

  const featureGridRect = featureGridElement.getBoundingClientRect();
  const benefitsGridRect = benefitsGridElement.getBoundingClientRect();
  const nextHeight = Math.max(
    0,
    Math.round(featureGridRect.bottom - benefitsGridRect.top),
  );

  if (desktopBenefitsGridHeight.value !== nextHeight) {
    desktopBenefitsGridHeight.value = nextHeight;
  }
};

const scheduleBenefitsGridHeightUpdate = () => {
  if (typeof window === "undefined") {
    return;
  }

  if (resizeAnimationFrame) {
    window.cancelAnimationFrame(resizeAnimationFrame);
  }

  resizeAnimationFrame = window.requestAnimationFrame(() => {
    resizeAnimationFrame = 0;
    updateBenefitsGridHeight();
  });
};

onMounted(async () => {
  await nextTick();
  scheduleBenefitsGridHeightUpdate();

  layoutObserver = new ResizeObserver(() => {
    scheduleBenefitsGridHeightUpdate();
  });

  if (featureGridRef.value) {
    layoutObserver.observe(featureGridRef.value);
  }

  if (benefitsSectionRef.value) {
    layoutObserver.observe(benefitsSectionRef.value);
  }

  window.addEventListener("resize", scheduleBenefitsGridHeightUpdate);
});

onBeforeUnmount(() => {
  layoutObserver?.disconnect();
  layoutObserver = null;

  if (typeof window !== "undefined") {
    window.removeEventListener("resize", scheduleBenefitsGridHeightUpdate);

    if (resizeAnimationFrame) {
      window.cancelAnimationFrame(resizeAnimationFrame);
      resizeAnimationFrame = 0;
    }
  }
});

const benefitThemeClasses: Record<CommunityBenefitTheme, string> = {
  green:
    "border-[#deefe0] bg-[linear-gradient(180deg,#ffffff_0%,#eef8ef_100%)]",
  blue: "border-[#dbe7f2] bg-[linear-gradient(180deg,#ffffff_0%,#eef4fa_100%)]",
  sand: "border-[#f0e7d5] bg-[linear-gradient(180deg,#ffffff_0%,#fcf8ed_100%)]",
};

const benefitSceneClasses: Record<CommunityBenefitTheme, string> = {
  green: "text-[#a8d9b0]",
  blue: "text-[#b7cade]",
  sand: "text-[#b9e0bd]",
};
</script>

<template>
  <section id="highlights" class="section-shell scroll-mt-28 bg-white pt-8">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-3xl text-center">
        <p
          class="text-sm font-extrabold uppercase tracking-[0.08em] text-(--color-primary)"
        >
          Property Highlights
        </p>
        <h2
          class="mt-3 text-4xl font-black leading-tight tracking-tight text-(--color-text) sm:text-5xl"
        >
          Designed for Comfort and Modern Living
        </h2>
        <p class="mt-4 text-base leading-7 text-[#64748b] sm:text-lg">
          {{ intro }}
        </p>
      </div>

      <div class="mt-10 grid gap-6 lg:grid-cols-2 lg:items-start xl:gap-10">
        <article
          class="overflow-hidden rounded-4xl border border-[#e4efe7] bg-[linear-gradient(180deg,#f9fcfa_0%,#eef8f1_100%)] p-5 shadow-[0_20px_40px_rgba(22,101,52,0.08)] sm:p-6"
        >
          <div class="flex items-start gap-4">
            <span
              class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(180deg,#e4f8ea_0%,#d4f1dc_100%)] text-(--color-primary) shadow-[0_10px_18px_rgba(22,163,74,0.16)]"
            >
              <svg
                class="h-8 w-8"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                aria-hidden="true"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4 10.5L12 4l8 6.5"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6.5 9V20h11V9"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M10 20v-5h4v5"
                />
              </svg>
            </span>

            <div>
              <h3
                class="text-xl font-black tracking-tight text-(--color-primary)"
              >
                Home Features
              </h3>
              <p class="mt-1 text-sm leading-6 text-[#5f6f63] sm:text-base">
                Daily-ready spaces for easy living.
              </p>
            </div>
          </div>

          <div ref="featureGridRef" class="mt-5 grid gap-4 sm:grid-cols-2">
            <article
              v-for="feature in homeFeatures"
              :key="feature.title"
              class="rounded-[1.4rem] border border-white/80 bg-white/92 px-4 py-4 shadow-[0_14px_28px_rgba(15,23,42,0.06)] ring-1 ring-[#edf3ee]"
            >
              <div class="flex items-start gap-4">
                <span
                  class="flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.15rem] bg-[linear-gradient(180deg,#effaf2_0%,#dff4e6_100%)] text-(--color-primary)"
                >
                  <svg
                    v-if="feature.icon === 'home'"
                    class="h-8 w-8"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    aria-hidden="true"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M4 10.5L12 4l8 6.5"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M6.5 9V20h11V9"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M10 20v-5h4v5"
                    />
                  </svg>
                  <svg
                    v-else-if="feature.icon === 'sofa'"
                    class="h-8 w-8"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    aria-hidden="true"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M5 12V9.5A2.5 2.5 0 017.5 7h9A2.5 2.5 0 0119 9.5V12"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M4 12h16v5H4z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M6 17v2M18 17v2"
                    />
                  </svg>
                  <svg
                    v-else-if="feature.icon === 'kitchen'"
                    class="h-8 w-8"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    aria-hidden="true"
                  >
                    <rect x="4" y="5" width="16" height="14" rx="1.8" />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 5v14M7.5 9.5v1M16.5 9.5v1M7.5 14.5v1M16.5 14.5v1"
                    />
                  </svg>
                  <svg
                    v-else-if="feature.icon === 'bedroom'"
                    class="h-8 w-8"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    aria-hidden="true"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M4 12h16v6H4z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M6 12V9a2 2 0 012-2h3a2 2 0 012 2v3"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M4 18v2M20 18v2"
                    />
                  </svg>
                  <svg
                    v-else-if="feature.icon === 'garage'"
                    class="h-8 w-8"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    aria-hidden="true"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M3.5 11L12 5l8.5 6"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M6 11.5h12l1.5 4v3.5H18v-2.5H6V19H4.5v-3.5L6 11.5z"
                    />
                    <circle
                      cx="8"
                      cy="16"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />
                    <circle
                      cx="16"
                      cy="16"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                  <svg
                    v-else
                    class="h-8 w-8"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    aria-hidden="true"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 3l7 3v5c0 5-3.4 8.8-7 10-3.6-1.2-7-5-7-10V6l7-3z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M9.5 12.5l1.7 1.7 3.5-4"
                    />
                  </svg>
                </span>

                <div class="min-w-0">
                  <h4
                    class="text-[1.02rem] font-black leading-6 text-(--color-text)"
                  >
                    {{ feature.title }}
                  </h4>
                  <p class="mt-2 text-sm leading-6 text-[#627084]">
                    {{ feature.description }}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </article>

        <article class="rounded-4xl">
          <div ref="benefitsSectionRef" class="px-5 pt-5 sm:px-0 sm:pt-6">
            <div class="flex items-start gap-4">
              <span
                class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(180deg,#eff9f1_0%,#e4f4e9_100%)] text-(--color-primary) shadow-[0_10px_18px_rgba(22,163,74,0.12)]"
              >
                <svg
                  class="h-8 w-8"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  aria-hidden="true"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M4 20V8h5v12M10 20V4h5v16M16 20v-9h4v9"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M6.5 11.5h.01M12.5 8h.01M12.5 12h.01M12.5 16h.01M18 14.5h.01"
                  />
                </svg>
              </span>

              <div>
                <h3
                  class="text-xl font-black tracking-tight text-(--color-primary)"
                >
                  Community Benefits
                </h3>
                <p class="mt-1 text-sm leading-6 text-[#5f6f63] sm:text-base">
                  Secure, convenient, and greener living.
                </p>
              </div>
            </div>

            <div
              ref="benefitsGridRef"
              class="mt-5 grid gap-5 sm:grid-cols-3 xl:gap-6"
              :style="
                desktopBenefitsGridHeight !== null
                  ? { height: `${desktopBenefitsGridHeight}px` }
                  : undefined
              "
            >
              <article
                v-for="benefit in communityBenefits"
                :key="benefit.title"
                :class="[
                  'flex h-full flex-col overflow-hidden rounded-3xl border px-3 pb-3 pt-7 shadow-[0_14px_28px_rgba(15,23,42,0.06)]',
                  benefitThemeClasses[benefit.theme],
                ]"
              >
                <span
                  class="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/80 bg-white shadow-[0_12px_24px_rgba(15,23,42,0.10)]"
                  :style="{ color: benefit.accent }"
                >
                  <svg
                    v-if="benefit.icon === 'location'"
                    class="h-8 w-8"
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
                    <circle cx="12" cy="11" r="2.5" />
                  </svg>
                  <svg
                    v-else-if="benefit.icon === 'shield'"
                    class="h-8 w-8"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    aria-hidden="true"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 3l7 3v5c0 5-3.4 8.8-7 10-3.6-1.2-7-5-7-10V6l7-3z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M9.5 12.5l1.7 1.7 3.5-4"
                    />
                  </svg>
                  <svg
                    v-else
                    class="h-8 w-8"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    aria-hidden="true"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M5 17c6-1.5 10-6 11-12 3 3.5 3.5 10-1.5 14.5C10.4 23 5 21 5 17z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M8 13c3 .1 5.6-1.5 8-4"
                    />
                  </svg>
                </span>

                <div class="mt-6 w-full text-center">
                  <h4
                    class="min-h-12 text-[1.02rem] font-black leading-6 text-(--color-text)"
                  >
                    {{ benefit.title }}
                  </h4>
                  <p class="mt-3 text-sm leading-6 text-[#627084]">
                    {{ benefit.description }}
                  </p>
                </div>

                <div class="-mx-3 mt-auto -mb-3 pt-2">
                  <svg
                    v-if="benefit.theme === 'green'"
                    :class="['h-32 w-full', benefitSceneClasses[benefit.theme]]"
                    viewBox="0 0 220 180"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 180h220v-54c-19 11-39 17-61 17-20 0-37-5-56-5-43 0-71 26-103 42z"
                      fill="currentColor"
                      opacity="0.08"
                    />
                    <path
                      d="M0 180h220v-34c-22-12-45-18-71-18-21 0-41 4-60 4-34 0-58-12-89-28z"
                      fill="currentColor"
                      opacity="0.12"
                    />
                    <path
                      d="M16 160h188"
                      stroke="currentColor"
                      stroke-width="2.5"
                      stroke-linecap="round"
                      opacity="0.4"
                    />
                    <path
                      d="M88 160v-48h10v48M102 160V92h12v68M118 160v-58h10v58M132 160V84h14v76M150 160v-52h10v52M164 160V94h12v66"
                      fill="currentColor"
                      opacity="0.24"
                    />
                    <path
                      d="M111 160V96"
                      stroke="currentColor"
                      stroke-width="2.5"
                      stroke-linecap="round"
                      opacity="0.16"
                    />
                    <path
                      d="M95 160c2-22 7-43 16-64M127 160c-2-22-7-43-16-64"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      opacity="0.16"
                    />
                    <path
                      d="M28 160v-30M42 160v-36M186 160v-24"
                      stroke="currentColor"
                      stroke-width="4"
                      stroke-linecap="round"
                      opacity="0.58"
                    />
                    <circle
                      cx="28"
                      cy="124"
                      r="9"
                      fill="currentColor"
                      opacity="0.28"
                    />
                    <circle
                      cx="42"
                      cy="118"
                      r="11"
                      fill="currentColor"
                      opacity="0.3"
                    />
                    <circle
                      cx="186"
                      cy="132"
                      r="8"
                      fill="currentColor"
                      opacity="0.22"
                    />
                    <path
                      d="M12 176h196"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      opacity="0.18"
                    />
                  </svg>
                  <svg
                    v-else-if="benefit.theme === 'blue'"
                    :class="['h-32 w-full', benefitSceneClasses[benefit.theme]]"
                    viewBox="0 0 220 180"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 180h220v-48c-20 9-42 13-65 11-19-2-38-8-58-8-37 0-66 18-97 45z"
                      fill="currentColor"
                      opacity="0.08"
                    />
                    <path
                      d="M20 162h180"
                      stroke="currentColor"
                      stroke-width="2.5"
                      stroke-linecap="round"
                      opacity="0.38"
                    />
                    <path
                      d="M46 162v-62M174 162v-62"
                      stroke="currentColor"
                      stroke-width="5"
                      stroke-linecap="round"
                      opacity="0.5"
                    />
                    <path
                      d="M58 162c10-6 20-18 30-30 14-18 31-27 54-27s40 9 54 27c10 12 20 24 30 30"
                      stroke="currentColor"
                      stroke-width="6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.56"
                    />
                    <path
                      d="M76 162V90M144 162V90"
                      stroke="currentColor"
                      stroke-width="4"
                      stroke-linecap="round"
                      opacity="0.4"
                    />
                    <path
                      d="M95 162v-28M110 162v-36M125 162v-28"
                      stroke="currentColor"
                      stroke-width="3"
                      stroke-linecap="round"
                      opacity="0.34"
                    />
                    <path
                      d="M110 180v-64"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      opacity="0.16"
                    />
                    <path
                      d="M84 180c6-22 14-41 26-60M136 180c-6-22-14-41-26-60"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      opacity="0.16"
                    />
                    <circle
                      cx="46"
                      cy="94"
                      r="10"
                      fill="currentColor"
                      opacity="0.12"
                    />
                    <circle
                      cx="174"
                      cy="94"
                      r="10"
                      fill="currentColor"
                      opacity="0.12"
                    />
                    <path
                      d="M16 176h188"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      opacity="0.18"
                    />
                  </svg>
                  <svg
                    v-else
                    :class="['h-32 w-full', benefitSceneClasses[benefit.theme]]"
                    viewBox="0 0 220 180"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 180h220v-52c-18 12-39 18-62 18-19 0-39-4-59-4-38 0-68 16-99 38z"
                      fill="currentColor"
                      opacity="0.08"
                    />
                    <path
                      d="M0 180h220v-30c-20-10-42-15-67-15-23 0-44 4-63 4-35 0-58-10-90-24z"
                      fill="currentColor"
                      opacity="0.11"
                    />
                    <path
                      d="M18 162h184"
                      stroke="currentColor"
                      stroke-width="2.5"
                      stroke-linecap="round"
                      opacity="0.38"
                    />
                    <path
                      d="M28 162v-38M176 162v-42"
                      stroke="currentColor"
                      stroke-width="4.5"
                      stroke-linecap="round"
                      opacity="0.55"
                    />
                    <circle
                      cx="28"
                      cy="120"
                      r="10"
                      fill="currentColor"
                      opacity="0.28"
                    />
                    <circle
                      cx="176"
                      cy="116"
                      r="11"
                      fill="currentColor"
                      opacity="0.3"
                    />
                    <path
                      d="M92 162v-30M128 162v-30M84 142h52M88 130h44"
                      stroke="currentColor"
                      stroke-width="3.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <path
                      d="M56 162c16-16 33-24 54-24 22 0 40 8 56 24"
                      stroke="currentColor"
                      stroke-width="2.5"
                      stroke-linecap="round"
                      opacity="0.16"
                    />
                    <path
                      d="M16 176h188"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      opacity="0.18"
                    />
                  </svg>
                </div>
              </article>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
