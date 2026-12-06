

export type Dir = 'up' | 'down' | 'left' | 'right'

type Pt = { x: number, y: number }

const VEC: Record<Dir, Pt> = {
    up: { x: 0, y: -1}, down: { x: 0, y: 1},
    left: { x: -1, y: 0}, right: { x: 1, y: 0},
}

const OPPOSITE: Record<Dir, Dir> = {
    up: "down", down: "up", right: "left", left: "right"
}

export class Snake {
    body: Pt[] = []
    food: Pt = { x: 0, y: 0 }
    dir: Dir = 'right'
    queue: Dir[] = []
    score = 0
    dead = false

    constructor(public cols = 20, public rows = 20) {
        this.reset()
    }

    reset() {
        this.body = [{ x: 5, y: 10 }, { x: 5, y:10 }, { x: 3, y: 10 }]
        this.dir = 'right'
        this.queue= []
        this.score = 0
        this.dead = false

        this.placfood()
    }

    turn(d: Dir) {
        const last = this.queue.at(-1) ?? this.dir
        if (d !== last && d !== OPPOSITE[last] && this.queue.length < 2) {
            this.queue.push(d)
        }
    }

    tick() {
        if (this.dead) return

        this.dir = this.queue.shift() ?? this.dir

        const v = VEC[this.dir]
        const head = { x: this.body[0].x + v.x, y: this.body[0].y + v.y }

        const hitWall = head.x < 0 || head.y < 0 || head.x >= this.cols || head.y >= this.rows

        const hitSelf = this.body.some(p => p.x === head.x && p.y === head.y)
        if (hitWall || hitSelf) {
            this.dead = true
            return
        }

        this.body.unshift(head)

        if (head.x === this.food.x && head.y === this.food.y) {
            this.score++
            this.placfood()
        } else {
            this.body.pop()
        }
    }

    private placfood() {
        do {
            this.food = {
                x: Math.floor(Math.random() * this.cols ),
                y: Math.floor(Math.random() * this.rows ),
            }
        } while (this.body.some(p => p.x === this.food.x && p.y === this.food.y))
    }
}