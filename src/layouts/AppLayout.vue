<script setup lang="ts">
// La sección de sidebar/topbar reales llega en la Fase 3 (design system).
// Por ahora este layout solo define dónde va el contenido de cada vista.
</script>

<template>
  <div class="min-h-screen bg-surface-0 flex">
    <!-- <Sidebar /> irá aquí -->
    <main class="flex-1">
      <!-- <router-view /> permite que este layout envuelva cualquier vista que se renderice según la ruta activa -->
      <router-view />
    </main>
  </div>
</template>