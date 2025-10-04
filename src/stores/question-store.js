import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import questions from '@/question-list'

export const useQuestionStore = defineStore('question-store', () => {
  const quizStarted = ref(false)
  const resultCalculating = ref(false)
  const quizFinished = ref(false)
  const currentQuestionIndex = ref(0)
  const rightDirection = ref(false)
  const timerCount = ref(10)
  const showResults = ref(false)

  const currentQuestion = computed(() => questions[currentQuestionIndex.value])
  const barUnitWidth = computed(() => (100 * currentQuestionIndex.value) / questions.length)
  const slideDirection = computed(() => (rightDirection.value ? 'right' : 'left'))

  const startQuiz = () => {
    quizStarted.value = true
  }
  const stopQuiz = () => {
    quizStarted.value = false
  }

  const handlePrevQuestion = () => {
    if (currentQuestionIndex.value === 0) {
      stopQuiz()
    } else {
      rightDirection.value = false
      currentQuestionIndex.value--
    }
  }
  const handleNextQuestion = () => {
    if (currentQuestionIndex.value === questions.length - 1) {
      resultCalculating.value = true
      setTimeout(() => {
        quizFinished.value = true
      }, 3000)
    } else {
      rightDirection.value = true
      currentQuestionIndex.value++
    }
  }
  const selectAnswer = (id) => {
    if (currentQuestion.value.selectedId !== id) {
      currentQuestion.value.selectedId = id
    }
  }
  const fillColor = (id) =>
    computed(() => (currentQuestion.value.selectedId === id ? '#2950C2' : 'none')).value

  function addSelectedClass(id) {
    return currentQuestion.value.selectedId === id
  }
  return {
    quizStarted,
    resultCalculating,
    quizFinished,
    rightDirection,
    timerCount,
    showResults,
    currentQuestionIndex,
    currentQuestion,
    barUnitWidth,
    slideDirection,
    startQuiz,
    stopQuiz,
    handlePrevQuestion,
    handleNextQuestion,
    selectAnswer,
    fillColor,
    addSelectedClass
  }
})
