<template>
  <article class="node">
    <h1 v-if="title" class="text-3xl font-bold tracking-tight mb-6">{{ title }}</h1>
    <div v-if="$slots.image" class="node-image mb-6">
      <slot name="image" />
    </div>
    <div v-if="$slots.body" class="node-body">
      <slot name="body" />
    </div>
    <div v-if="$slots.sections" class="node-sections mt-6">
      <slot name="sections" />
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
  type?: string
  created?: number | string
}>()

defineSlots<{
  image?(): any
  body?(): any
  // The sections slot is for Layout Builder support.
  // When a node uses Layout Builder, the sections are rendered here.
  sections?(): any
}>()
</script>
