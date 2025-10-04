<script setup>
import IconButton from './reusable/IconButton.vue'
import MenuIcon from './icons/MenuIcon.vue'
import { useQuestionStore } from '@/stores/question-store'

const emit = defineEmits(['open-menu'])
const questionStore = useQuestionStore()

const openMenuEmit = () => {
  emit('open-menu')
}
</script>

<template>
  <div class="navbar-container">
    <IconButton @click="openMenuEmit" class="icon"><MenuIcon /></IconButton>
    <div v-if="questionStore.quizStarted" class="test-started-mark">
      <img src="/brains.png" alt="" height="47px" width="48px" class="brain-image" />
      <span class="yellow-inscription"
        >{{ questionStore.quizFinished ? `готово!` : 'тест на определение IQ' }}
      </span>
    </div>
  </div>
</template>
<style scoped>
.navbar-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  background-color: #181818;
  width: 100%;
  height: 46px;
  position: fixed;
  top: 0;
  padding: 0 15px;
}
.icon {
  position: absolute;
  left: 15px;
  cursor: pointer;
}
.brain-image {
  margin-right: 16px;
}
.yellow-inscription {
  font-family: Yeseva One;
  font-size: 12px;
  line-height: 13.86px;
  letter-spacing: 0.05em;
  text-align: left;
  text-transform: uppercase;
  color: #ffc700;
}
</style>
