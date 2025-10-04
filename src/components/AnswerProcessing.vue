<script setup>
import { VueSpinner } from 'vue3-spinners'
</script>

<template>
  <div class="processing-container">
    <div class="processing-header">Обработка результатов</div>
    <VueSpinner color="#3BDE7C" size="65px" />
    <div class="processing-paragraph">
      Определение стиля мышления........... .......................................................
    </div>
  </div>
</template>

<style scoped>
.processing-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  gap: 20px;
}
.processing-header {
  font-family: PT Serif;
  font-size: 23px;
  line-height: 30.47px;
  letter-spacing: 0.05em;
  text-align: center;
}
.processing-paragraph {
  max-width: 500px;
  font-family: PT Serif;
  font-size: 14px;
  line-height: 18.55px;
  letter-spacing: 0.05em;
  text-align: center;
}
</style>
