<script setup>
import EllipseIcon from '../icons/EllipseIcon.vue'
import { useQuestionStore } from '@/stores/question-store'

const questionStore = useQuestionStore()

const getColorBg = (value) => {
  return {
    background: questionStore.currentQuestion.answerType === 'color' ? value : ''
  }
}
</script>
<template>
  <div class="answer-container">
    <div class="asset" v-if="questionStore.currentQuestion.asset">
      <img :src="questionStore.currentQuestion.asset" alt="" />
    </div>

    <div
      :class="{
        'string-answer-container': questionStore.currentQuestion.answerType === 'string',
        'color-answer-container': questionStore.currentQuestion.answerType === 'color',
        'number-answer-container': questionStore.currentQuestion.answerType === 'number'
      }"
    >
      <div
        v-for="answer of questionStore.currentQuestion.answers"
        :key="answer.id"
        :class="{
          'string-option-container': questionStore.currentQuestion.answerType === 'string',
          'color-option-container': questionStore.currentQuestion.answerType === 'color',
          'number-option-container': questionStore.currentQuestion.answerType === 'number',
          selected: questionStore.addSelectedClass(answer.id)
        }"
      >
        <div
          role="button"
          @click="questionStore.selectAnswer(answer.id)"
          style="cursor: pointer"
          :style="getColorBg(answer.value)"
          :class="{
            'string-option': questionStore.currentQuestion.answerType === 'string',
            'color-option': questionStore.currentQuestion.answerType === 'color',
            'number-option': questionStore.currentQuestion.answerType === 'number'
          }"
        >
          <div
            v-if="questionStore.currentQuestion.answerType === 'string'"
            class="ellipse-container"
          >
            <EllipseIcon :fill="questionStore.fillColor(answer.id)" class="ellipse-icon" />
          </div>

          <span
            :class="{
              'string-option-label': questionStore.currentQuestion.answerType === 'string',
              'number-option-label': questionStore.currentQuestion.answerType === 'number'
            }"
            >{{ questionStore.currentQuestion.answerType === 'color' ? '' : answer.value }}</span
          >
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.answer-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  max-width: 500px;
  width: 100%;
  height: 450px;
}
.asset {
  display: flex;
  justify-content: center;
  width: 100%;
  margin-bottom: 50px;
}
.string-answer-container {
  width: 100%;
}
.string-option-container {
  width: 100%;
}
.string-option {
  background-color: #f2f3f326;
  margin-bottom: 10px;
  min-height: 50px;
  display: flex;
  flex-direction: row;
}
.string-option-label {
  width: 70%;
  text-align: left;
  font-family: PT Serif;
  font-size: 18px;
  hyphens: auto;
  line-height: 17px;
  letter-spacing: 0.05em;
  padding: 20px 0;
}
.color-answer-container {
  display: grid;
  grid-template-columns: 33.3% 33.3% 33.3%;
  grid-template-rows: 33.3% 33.3% 33.3%;
  width: 100%;
}
.color-option-container {
  width: 100%;
  max-width: 150px;
}
.color-option {
  width: 80%;
  height: 0;
  padding-bottom: 80%;
  margin: 12.5px auto;
}
.number-answer-container {
  min-width: 500px;
  display: flex;
  justify-content: space-around;
}
.number-option-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 55px;
  height: 55px;
}
.number-option {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 80%;
  height: 80%;
  background-color: #fff;
}
.number-option-label {
  font-family: PT Serif;
  font-size: 20px;
  line-height: 49px;
  text-align: center;
  color: #0d0c11;
}
.selected {
  background-color: #ffc700;
  color: #181818;
}
.ellipse-container {
  display: flex;
  align-items: center;
  padding: 0 20px;
}
.ellipse-icon {
  width: 18px;
  color: #fff;
}
</style>
