<script setup lang="ts">
import type { PropertyListing } from "../../types/property";

defineProps<{
  property: PropertyListing;
}>();
</script>

<template>
  <div class="max-w-xl lg:pr-8">
    <p
      class="text-sm font-bold uppercase tracking-[0.08em] text-(--color-primary-dark)"
    >
      About the Property
    </p>
    <h2
      class="mt-3 text-4xl font-black leading-tight tracking-tight text-(--color-text)"
    >
      Your Dream Home Awaits
    </h2>

    <div class="mt-5 space-y-5 text-base leading-8 text-(--color-muted)">
      <p v-for="paragraph in property.aboutParagraphs" :key="paragraph">
        {{ paragraph }}
      </p>
    </div>
  </div>
</template>
