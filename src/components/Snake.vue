<script setup lang="ts">

import { ref } from 'vue';
import { Snake, type Dir } from '../game/snake.ts';
import { onMounted, onUnmounted } from 'vue';

const CELL = 20
const STEP_MS = 200
const game = new Snake(CELL, CELL)

const canvas = ref<HTMLCanvasElement | null>(null)
const score = ref(0)
const best = ref(Number(localStorage.getItem('snake-best') ?? 0))
const dead =  ref(false)

let raf = 0
let last = 0
let acc = 0

const KEYS: Record<string, Dir> = {
    ArrowUp: 'up', w: 'up', ArrowDown: 'down', s: 'down',
    ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right',
}

function onKey(e: KeyboardEvent) {
    const d = KEYS[e.key]

    if (d) {
        e.preventDefault()
        game.turn(d)
    }
}

function draw() {
    const ctx = canvas.value!.getContext('2d')!
    // * Map
    ctx.fillStyle = "#EEEEEE"
    ctx.fillRect(0, 0, game.cols * CELL, game.rows * CELL)
    
    // * Food
    ctx.fillStyle = "#8E1616"
    ctx.fillRect(game.food.x * CELL, game.food.y * CELL, CELL - 1, CELL - 1)
 
    // * Body
    ctx.fillStyle = "#D84040"
    for (const p of game.body) {
        ctx.fillRect(p.x * CELL, p.y * CELL, CELL - 1, CELL - 1)
    }


    ctx.fillStyle = "#1D1616"
    ctx.fillRect(game.body[0].x * CELL, game.body[0].y * CELL, CELL - 1, CELL - 1)
}

function loop(now: number) {
    acc += now - last
    last = now

    while (acc >= STEP_MS) {
        game.tick()
        acc -= STEP_MS
    }

    score.value = game.score
    dead.value = game.dead
    if (game.score > best.value) {
        best.value = game.score
        localStorage.setItem("snake-best", String(best.value))
    }
    draw()
    raf = requestAnimationFrame(loop)
}

function restart() {
    game.reset()
}

onMounted(() => {
    window.addEventListener('keydown', onKey)
    last = performance.now()
    raf = requestAnimationFrame(loop)
})

onUnmounted(() => {
    window.removeEventListener('keydown', onKey)
    cancelAnimationFrame(raf)
})

</script>

<template>
    <div class="flex flex-col gap-4">
        <p>Score: {{ score }} | Best: {{ best }}</p>
        <canvas ref="canvas" :width="game.cols * CELL" :height="game.rows * CELL" />
        <button v-if="dead" class="w-full p-2 bg-accent" @click="restart">Restart</button>
        <p v-if="dead" class="w-full p-2">Buy apple for snake 0992244756 (promptpay).</p>
    </div>
</template>