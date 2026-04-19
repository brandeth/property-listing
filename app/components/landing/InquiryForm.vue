<script setup lang="ts">
import { computed, reactive, ref, watch } from "vue";

import type { ContactInfo } from "../../types/property";

interface Props {
  contact: ContactInfo;
  defaultMessage: string;
  prefillMessage?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  prefillMessage: false,
});

const form = reactive({
  fullName: "",
  phoneNumber: "",
  emailAddress: "",
  message: props.prefillMessage ? props.defaultMessage : "",
});

const errors = reactive({
  fullName: "",
  phoneNumber: "",
  emailAddress: "",
  message: "",
});

const isSubmitted = ref(false);

const phoneHref = computed(
  () => `tel:${props.contact.phone.replace(/\s+/g, "")}`,
);
const emailHref = computed(() => `mailto:${props.contact.email}`);
const messagePlaceholder = computed(() =>
  props.prefillMessage
    ? "Add your preferred schedule, financing questions, or viewing notes."
    : props.defaultMessage,
);

function resetForm() {
  form.fullName = "";
  form.phoneNumber = "";
  form.emailAddress = "";
  form.message = props.prefillMessage ? props.defaultMessage : "";
}

watch(
  () => [props.defaultMessage, props.prefillMessage] as const,
  ([defaultMessage, prefillMessage]) => {
    form.message = prefillMessage ? defaultMessage : "";
    isSubmitted.value = false;
  },
);

function validateEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validateForm() {
  errors.fullName = form.fullName.trim() ? "" : "Please enter your full name.";
  errors.phoneNumber = form.phoneNumber.trim()
    ? ""
    : "Please enter your phone number.";
  errors.emailAddress = !form.emailAddress.trim()
    ? "Please enter your email address."
    : validateEmail(form.emailAddress)
      ? ""
      : "Please use a valid email address.";
  errors.message = form.message.trim() ? "" : "Please include a short message.";

  return !(
    errors.fullName ||
    errors.phoneNumber ||
    errors.emailAddress ||
    errors.message
  );
}

function handleSubmit() {
  isSubmitted.value = false;

  if (!validateForm()) {
    return;
  }

  isSubmitted.value = true;
  resetForm();
}
</script>

<template>
  <div
    id="inquiry"
    class="scroll-mt-40 rounded-[1.75rem] bg-[#f3faf5] p-6 shadow-[0_14px_40px_rgba(15,23,42,0.05)] ring-1 ring-[#e3ede5] sm:p-8"
  >
    <p
      class="text-sm font-bold uppercase tracking-[0.08em] text-(--color-primary-dark)"
    >
      Interested? Get in touch!
    </p>
    <p class="mt-2 text-sm text-(--color-muted)">
      Ask about buying, selling, renting, or schedule a private viewing.
    </p>

    <form class="mt-5 grid gap-3" novalidate @submit.prevent="handleSubmit">
      <div class="grid gap-3 sm:grid-cols-2">
        <div>
          <label for="full-name" class="sr-only">Full Name</label>
          <input
            id="full-name"
            v-model="form.fullName"
            type="text"
            autocomplete="name"
            placeholder="Full Name"
            class="w-full rounded-lg border border-[#d9e5dd] bg-white px-4 py-3 text-sm text-(--color-text) outline-none focus:border-(--color-primary)"
            :aria-invalid="Boolean(errors.fullName)"
            :aria-describedby="errors.fullName ? 'full-name-error' : undefined"
          />
          <p
            v-if="errors.fullName"
            id="full-name-error"
            class="mt-2 text-sm text-red-600"
          >
            {{ errors.fullName }}
          </p>
        </div>

        <div>
          <label for="phone-number" class="sr-only">Phone Number</label>
          <input
            id="phone-number"
            v-model="form.phoneNumber"
            type="tel"
            autocomplete="tel"
            placeholder="Phone Number"
            class="w-full rounded-lg border border-[#d9e5dd] bg-white px-4 py-3 text-sm text-(--color-text) outline-none focus:border-(--color-primary)"
            :aria-invalid="Boolean(errors.phoneNumber)"
            :aria-describedby="
              errors.phoneNumber ? 'phone-number-error' : undefined
            "
          />
          <p
            v-if="errors.phoneNumber"
            id="phone-number-error"
            class="mt-2 text-sm text-red-600"
          >
            {{ errors.phoneNumber }}
          </p>
        </div>
      </div>

      <div>
        <label for="email-address" class="sr-only">Email Address</label>
        <input
          id="email-address"
          v-model="form.emailAddress"
          type="email"
          autocomplete="email"
          placeholder="Email Address"
          class="w-full rounded-lg border border-[#d9e5dd] bg-white px-4 py-3 text-sm text-(--color-text) outline-none focus:border-(--color-primary)"
          :aria-invalid="Boolean(errors.emailAddress)"
          :aria-describedby="
            errors.emailAddress ? 'email-address-error' : undefined
          "
        />
        <p
          v-if="errors.emailAddress"
          id="email-address-error"
          class="mt-2 text-sm text-red-600"
        >
          {{ errors.emailAddress }}
        </p>
      </div>

      <div>
        <label for="message" class="sr-only">Message</label>
        <textarea
          id="message"
          v-model="form.message"
          rows="4"
          :placeholder="messagePlaceholder"
          class="w-full rounded-lg border border-[#d9e5dd] bg-white px-4 py-3 text-sm text-(--color-text) outline-none focus:border-(--color-primary)"
          :aria-invalid="Boolean(errors.message)"
          :aria-describedby="errors.message ? 'message-error' : undefined"
        ></textarea>
        <p
          v-if="errors.message"
          id="message-error"
          class="mt-2 text-sm text-red-600"
        >
          {{ errors.message }}
        </p>
      </div>

      <button
        type="submit"
        class="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-(--color-primary) px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_rgba(22,163,74,0.16)] hover:bg-(--color-primary-dark)"
      >
        Send Inquiry
      </button>

      <p
        v-if="isSubmitted"
        class="rounded-lg border border-(--color-primary)/20 bg-(--color-primary)/10 px-4 py-3 text-sm font-medium text-(--color-primary-dark)"
        aria-live="polite"
      >
        Inquiry received. We will reach out shortly to discuss next steps.
      </p>
    </form>

    <div
      class="mt-5 flex flex-col gap-3 border-t border-[#dce7df] pt-4 text-sm text-(--color-muted) sm:flex-row sm:items-center sm:gap-6"
    >
      <a
        :href="phoneHref"
        class="inline-flex items-center gap-2 hover:text-(--color-primary-dark)"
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
            d="M5 4h3l2 5-2 1.5a16 16 0 006.5 6.5L16 15l5 2v3a2 2 0 01-2.2 2A18.8 18.8 0 012 7.2 2 2 0 014 5z"
          />
        </svg>
        {{ contact.phone }}
      </a>
      <a
        :href="emailHref"
        class="inline-flex items-center gap-2 hover:text-(--color-primary-dark)"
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
            d="M4 6h16v12H4z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M4 8l8 6 8-6"
          />
        </svg>
        {{ contact.email }}
      </a>
    </div>
  </div>
</template>
