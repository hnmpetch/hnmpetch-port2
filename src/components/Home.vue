<script setup lang="ts">
import Snake from './Snake.vue';

</script>

<template>
    <div class="flex flex-col justify-center w-full">
        <h1 class="text-4xl">Ahh, Sorry.</h1>
        <h1 class="text-xl">Web is under construction.</h1>
        <h1 class="text-xl">Play snake game while I build website.</h1>
        <h1 class="text-xl">Or take a look on my old website <a href="https://www.hnmpetch.com/" class="text-accent">click</a>.</h1>
        <div class="lg:flex hidden flex-col justify-center align-middle items-center w-full h-full">
            <Snake />
        </div>

    </div>
</template>