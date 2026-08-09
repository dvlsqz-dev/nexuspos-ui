<script setup lang="ts">
import { useTheme } from './composables/useTheme'

const { theme, toggleTheme } = useTheme()
</script>

<template>
  <div class="min-h-screen bg-surface-0 text-text-primary">
    <!-- Botón temporal de prueba — en la Fase 3 esto se va a mover
         dentro del AppLayout (sidebar o topbar), no va a vivir en App.vue para siempre -->
    <div class="p-4 flex justify-end">
      <button
        @click="toggleTheme"
        class="bg-accent text-accent-contrast px-4 py-2 rounded-lg font-medium"
      >
        Cambiar a {{ theme === 'light' ? 'oscuro' : 'claro' }}
      </button>
    </div>

    <!-- Acá es donde el router decide qué vista mostrar según la URL -->
    <router-view />
  </div>
</template>