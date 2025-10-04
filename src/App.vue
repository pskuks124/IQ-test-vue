<script setup>
import { RouterView } from 'vue-router'
import OpacityTransition from './components/transitions/OpacityTransition.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
</script>

<template>
  <DefaultLayout
    ><OpacityTransition> <RouterView /></OpacityTransition
  ></DefaultLayout>
</template>
