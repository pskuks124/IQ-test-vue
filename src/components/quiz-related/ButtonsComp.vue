<script setup>
import EmptyButton from '../reusable/EmptyButton.vue'
import questions from '@/question-list'
import { useQuestionStore } from '@/stores/question-store'

const questionStore = useQuestionStore()
</script>

<template>
  <div class="buttons">
    <EmptyButton @click="questionStore.handlePrevQuestion" class="button">{{
      questionStore.currentQuestionIndex === 0 ? 'Отмена' : 'Назад'
    }}</EmptyButton>
    <EmptyButton
      @click="questionStore.handleNextQuestion"
      :disabled="!questionStore.currentQuestion.selectedId"
      class="button yellow-button"
      >{{
        questionStore.currentQuestionIndex === questions.length - 1 ? 'Завершить' : 'Далее'
      }}</EmptyButton
    >
  </div>
</template>

<style scoped>
.buttons {
  display: flex;
  justify-content: center;
  align-items: center;
}
.button {
  border: none;
  margin: 0 10px;
}
.yellow-button:not([disabled]) {
  background: radial-gradient(50% 50% at 50% 50%, #ffc700 0%, #ffc700 100%);
}
</style>
