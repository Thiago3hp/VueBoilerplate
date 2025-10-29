
<template>
  <div class="layout">
    <Navbar @toggle-panel="handleToggle" />
    <main class ="main-content">
      <PainelLateral v-if="showPanel" />
      <routerView />
    </main>
  </div>
</template>
<script setup>
import { ref } from "vue";
import Navbar from "@/components/Nav-bar.vue";
import PainelLateral from "@/components/painel-lateral.vue";

const showPanel = ref(false)

function handleToggle() {
  showPanel.value = !showPanel.value;
  console.log('toggle-panel:', showPanel.value);
  // Aqui é pra clicar e surgir o painel lateral
}
</script>

<style lang="scss" scoped></style>
