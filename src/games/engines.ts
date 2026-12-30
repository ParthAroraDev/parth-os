export type Direction = 'up' | 'down' | 'left' | 'right';
export type Game = {
  interval: number;
  move: (direction: Direction | null) => void;
  aim?: (fraction: number) => void;
  difficulty?: (speed: number) => void;
  step: () => void;
  draw: (ctx: CanvasRenderingContext2D) => void;
};

const vectors = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const cyan = '#75f5ff';
const violet = '#bf9cff';

export function createSnake(score: (points: number) => void, end: (message: string) => void): Game {
  const columns = 25, rows = 17, size = 16;
  const body = [209, 208, 207];
  let food = 214;
  let direction: Direction = 'right';
  const turns: Direction[] = [];

  return {
    interval: 100,
    move(next) {
      if (!next || turns.length >= 2) return;
      const last = turns.at(-1) ?? direction;
      // Only perpendicular turns are valid, including fast successive swipes.
      if (vectors[last][0] !== 0 && vectors[next][0] !== 0) return;
      if (vectors[last][1] !== 0 && vectors[next][1] !== 0) return;
      turns.push(next);
    },
    step() {
      direction = turns.shift() ?? direction;
      const [dx, dy] = vectors[direction];
      const x = (body[0] % columns + dx + columns) % columns;
      const y = (Math.floor(body[0] / columns) + dy + rows) % rows;
      const head = y * columns + x;
      const eating = head === food;
      const collision = body.indexOf(head);
      if (collision >= 0 && (eating || collision < body.length - 1)) {
        end('Game over');
        return;
      }
      if (!eating) body.pop();
      body.unshift(head);
      if (eating) {
        score((body.length - 3) * 10);
        const occupied = new Set(body);
        const free = [];
        for (let i = 0; i < columns * rows; i++) if (!occupied.has(i)) free.push(i);
        if (!free.length) { end('Board cleared'); return; }
        food = free[Math.floor(Math.random() * free.length)];
      }
    },
    draw(ctx) {
      ctx.clearRect(0, 0, 400, 272);
      ctx.fillStyle = '#96dfff29';
      for (let x = 8; x < 400; x += size) {
        for (let y = 8; y < 272; y += size) ctx.fillRect(x, y, 1.5, 1.5);
      }
      ctx.fillStyle = '#ff927d';
      ctx.beginPath();
      ctx.arc(food % columns * size + 8, Math.floor(food / columns) * size + 8, 6, 0, Math.PI * 2);
      ctx.fill();
      body.forEach((cell, i) => {
        ctx.fillStyle = i === 0 ? '#efffff' : i % 2 ? cyan : '#45c8ef';
        ctx.fillRect(cell % columns * size + 1, Math.floor(cell / columns) * size + 1, 14, 14);
      });
    },
  };
}

export function createPong(score: (player: number, computer: number) => void): Game {
  const width = 440, height = 260, half = 28, radius = 5;
  const clamp = (y: number) => Math.max(half, Math.min(height - half, y));
  let player = 130, computer = 130, playerScore = 0, computerScore = 0;
  let x = 220, y = 130, vx = 220, vy = 106;
  let input = 0, speed = 175;
  const dt = 1 / 120;

  return {
    interval: 1000 * dt,
    move(direction) {
      input = direction ? vectors[direction][1] : 0;
      // A tap shorter than one animation frame must still move the paddle.
      if (input) player = clamp(player + input * 15);
    },
    aim(fraction) { player = clamp(fraction * height); },
    difficulty(value) { speed = value; },
    step() {
      player = clamp(player + input * 305 * dt);
      const target = vx > 0 ? y : height / 2;
      computer = clamp(computer + Math.sign(target - computer) * Math.min(speed * dt, Math.abs(target - computer) * .09));
      x += vx * dt;
      y += vy * dt;
      if (y <= radius || y >= height - radius) {
        vy = -vy;
        y = Math.max(radius, Math.min(height - radius, y));
      }
      const left = vx < 0;
      const distance = left ? x : width - x;
      const offset = y - (left ? player : computer);
      if (distance <= 26 && distance >= 22 && Math.abs(offset) <= half + radius) {
        x = left ? 26 : width - 26;
        vx = -Math.sign(vx) * Math.min(385, Math.abs(vx) * 1.045);
        vy = offset * 8;
      }
      if (x < -radius || x > width + radius) {
        if (x < 0) computerScore++;
        else playerScore++;
        score(playerScore, computerScore);
        x = width / 2;
        y = height / 2;
        vx = left ? 220 : -220;
        vy = (Math.random() < .5 ? -1 : 1) * (90 + Math.random() * 65);
      }
    },
    draw(ctx) {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#b3caff50';
      for (let i = 0; i < height; i += 14) ctx.fillRect(219, i, 2, 7);
      ctx.fillStyle = cyan;
      ctx.fillRect(12, player - half, 9, half * 2);
      ctx.fillStyle = violet;
      ctx.fillRect(width - 21, computer - half, 9, half * 2);
      ctx.fillStyle = 'white';
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    },
  };
}
