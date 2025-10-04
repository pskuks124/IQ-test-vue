<script setup>
import { useQuestionStore } from '@/stores/question-store'

const questionStore = useQuestionStore()
</script>

<template>
  <Transition mode="out-in" :name="`question-slide-${questionStore.slideDirection}`">
    <slot />
  </Transition>
</template>

<style scoped>
.question-slide-right-enter-active,
.question-slide-left-enter-active,
.question-slide-right-leave-active,
.question-slide-left-leave-active {
  transition:
    transform 0.3s ease-in-out,
    opacity 0.3s ease-in-out;
  transform: translateX(0px);
}

.question-slide-right-enter-from,
.question-slide-left-leave-to {
  transform: translateX(50%);
  opacity: 0;
}
.question-slide-left-enter-from,
.question-slide-right-leave-to {
  transform: translateX(-50%);
  opacity: 0;
}
</style>
