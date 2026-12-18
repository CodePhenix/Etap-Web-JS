<script setup lang="ts">
import { motion } from "motion-v";
import type { VariantType } from "motion-v";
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

const variants: {
  [k: string]: VariantType | ((custom: unknown) => VariantType);
} = {
  normal: {
    rotate: 0,
    y: 0,
    opacity: 1,
  },
  close: (custom: unknown) => {
    const c = custom as number;
    return {
      rotate: c === 1 ? 45 : c === 3 ? -45 : 0,
      y: c === 1 ? 6 : c === 3 ? -6 : 0,
      opacity: c === 2 ? 0 : 1,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20,
      },
    };
  },
};

/* --- FOOTER --- */

const itemsFooter: NavigationMenuItem[] = [
  {
    label: "Figma Kit",
    to: "https://go.nuxt.com/figma-ui",
  },
  {
    label: "Playground",
    to: "https://stackblitz.com/edit/nuxt-ui",
    target: "_blank",
  },
  {
    label: "Releases",
    to: "https://github.com/nuxt/ui/releases",
    target: "_blank",
  },
];

const columns: FooterColumn[] = [
  {
    label: "Pages",
    children: [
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
    ],
  },
  {
    label: "Contact",
    children: [
      {
        label: "155 avenue Jean Lolive 93500 Pantin",
      },
      {
        label: "06 95 95 56 76",
      },
      {
        label: "contact@etapweb.fr",
        to: "mailto:contact@etapweb.fr",
      },
    ],
  },
];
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

    <template #toggle="{ open, toggle, ui }">
      <UButton
        size="sm"
        variant="ghost"
        color="neutral"
        square
        :class="ui.toggle({ toggleSide: 'right' })"
        @click="toggle"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <motion.line
            x1="4"
            y1="6"
            x2="20"
            y2="6"
            :variants="variants"
            :animate="open ? 'close' : 'normal'"
            :custom="1"
            tabindex="-1"
          />
          <motion.line
            x1="4"
            y1="12"
            x2="20"
            y2="12"
            :variants="variants"
            :animate="open ? 'close' : 'normal'"
            :custom="2"
            tabindex="-1"
          />
          <motion.line
            x1="4"
            y1="18"
            x2="20"
            y2="18"
            :variants="variants"
            :animate="open ? 'close' : 'normal'"
            :custom="3"
            tabindex="-1"
          />
        </svg>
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

  <slot />

  <div
    class="max-w-7xl my-0 m-auto pt-16 px-8 pb-10 flex flex-wrap gap-12 justify-center"
  >
    <UFooterColumns
      :columns="columns"
      :ui="{
        link: 'not-data-active:hover:text-(--ui-primary)',
      }"
    >
      <template #left>
        <span class="text-2xl font-extrabold">&lt;Etap'Web/&gt;</span>
        <p class="text-(--muted) mt-3 mx-0 mb-0 leading-[1.6] max-w-75">
          L'agence web véritablement inclusive. Un projet CodePhenix × L'Ilot.
        </p>
      </template>
    </UFooterColumns>
  </div>

  <UFooter>
    <template #left>
      <p class="text-muted text-sm">
        Copyright © {{ new Date().getFullYear() }}
      </p>
    </template>

    <div>
      <p class="text-(--muted)">Cofinancé par l'Union européenne</p>
    </div>

    <template #right>
      <a class="text-(--muted)" href="">Mention Legales</a>
    </template>
  </UFooter>
</template>
