<script setup>
import AnswerComp from './AnswerComp.vue'
import { useQuestionStore } from '@/stores/question-store'
import ButtonsComp from './ButtonsComp.vue'
import QuestionSlideTransition from '../transitions/QuestionSlideTransition.vue'

const questionStore = useQuestionStore()
</script>

<template>
  <div class="container">
    <div class="progress-bar">
      <span
        class="bar-unit"
        :style="{ width: questionStore.barUnitWidth + '%', transition: 'width 0.3s' }"
      ></span>
    </div>
    <QuestionSlideTransition>
      <div class="quiz-container" :key="questionStore.currentQuestion.id">
        <div class="question">
          {{ questionStore.currentQuestion.value }}
        </div>
        <AnswerComp />
      </div>
    </QuestionSlideTransition>
    <ButtonsComp class="buttons" />
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-image: url('/stars-sky.png');
  width: 100%;
  overflow: hidden;
}
.progress-bar {
  margin: auto;
  min-width: 260px;
  width: 33%;
  height: 11px;
  background-color: rgba(242, 243, 243, 0.5915);
  border-radius: 20px;
}
.bar-unit {
  display: block;
  background-color: #3bde7c;
  height: 100%;
  border-radius: 20px;
}
.quiz-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: calc(100vh - 100px);
}
.question {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: PT Serif;
  font-size: 20px;
  line-height: 26.5px;
  letter-spacing: 0.05em;
  text-align: center;
  margin-top: 45px;
}
.buttons {
  margin-bottom: 45px;
}
</style>
