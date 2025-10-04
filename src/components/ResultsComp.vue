<script setup>
import { onUnmounted } from 'vue'
import CallIcon from './icons/CallIcon.vue'
import { useQuestionStore } from '@/stores/question-store'
import { VueSpinner } from 'vue3-spinners'

const questionStore = useQuestionStore()
const countdown = setInterval(() => {
  questionStore.timerCount--
}, 1000)
onUnmounted(() => clearInterval(countdown))
</script>

<template>
  <div class="results-container">
    <div class="results-header">Ваш результат рассчитан:</div>
    <div class="results-paragraph">
      <span class="underline">Вы относитесь к 3%</span> респондентов, чей уровень интеллекта более
      чем на 15 пунктов отличается от среднего в большую или меньшую сторону!
    </div>
    <div class="green-results-header">Скорее получите свой результат!</div>
    <div class="personal-data-protection">
      В целях защиты персональных данных результат теста, их подробная интерпретация и рекомендации
      доступны в виде голосового сообщения по звонку с вашего мобильного телефона
    </div>
    <div v-if="questionStore.timerCount > 0 && !questionStore.showResults" class="temp-message">
      <div class="green-results-paragraph">
        Звоните скорее, запись доступна всего <span>{{ questionStore.timerCount }}</span> МИНУТ
      </div>
      <div class="call-button" role="button" @click="() => (questionStore.showResults = true)">
        <CallIcon /> Позвонить и прослушать результат
      </div>
    </div>

    <VueSpinner v-else-if="questionStore.showResults" color="#eb1b00" size="65px" />
    <div v-else class="green-results-paragraph">Предложение больше не доступно</div>
  </div>
</template>

<style scoped>
.results-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  gap: 20px;
}
.results-header {
  font-family: PT Serif;
  font-size: 15px;
  line-height: 16px;
  letter-spacing: 0.1em;
  text-align: center;
  text-transform: uppercase;
}
.underline {
  text-decoration: underline;
}
.results-paragraph {
  font-family: PT Serif;
  font-size: 14px;
  line-height: 18px;
  text-align: center;
  max-width: 500px;
}
.green-results-header {
  font-family: PT Serif;
  font-size: 18px;
  line-height: 22px;
  letter-spacing: 0.1em;
  text-align: center;
  color: #3bde7c;
  text-transform: uppercase;
}
.personal-data-protection {
  font-family: Roboto;
  font-size: 8px;
  line-height: 14px;
  letter-spacing: 2px;
  text-align: center;
  max-width: 500px;
  background: #1c2741;
  border-radius: 6px;
}
.temp-message {
  max-width: 600px;
}
.green-results-paragraph {
  font-family: PT Serif;
  font-size: 11px;
  line-height: 30px;
  letter-spacing: 0.1em;
  text-align: center;
  color: #3bde7c;
  max-width: 500px;
}
.call-button {
  display: flex;
  align-items: center;
  height: 92px;
  font-family: Roboto;
  font-size: 15px;
  line-height: 17.58px;
  letter-spacing: 0.05em;
  text-align: left;
  background-color: #eb1b00;
  border-radius: 5px;
  cursor: pointer;
  padding: 0 22px;
}
</style>
