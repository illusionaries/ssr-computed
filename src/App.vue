<script setup lang="ts">
import { computed, onMounted, onServerPrefetch, ref } from "vue";

const foo = computed(() => {
  console.log("executing computed");
  let num = ref(0);
  const modifyPromise = new Promise<void>((resolve) => {
    setTimeout(() => {
      num.value++;
      resolve();
    }, 1000);
  });
  return {
    num,
    modifyPromise,
  };
});

onServerPrefetch(() => foo.value.modifyPromise);

onMounted(async () => {
  await foo.value.modifyPromise;
});
</script>
<template>
  <span>{{ foo.num }}</span>
</template>
