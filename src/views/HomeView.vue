<script setup>
import EmptyButton from '@/components/reusable/EmptyButton.vue'
import IconButton from '../components/reusable/IconButton.vue'
import UpArrow from '../components/icons/UpArrow.vue'
</script>
<template>
  <main class="main-content">
    <h2 class="sub-heading">Пройдите точный и быстрый</h2>
    <h1 class="main-heading">
      ТЕСТ НА<br />
      ОПРЕДЕЛЕНИЕ<br />
      IQ
    </h1>
    <img src="/brains.png" alt="" height="160px" width="160px" class="brain-image" />

    <RouterLink to="/test"
      ><EmptyButton class="yellow-button">ПРОЙТИ ТЕСТ</EmptyButton>
    </RouterLink>
    <p class="description">
      <span class="yellow-description-inscription"
        >И получите рекомендации <br />
        по развитию своего интеллекта</span
      >
      <span class="white-description-inscription"
        >и улучшению финансового <br />
        благосостояния и личной жизни</span
      >
    </p>
    <RouterLink to="/info" class="more-info-button">
      <IconButton> <UpArrow /></IconButton> <span>Подробнее</span>
    </RouterLink>
  </main>
</template>
<style scoped>
.main-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  background-image: url('/stars-sky.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  align-items: center;
  height: calc(100vh - 46px);
}
.sub-heading {
  font-family: PT Serif;
  font-size: 18px;
  line-height: 23.85px;
  letter-spacing: 0.05em;
  text-align: center;
  margin-bottom: 30px;
}
.main-heading {
  font-family: Yeseva One;
  font-size: 30px;
  line-height: 34.65px;
  letter-spacing: 0.03em;
  text-align: center;
  color: #ffc700;
}
.main-heading > span {
  display: block;
}

.yellow-button {
  background: radial-gradient(50% 50% at 50% 50%, #ffc700 0%, #ffc700 100%);
  border: none;
  margin-bottom: 30px;
}

.description {
  display: flex;
  flex-direction: column;
  font-family: PT Serif;
  font-size: 15px;
  line-height: 19px;
  letter-spacing: 0.05em;
  text-align: center;
  margin-bottom: 30px;
}
.yellow-description-inscription {
  color: #ffc700;
}
.more-info-button {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #fff;
  font-family: PT Serif;
  font-size: 8px;
  line-height: 10.6px;
  letter-spacing: 0.05em;
  text-decoration: none;
}
</style>
