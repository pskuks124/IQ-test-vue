<script setup>
import EmptyButton from '@/components/reusable/EmptyButton.vue'
import QuoteIcon from '@/components/icons/QuoteIcon.vue'
</script>
<template>
  <div class="container">
    <div class="header">
      <div class="overlay"></div>
      <div class="quote-container">
        <QuoteIcon class="start-quote" />
        <p class="quote">
          Профессиональный IQ-тест позволяет не только определить коэффициент вашего интеллекта, но
          и выработать список рекомендаций для повышения этого показателя.
        </p>
        <QuoteIcon class="end-quote" />
      </div>
    </div>
    <div class="content">
      <p class="paragraph">
        Также по результатам теста <strong>ВЫ ПОЛУЧИТЕ</strong> подробные <strong>СОВЕТЫ</strong> по
        определению наиболее перспективной
        <strong>ДЛЯ ВАШЕГО ТИПА интеллекта СФЕРЫ ДЕЯТЕЛЬНОСТИ</strong>, которая принесет вам
        скорейший финансовый результат.
      </p>
      <img src="/brain-regions.png" alt="" width="240px" height="180px" class="brain-image" />
      <router-link to="/test" class="test-link"
        ><EmptyButton class="yellow-button">ПРОЙТИ ТЕСТ</EmptyButton></router-link
      >
    </div>
  </div>
</template>
<style scoped>
.container {
  background-color: #fff;
  min-height: calc(100vh - 46px);
}
.header {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  min-height: 340px;
  width: 100%;
  background-image: url('/shining-background.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
}
.quote-container {
  display: flex;
  flex-direction: column;
  position: relative;
  width: 100%;
  height: 100%;
  text-align: center;
  max-width: 500px;
}
.start-quote {
  align-self: start;
}
.quote {
  font-family: Yeseva One;
  font-size: 18px;
  line-height: 23px;
  letter-spacing: 0.05em;
  text-align: center;
  margin: 10px 0;
}
.end-quote {
  align-self: end;
  transform: rotate(180deg);
}
.overlay {
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
  background: radial-gradient(
    84.34% 50.29% at 48.75% 49.71%,
    #2950c2 0%,
    rgba(38, 91, 199, 0.96) 40.62%,
    rgba(39, 98, 187, 0) 85.42%
  );
}
.content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.paragraph {
  position: relative;
  font-family: PT Serif;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0.05em;
  text-align: left;
  color: #272727;
  max-width: 500px;
  background-color: #fff;
  opacity: 0.5;
  color: #000;
}
strong {
  font-weight: 900;
}
.yellow-button {
  background: radial-gradient(50% 50% at 50% 50%, #ffc700 0%, #ffc700 100%);
  border: none;
}
</style>
