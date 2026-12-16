<!-- app/components/AppButton.vue -->
<script setup lang="ts">
type Variant = "devis" | "action" | "secondary";

const props = withDefaults(
  defineProps<{
    variant?: Variant;
    /** Flèche après le texte. Par défaut : oui, sauf en secondary. */
    arrow?: boolean;
  }>(),
  {
    variant: "action",
    arrow: true,
  },
);

const variants = {
  devis: {
    variant: "solid",
    color: "primary",
    class:
      "bg-quote text-white hover:bg-quote/90 active:bg-quote/80 disabled:bg-quote aria-disabled:bg-quote focus-visible:outline-quote",
  },
  action: {
    variant: "solid",
    color: "primary",
    class:
      "bg-btn text-white dark:text-(--inv-bg) hover:bg-btn/90 active:bg-btn/80 disabled:bg-btn aria-disabled:bg-btn focus-visible:outline-accent",
  },
  secondary: {
    variant: "outline",
    color: "neutral",
    class:
      "bg-card text-default ring-default hover:bg-soft active:bg-soft disabled:bg-card aria-disabled:bg-card focus-visible:outline-accent",
  },
} as const;

const current = computed(() => variants[props.variant]);
const showArrow = computed(() => props.arrow ?? props.variant !== "secondary");
</script>

<template>
  <UButton
    :variant="current.variant"
    :color="current.color"
    :class="[
      'h-11 justify-center gap-1.5 px-5.5 py-3 text-base font-semibold',
      'rounded-(--radius-btn-value) cursor-pointer hover:scale-104',
      'transition-(--t-fast) delay-(--ease-standard) focus-visible:outline-2 focus-visible:outline-offset-2',
      current.class,
    ]"
  >
    <slot />
    <span v-if="showArrow" aria-hidden="true">→</span>
  </UButton>
</template>
