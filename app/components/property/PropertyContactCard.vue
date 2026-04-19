<script setup lang="ts">
import { computed } from "vue";

import type { ContactInfo } from "../../types/property";

const props = defineProps<{
  contact: ContactInfo;
  propertyTitle: string;
  location: string;
  inquiryHref: string;
}>();

const phoneHref = computed(
  () => `tel:${props.contact.phone.replace(/\s+/g, "")}`,
);
const emailHref = computed(() => `mailto:${props.contact.email}`);
</script>

<template>
  <section
    class="overflow-hidden rounded-4xl border border-[#dbe7df] bg-[#f8fbf9] shadow-[0_14px_36px_rgba(15,23,42,0.05)]"
  >
    <div
      class="border-b border-[#e3ede5] bg-[linear-gradient(135deg,#eff8f1_0%,#f9fcfa_100%)] px-6 py-6 sm:px-8"
    >
      <p
        class="text-sm font-bold uppercase tracking-[0.08em] text-(--color-primary-dark)"
      >
        Direct Contact
      </p>
      <h2
        class="mt-3 text-3xl font-black leading-tight tracking-tight text-(--color-text)"
      >
        Talk to the listing team.
      </h2>
      <p class="mt-3 text-base leading-7 text-(--color-muted)">
        Ask about {{ propertyTitle }} in {{ location }}, request payment
        guidance, or lock in a private viewing schedule.
      </p>
    </div>

    <div class="grid gap-3 p-6 sm:p-8">
      <a
        :href="phoneHref"
        class="inline-flex items-center justify-between gap-4 rounded-2xl border border-[#dce7df] bg-white px-4 py-4 text-sm font-semibold text-[#334155] shadow-[0_8px_22px_rgba(15,23,42,0.04)] hover:border-[#b8c9be]"
      >
        <span class="inline-flex items-center gap-3">
          <span
            class="flex h-10 w-10 items-center justify-center rounded-full bg-[#dff3e5] text-(--color-primary-dark)"
          >
            <svg
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M5 4h3l2 5-2 1.5a16 16 0 006.5 6.5L16 15l5 2v3a2 2 0 01-2.2 2A18.8 18.8 0 012 7.2 2 2 0 014 5z"
              />
            </svg>
          </span>
          <span>
            <span
              class="block text-[0.72rem] font-black uppercase tracking-[0.08em] text-[#64748b]"
            >
              Call
            </span>
            <span class="mt-1 block text-base font-semibold text-[#0f172a]">
              {{ contact.phone }}
            </span>
          </span>
        </span>
        <svg
          class="h-4 w-4 text-[#64748b]"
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

      <a
        :href="emailHref"
        class="inline-flex items-center justify-between gap-4 rounded-2xl border border-[#dce7df] bg-white px-4 py-4 text-sm font-semibold text-[#334155] shadow-[0_8px_22px_rgba(15,23,42,0.04)] hover:border-[#b8c9be]"
      >
        <span class="inline-flex items-center gap-3">
          <span
            class="flex h-10 w-10 items-center justify-center rounded-full bg-[#e6f1fb] text-[#2563eb]"
          >
            <svg
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M4 6h16v12H4z"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M4 8l8 6 8-6"
              />
            </svg>
          </span>
          <span>
            <span
              class="block text-[0.72rem] font-black uppercase tracking-[0.08em] text-[#64748b]"
            >
              Email
            </span>
            <span class="mt-1 block text-base font-semibold text-[#0f172a]">
              {{ contact.email }}
            </span>
          </span>
        </span>
        <svg
          class="h-4 w-4 text-[#64748b]"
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

      <ul class="grid gap-3 text-sm font-semibold leading-6 text-[#334155]">
        <li class="rounded-2xl border border-[#dce7df] bg-white px-4 py-3">
          Private viewing coordination and scheduling support.
        </li>
        <li class="rounded-2xl border border-[#dce7df] bg-white px-4 py-3">
          Guidance on payment options, turnover status, and next steps.
        </li>
      </ul>

      <a
        :href="inquiryHref"
        class="inline-flex items-center justify-center rounded-xl bg-(--color-primary) px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(22,163,74,0.16)] hover:bg-(--color-primary-dark)"
      >
        Send an Inquiry
      </a>
    </div>
  </section>
</template>
