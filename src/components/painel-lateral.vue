<!-- <script setup lang="ts">

</script> -->

<template>
<ul className="menu bg-base-200 rounded-box w-56">
  <li><a>Item 1</a></li>
  <li>
    <details open>
      <summary>Nome da matéria</summary>
      <ul>
        <li><a>Sub-assuntos 1</a></li>
        <li><a>Sub-assuntos 2</a></li>
        <li>
          <details open>
            <summary>tema central </summary>
            <ul>
              <li><a>Sub-temas 1</a></li>
              <li><a>Sub-temas 2</a></li>
            </ul>
          </details>
        </li>
      </ul>
    </details>
  </li>
  <li><a>Item 3</a></li>
</ul>
</template>

<script lang="ts"></script>

<style scoped></style>
