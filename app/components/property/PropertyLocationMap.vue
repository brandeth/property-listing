<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";

import type { CircleMarker, Map as LeafletMap } from "leaflet";

import type { PropertyMapContent } from "../../types/property";

const props = defineProps<{
  mapContent: PropertyMapContent;
}>();

const mapElementRef = ref<HTMLDivElement | null>(null);
const isMapReady = ref(false);

let mapInstance: LeafletMap | null = null;
let markerInstance: CircleMarker | null = null;

async function initializeMap() {
  if (!mapElementRef.value) {
    return;
  }

  const L = await import("leaflet");
  const { lat, lng, zoom = 13 } = props.mapContent.coordinates;

  if (!mapInstance) {
    mapInstance = L.map(mapElementRef.value, {
      center: [lat, lng],
      zoom,
      scrollWheelZoom: false,
      zoomControl: false,
    });

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(mapInstance);

    L.control.zoom({ position: "bottomright" }).addTo(mapInstance);
  } else {
    mapInstance.setView([lat, lng], zoom);
  }

  if (markerInstance) {
    markerInstance.remove();
  }

  markerInstance = L.circleMarker([lat, lng], {
    radius: 10,
    color: "#15803d",
    weight: 3,
    fillColor: "#16a34a",
    fillOpacity: 0.85,
  })
    .addTo(mapInstance)
    .bindPopup(
      `<strong>${props.mapContent.title}</strong><br>${props.mapContent.address}`,
    );

  isMapReady.value = true;

  window.requestAnimationFrame(() => {
    mapInstance?.invalidateSize();
  });
}

watch(
  () =>
    [
      props.mapContent.title,
      props.mapContent.address,
      props.mapContent.coordinates.lat,
      props.mapContent.coordinates.lng,
      props.mapContent.coordinates.zoom,
    ] as const,
  async () => {
    if (!mapInstance) {
      return;
    }

    await initializeMap();
  },
);

onMounted(async () => {
  await initializeMap();
});

onBeforeUnmount(() => {
  markerInstance?.remove();
  markerInstance = null;

  mapInstance?.remove();
  mapInstance = null;
});
</script>

<template>
  <div
    class="relative overflow-hidden rounded-3xl border border-[#dce7df] bg-white shadow-[0_12px_30px_rgba(15,23,42,0.05)]"
  >
    <div
      ref="mapElementRef"
      class="property-leaflet-map h-84 w-full sm:h-96"
      :aria-label="`Map for ${mapContent.address}`"
    ></div>

    <div
      v-if="!isMapReady"
      class="pointer-events-none absolute inset-0 flex items-center justify-center bg-[linear-gradient(180deg,rgba(240,247,242,0.94)_0%,rgba(255,255,255,0.92)_100%)] px-6 text-center"
    >
      <div>
        <p
          class="text-sm font-black uppercase tracking-[0.08em] text-(--color-primary-dark)"
        >
          Loading Map
        </p>
        <p class="mt-2 text-sm leading-6 text-(--color-muted)">
          Preparing the interactive location view for {{ mapContent.address }}.
        </p>
      </div>
    </div>
  </div>
</template>
