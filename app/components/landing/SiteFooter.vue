<script setup lang="ts">
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="border-t border-(--color-border) bg-white">
    <div
      class="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:px-8"
    >
      <div class="flex items-center gap-3">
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
            class="block text-lg font-black tracking-tight text-(--color-text)"
            >SOUTHWOODS</span
          >
          <span
            class="block text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-(--color-primary)"
            >Properties</span
          >
        </span>
      </div>

      <p class="max-w-xs text-sm leading-7 text-(--color-muted)">
        Your Trusted Partner in Finding the Perfect Home.
      </p>

      <div class="text-sm text-(--color-muted) lg:text-right">
        <p>© {{ currentYear }} Southwoods Properties. All rights reserved.</p>
        <div class="mt-2 flex gap-5 lg:justify-end">
          <a href="#" class="hover:text-(--color-primary-dark)"
            >Privacy Policy</a
          >
          <a href="#" class="hover:text-(--color-primary-dark)"
            >Terms of Service</a
          >
        </div>
      </div>
    </div>
  </footer>
</template>
