<template>
  <button :class="$style.button">
    <slot />
  </button>
</template>
<style module>
.button {
  width: 189px;
  height: 41px;
  border-radius: 20px;
  font-family: Merriweather;
  font-size: 14px;
  line-height: 17.6px;
  letter-spacing: 0.1em;
  text-align: center;
}
</style>
