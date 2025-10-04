<script setup>
import NavbarSection from '@/components/NavbarSection.vue'
import NavigationMenu from '@/components/NavigationMenu.vue'
import { ref } from 'vue'

const showMenu = ref(false)

const openMenu = () => {
  showMenu.value = true
}
const closeMenu = () => {
  showMenu.value = false
}
</script>

<template>
  <div class="container">
    <NavbarSection @open-menu="openMenu" />

    <div
      class="menu-wrapper"
      @click="closeMenu"
      :style="{ 'pointer-events': showMenu ? 'all' : 'none' }"
    >
      <NavigationMenu :show-menu="showMenu" @close-menu="closeMenu" @click.stop />
    </div>
    <slot />
  </div>
</template>
<style scoped>
.container {
  background-color: #272727;
  width: 100%;
  height: 100%;
  min-height: 100vh;
  color: #fff;
  padding-top: 46px;
}
.menu-wrapper {
  width: 100%;
  height: 100vh;
  position: fixed;
  top: 0;
  z-index: 100;
}
</style>
