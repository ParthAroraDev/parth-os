import test from 'node:test';
import assert from 'node:assert/strict';
import { createPong, createSnake } from '../src/games/engines.ts';

function tick(game, count) {
  for (let i = 0; i < count; i++) game.step();
}

// Record the positions painted by the engine without a browser or a GPU.
function board(game) {
  const boxes = [];
  game.draw({
    clearRect() {}, beginPath() {}, arc() {}, fill() {},
    fillRect(x, y, w, h) { if (w > 2) boxes.push([x, y, w, h]); },
  });
  return boxes;
}

test('Snake rejects reversal, collects the first food and grows', () => {
  const scores = [];
  const game = createSnake(score => scores.push(score), assert.fail);
  game.move('left');
  tick(game, 5);
  assert.deepEqual(scores, [10]);
  assert.equal(board(game).length, 4);
});

test('Snake queues two swipes and wraps on both axes', () => {
  const game = createSnake(() => {}, assert.fail);
  game.move('up');
  game.move('left');
  tick(game, 11);
  assert.deepEqual(board(game)[0].slice(0, 2), [385, 113]);
  game.move('up');
  tick(game, 8);
  assert.deepEqual(board(game)[0].slice(0, 2), [385, 257]);
});

test('Pong clamps drag input and registers taps between frames', () => {
  const game = createPong(assert.fail);
  game.aim(-.5);
  assert.equal(board(game)[0][1], 0);
  game.aim(1.5);
  assert.equal(board(game)[0][1], 204);
  game.move('up');
  game.move(null);
  tick(game, 5);
  assert.equal(board(game)[0][1], 189);
});

test('Pong changes tracking speed with difficulty and scores a missed return', () => {
  const scores = [];
  const slow = createPong((...score) => scores.push(score));
  const fast = createPong(assert.fail);
  slow.difficulty(85);
  fast.difficulty(245);
  tick(slow, 45);
  tick(fast, 45);
  assert.ok(board(fast)[1][1] > board(slow)[1][1]);
  slow.difficulty(0);
  tick(slow, 90);
  assert.deepEqual(scores, [[1, 0]]);
});
