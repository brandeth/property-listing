<script setup lang="ts">
import type {
  ServiceCard,
  ServiceCardIcon,
  ServiceCardTheme,
} from "../../types/property";

defineProps<{
  services: ServiceCard[];
}>();

const themeClasses: Record<
  ServiceCardTheme,
  {
    card: string;
    iconWrap: string;
    button: string;
    bubblePrimary: string;
    bubbleSecondary: string;
  }
> = {
  sky: {
    card: "border-[#dde9f1] bg-[linear-gradient(180deg,#f8fbfd_0%,#edf5fa_100%)]",
    iconWrap: "bg-white text-[#466170] ring-1 ring-[#d8e5ed]",
    button:
      "border-[#90a6b4] text-[#425c6b] hover:border-[#708a99] hover:bg-white",
    bubblePrimary: "bg-[#dceaf2]/75",
    bubbleSecondary: "bg-white/70",
  },
  sage: {
    card: "border-[#dfe9dc] bg-[linear-gradient(180deg,#fbfcf9_0%,#eff7eb_100%)]",
    iconWrap: "bg-white text-[#4d6543] ring-1 ring-[#dbe7d6]",
    button:
      "border-[#9caf92] text-[#48603f] hover:border-[#7f936f] hover:bg-white",
    bubblePrimary: "bg-[#dcead5]/80",
    bubbleSecondary: "bg-white/68",
  },
  sand: {
    card: "border-[#efe3d8] bg-[linear-gradient(180deg,#fdfaf7_0%,#f8eee5_100%)]",
    iconWrap: "bg-white text-[#8e613a] ring-1 ring-[#ecd9c9]",
    button:
      "border-[#c9a88d] text-[#8c5d34] hover:border-[#ac8361] hover:bg-white",
    bubblePrimary: "bg-[#f0dfcf]/78",
    bubbleSecondary: "bg-white/66",
  },
};

function getThemeClasses(theme: ServiceCardTheme) {
  return themeClasses[theme];
}

function iconLabel(icon: ServiceCardIcon) {
  if (icon === "buy") {
    return "Buy service";
  }

  if (icon === "sell") {
    return "Sell service";
  }

  return "Rent service";
}
</script>

<template>
  <section id="services" class="section-shell scroll-mt-28 bg-white pt-4">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid gap-6 lg:grid-cols-3">
        <article
          v-for="service in services"
          :key="service.title"
          :class="[
            getThemeClasses(service.theme).card,
            'group relative overflow-hidden rounded-[1.9rem] border p-6 shadow-[0_14px_36px_rgba(15,23,42,0.05)] sm:p-7',
          ]"
        >
          <div class="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              :class="[
                getThemeClasses(service.theme).bubblePrimary,
                'absolute -right-12 -top-8 h-36 w-36 rounded-full',
              ]"
            ></div>
            <div
              :class="[
                getThemeClasses(service.theme).bubbleSecondary,
                'absolute -bottom-16 left-16 h-40 w-40 rounded-full',
              ]"
            ></div>
          </div>

          <div class="relative flex h-full flex-col">
            <span
              :class="[
                getThemeClasses(service.theme).iconWrap,
                'inline-flex h-14 w-14 items-center justify-center rounded-2xl shadow-[0_10px_24px_rgba(15,23,42,0.06)]',
              ]"
            >
              <svg
                v-if="service.icon === 'buy'"
                class="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                :aria-label="iconLabel(service.icon)"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4 10.5L12 4l8 6.5"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6.5 9.5V20h11V9.5"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M10 20v-4.5h4V20M9 12h0m6 0h0"
                />
              </svg>
              <svg
                v-else-if="service.icon === 'sell'"
                class="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                :aria-label="iconLabel(service.icon)"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4 10.5L12 4l8 6.5"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6.5 9.5V20h11V9.5"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9 14h6m-6 2.5h4"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M14.5 7.5l4 4"
                />
              </svg>
              <svg
                v-else
                class="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                :aria-label="iconLabel(service.icon)"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4 10.5L12 4l8 6.5"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6.5 9.5V20h11V9.5"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9 15.5c.8-.7 1.7-1 2.8-1s2 .3 2.7 1"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M11 12.5a1 1 0 112 0 1 1 0 01-2 0z"
                />
              </svg>
            </span>

            <h3
              class="mt-6 text-[2rem] font-black leading-tight tracking-tight text-(--color-text)"
            >
              {{ service.title }}
            </h3>
            <p
              class="mt-4 max-w-[24rem] text-[1.02rem] leading-8 text-[#52606d]"
            >
              {{ service.description }}
            </p>

            <a
              :href="service.href"
              :class="[
                getThemeClasses(service.theme).button,
                'mt-7 inline-flex w-fit items-center gap-2 rounded-full border bg-white/85 px-5 py-3 text-sm font-semibold shadow-[0_10px_22px_rgba(15,23,42,0.05)] backdrop-blur-sm',
              ]"
            >
              {{ service.ctaLabel }}
              <svg
                class="h-4 w-4 transition duration-200 group-hover:translate-x-0.5"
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
        </article>
      </div>
    </div>
  </section>
</template>
