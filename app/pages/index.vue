<script setup lang="ts">
import AboutSection from "../components/landing/AboutSection.vue";
import FeaturedPortfoliosSection from "../components/landing/FeaturedPortfoliosSection.vue";
import HeroSection from "../components/landing/HeroSection.vue";
import HighlightsSection from "../components/landing/HighlightsSection.vue";
import InquiryForm from "../components/landing/InquiryForm.vue";
import RecommendedPropertiesSection from "../components/landing/RecommendedPropertiesSection.vue";
import ServicesSection from "../components/landing/ServicesSection.vue";
import SiteFooter from "../components/landing/SiteFooter.vue";
import SiteHeader from "../components/landing/SiteHeader.vue";
import { featuredProperty } from "../data/property";

useSeoMeta({
  title: "Modern 4-Bedroom House in Manila Southwoods | VerdeVista Realty",
  description:
    "Discover a premium 4-bedroom home for sale in Manila Southwoods, Carmona, Cavite. Review the highlights and connect for buying, selling, renting, or a private viewing.",
  ogTitle: "Modern 4-Bedroom House in Manila Southwoods",
  ogDescription:
    "An upscale, move-in-ready family home in a secure gated community, paired with expert support for buying, selling, renting, and private viewings.",
  ogImage: featuredProperty.heroImage,
  twitterCard: "summary_large_image",
});
</script>

<template>
  <div class="min-h-screen bg-white text-(--color-text)">
    <SiteHeader :nav-items="featuredProperty.navItems" />

    <main class="pb-6">
      <HeroSection :property="featuredProperty" />
      <FeaturedPortfoliosSection :cards="featuredProperty.portfolioCards" />
      <ServicesSection :services="featuredProperty.services" />
      <RecommendedPropertiesSection
        :cards="featuredProperty.recommendedProperties"
      />
      <HighlightsSection
        :intro="featuredProperty.highlightIntro"
        :home-features="featuredProperty.homeFeatures"
        :community-benefits="featuredProperty.communityBenefits"
      />

      <section id="about" class="section-shell scroll-mt-28 bg-white pt-8">
        <div
          class="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.92fr] lg:items-start lg:px-8"
        >
          <AboutSection :property="featuredProperty" />
          <InquiryForm
            :contact="featuredProperty.contact"
            :default-message="featuredProperty.formMessage"
          />
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
