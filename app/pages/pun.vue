<template>
  <div class="h-screen w-full bg-slate-100 text-slate-800">
    <div class="grid h-full grid-cols-12">

      <div class="col-span-1 h-full">
        <CategoryRail />
      </div>

      <main class="col-span-10">
        <HtmlPreview />
      </main>

      <div class="col-span-1 h-full">
        <OpenCodeEditor />
      </div>

    </div>
  </div>
</template>

<script setup>
import CategoryRail from '~/components/CategoryRail.vue'
import HtmlPreview from '~/components/HtmlPreview.vue'
import OpenCodeEditor from '~/components/code-editor/OpenCodeEditor.vue'
</script>