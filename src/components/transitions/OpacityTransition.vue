<template>
  <Transition name="opacity">
    <slot />
  </Transition>
</template>

<style scoped>
.opacity-enter-active,
.opacity-leave-active {
  transition: opacity 0.3s ease;
}

.opacity-enter-from,
.opacity-leave-to {
  opacity: 0;
}
</style>
