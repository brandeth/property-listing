<script setup lang="ts">
import type { PropertyEssentialItem } from "../../types/property";

defineProps<{
  items: PropertyEssentialItem[];
}>();
</script>

<template>
  <section
    class="rounded-4xl border border-[#e3ede5] bg-[linear-gradient(180deg,#ffffff_0%,#f7fbf8_100%)] p-6 shadow-[0_14px_36px_rgba(15,23,42,0.05)] sm:p-8"
  >
    <p
      class="text-sm font-bold uppercase tracking-[0.08em] text-(--color-primary-dark)"
    >
      Quick Facts
    </p>
    <h2
      class="mt-3 text-3xl font-black leading-tight tracking-tight text-(--color-text)"
    >
      What buyers usually ask first.
    </h2>
    <p class="mt-3 text-base leading-7 text-(--color-muted)">
      The essentials at a glance before you dive into the full gallery and
      neighborhood story.
    </p>

    <dl class="mt-6 grid gap-4 sm:grid-cols-2">
      <div
        v-for="item in items"
        :key="item.label"
        class="rounded-3xl border border-[#dce7df] bg-white px-4 py-4 shadow-[0_8px_22px_rgba(15,23,42,0.04)]"
      >
        <dt
          class="text-[0.72rem] font-black uppercase tracking-[0.08em] text-[#64748b]"
        >
          {{ item.label }}
        </dt>
        <dd class="mt-2 text-sm font-semibold leading-6 text-[#334155]">
          {{ item.value }}
        </dd>
      </div>
    </dl>
  </section>
</template>
