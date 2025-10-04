<script setup>
import ClosingIcon from './icons/ClosingIcon.vue'
import IconButton from './reusable/IconButton.vue'
import MenuSlideTransition from './transitions/MenuSlideTransition.vue'
import { useQuestionStore } from '@/stores/question-store'

defineProps({
  showMenu: Boolean
})
const emit = defineEmits(['close-menu'])
const questionStore = useQuestionStore()

const closeMenuEmit = () => {
  emit('close-menu')
}
</script>

<template>
  <MenuSlideTransition>
    <div v-if="showMenu" class="collapsible-menu-container">
      <IconButton class="closing-button" @click="closeMenuEmit"><ClosingIcon /></IconButton>
      <div class="menu-option">
        <RouterLink to="/" class="inscription" @click="questionStore.stopQuiz">ГЛАВНАЯ</RouterLink>
      </div>
      <div class="menu-option">
        <RouterLink to="/info" class="inscription" @click="questionStore.stopQuiz"
          >ИНФОРМАЦИЯ О ТЕСТЕ</RouterLink
        >
      </div>
      <div class="menu-option">
        <RouterLink to="/test" class="inscription"> ПРОЙТИ ТЕСТ</RouterLink>
      </div>
    </div>
  </MenuSlideTransition>
</template>
<style scoped>
.collapsible-menu-container {
  position: fixed;
  top: 0;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 400px;
  height: 100vh;
  background-color: #181818;
}
.closing-button {
  align-self: flex-end;
  padding: 18px 13px;
  cursor: pointer;
}
.menu-option {
  padding: 24px 23px;
}
.inscription {
  color: #fff;
  text-decoration: none;
  height: 19px;
  font: 16px/22px Roboto;
}
.inscription:hover,
.router-link-exact-active {
  color: #f4ce0c;
}
</style>
