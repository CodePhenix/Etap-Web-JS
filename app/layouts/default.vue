<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const route = useRoute();

const items = computed<NavigationMenuItem[]>(() => [
  {
    label: "Accueil",
    to: "/",
    active: route.path.startsWith("/"),
  },
  {
    label: "Services",
    to: "/services",
    active: route.path.startsWith("/services"),
  },
  {
    label: "Méthode",
    to: "/methode",
    active: route.path.startsWith("/methode"),
  },
  {
    label: "Notre ADN",
    to: "/notre-adn",
    active: route.path.startsWith("notre-adn"),
  },
  {
    label: "Réalisations",
    to: "/realisations",
    active: route.path.startsWith("realisations"),
  },
  {
    label: "Contact",
    to: "/contact",
    active: route.path.startsWith("/contact"),
  },
]);
</script>

<template>
  <UHeader to="/">
    <template #title>
      <img src="/etapweb-dark.png" alt="Logo Etap'Web" class="h-12 w-auto" />
    </template>

    <!-- Links Items -->
    <UNavigationMenu
      :items="items"
      :ui="{
        link: 'not-data-active:hover:text-(--ui-primary)',
      }"
      class="uppercase"
    />

    <template #right>
      <UColorModeButton />
      <AppButton variant="devis">Devis gratuit</AppButton>
    </template>

    <template #toggle="{ open, toggle }">
      <!-- Menu btn if the menu is open the icon change-->
      <UButton
        :icon="open ? 'i-lucide-x' : 'i-lucide-menu'"
        size="md"
        @click="toggle"
        variant="ghost"
        square
      >
      </UButton>
    </template>

    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        class="-mx-2.5 uppercase"
      />
    </template>
  </UHeader>
</template>
