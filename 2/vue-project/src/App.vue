<script setup>
import Clicker from './components/Clicker.vue';

function showClickerMessage(number) {
  alert(`Clicker ${number} clicked!`);
}
</script>

<template>
  <main>
    <h1>100 кликеров</h1>

    <Clicker
      v-for="number in 100" :key="number"
      :amount="number"
      @button-clicked="showClickerMessage(number)"
    >
      <button type="button">Кликер {{ number }} (+{{ number }})</button>
    </Clicker>
  </main>
</template>
