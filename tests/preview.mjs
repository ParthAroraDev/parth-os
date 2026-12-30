import { chromium } from 'playwright-core';
import { preview } from 'vite';
import { createServer } from 'node:net';
import { once } from 'node:events';

export async function withPreview(test, debug = false) {
  const server = await preview({
    build: { outDir: process.env.AUDIT_DIST || 'dist' },
    preview: { host: '127.0.0.1', port: 0, open: false },
  });
  let browser;
  try {
    const url = 'http://127.0.0.1:' + server.httpServer.address().port + server.config.base;
    let port;
    if (debug) {
      const socket = createServer().listen(0, '127.0.0.1');
      await once(socket, 'listening');
      port = socket.address().port;
      socket.close();
      await once(socket, 'close');
    }
    browser = await chromium.launch({
      channel: process.env.BROWSER_CHANNEL || (process.platform === 'win32' ? 'msedge' : 'chrome'),
      args: debug ? ['--remote-debugging-port=' + port] : [],
    });
    await test(browser, url, port);
  } finally {
    await browser?.close();
    await server.close();
  }
}
