<script setup>
import QuizComp from '@/components/quiz-related/QuizComp.vue'
import EmptyButton from '@/components/reusable/EmptyButton.vue'
import { useQuestionStore } from '@/stores/question-store'
import OpacityTransition from '@/components/transitions/OpacityTransition.vue'
import AnswerProcessing from '@/components/AnswerProcessing.vue'
import ResultsComp from '@/components/ResultsComp.vue'

const questionStore = useQuestionStore()
</script>
<template>
  <div class="container">
    <OpacityTransition>
      <QuizComp v-if="questionStore.quizStarted && !questionStore.resultCalculating" />
      <AnswerProcessing v-if="questionStore.resultCalculating && !questionStore.quizFinished" />
      <ResultsComp v-if="questionStore.quizFinished" />
      <div v-if="!questionStore.quizStarted" class="start-text-section">
        <div class="test-description-container">
          <p class="test-description">
            Прохождение теста займет у вас не более
            <span class="highlight">12 минут</span>, а его <strong>результаты</strong> вы сможете
            <span class="highlight">использовать всю жизнь</span>.
          </p>
        </div>
        <p class="recommendation-box">
          Профессиональная интерпретация и детально
          <strong>проработанные рекомендации</strong> позволяют вам качественно
          <strong>изменить все аспекты своей жизни</strong>: от финансового до любовного.
        </p>
        <EmptyButton @click="questionStore.startQuiz" class="test-button">НАЧАТЬ ТЕСТ</EmptyButton>
      </div>
    </OpacityTransition>
  </div>
</template>
<style scoped>
.container {
  height: calc(100vh - 46px);
  width: 100%;
  background-image: url('/stars-sky-lightnings.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
}
.start-text-section {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  width: 100%;
  height: 100%;
  padding: 0 10px;
}
.test-description-container {
  font-family: Merriweather;
  font-size: 15px;
  line-height: 20px;
  letter-spacing: 0.05em;
  text-align: left;
  max-width: 500px;
}
.test-description {
  width: 90%;
}
.highlight {
  color: #ffc700;
  font-weight: 900;
}
.recommendation-box {
  font-family: Merriweather;
  font-size: 16px;
  line-height: 23px;
  letter-spacing: 0.05em;
  text-align: left;
  max-width: 500px;
  border-radius: 20px;
  margin: 30px 0;
  padding: 20px;
  background-color: #f3f3f2cc;
  color: #181818;
}
strong {
  font-weight: 900;
}
.test-button {
  border-width: 1px;
  border-color: #fff;
  background-color: #000;
  color: #fff;
}
</style>
