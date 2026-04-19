<script setup lang="ts">
import { computed, ref } from "vue";

import type { NavItem } from "../../types/property";

interface Props {
  navItems?: NavItem[];
  mode?: "landing" | "detail";
  actionHref?: string;
  actionLabel?: string;
}

const props = withDefaults(defineProps<Props>(), {
  navItems: () => [],
  mode: "landing",
  actionHref: "/#inquiry",
  actionLabel: "Schedule a Viewing",
});

const isMenuOpen = ref(false);
const isDetailMode = computed(() => props.mode === "detail");
const logoTo = computed(() => (isDetailMode.value ? "/" : "/#home"));

function closeMenu() {
  isMenuOpen.value = false;
}

function resolveHref(href: string) {
  return href.startsWith("#") ? `/${href}` : href;
}
</script>

<template>
  <header
    class="sticky top-0 z-1000 border-b border-(--color-border) bg-white/95 backdrop-blur-sm"
  >
    <div
      class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
    >
      <NuxtLink :to="logoTo" class="flex items-center gap-3" @click="closeMenu">
        <span
          class="flex h-11 w-11 items-center justify-center rounded-xl bg-(--color-sage) text-(--color-primary)"
        >
          <svg
            class="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.9"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3 10.5L12 4l9 6.5"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.5 9.8V20h13V9.8"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M9 20v-5.5h6V20"
            />
          </svg>
        </span>
        <span class="leading-tight">
          <span
            class="block text-lg font-black tracking-tight text-(--color-text) sm:text-xl"
            >SOUTHWOODS</span
          >
          <span
            class="block text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-(--color-primary)"
            >Properties</span
          >
        </span>
      </NuxtLink>

      <nav
        v-if="!isDetailMode && props.navItems.length"
        class="hidden items-center gap-10 md:flex"
        aria-label="Primary navigation"
      >
        <NuxtLink
          v-for="item in props.navItems"
          :key="item.href"
          :to="resolveHref(item.href)"
          class="text-sm font-medium text-[#334155] hover:text-(--color-primary-dark)"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-3">
        <p
          v-if="isDetailMode"
          class="hidden text-sm font-semibold uppercase tracking-[0.08em] text-[#64748b] lg:block"
        >
          Property Details
        </p>

        <NuxtLink
          :to="props.actionHref"
          class="hidden rounded-lg bg-(--color-primary) px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(22,163,74,0.16)] hover:bg-(--color-primary-dark) md:inline-flex"
        >
          {{ props.actionLabel }}
        </NuxtLink>

        <button
          v-if="!isDetailMode"
          type="button"
          class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-(--color-border) text-(--color-text) md:hidden"
          :aria-expanded="isMenuOpen"
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
          @click="isMenuOpen = !isMenuOpen"
        >
          <svg
            class="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            aria-hidden="true"
          >
            <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </div>

    <div
      v-if="!isDetailMode && isMenuOpen"
      id="mobile-menu"
      class="border-t border-(--color-border) bg-white px-4 py-4 md:hidden"
    >
      <nav class="flex flex-col gap-2" aria-label="Mobile navigation">
        <NuxtLink
          v-for="item in props.navItems"
          :key="item.href"
          :to="resolveHref(item.href)"
          class="rounded-xl px-4 py-3 text-sm font-medium text-(--color-text) hover:bg-(--color-sage)"
          @click="closeMenu"
        >
          {{ item.label }}
        </NuxtLink>
        <NuxtLink
          :to="props.actionHref"
          class="mt-1 rounded-xl bg-(--color-primary) px-4 py-3 text-center text-sm font-semibold text-white"
          @click="closeMenu"
        >
          {{ props.actionLabel }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
