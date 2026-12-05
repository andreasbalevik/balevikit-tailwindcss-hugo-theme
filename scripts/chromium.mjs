import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

// Uses an existing Chromium installation; no browser package or download is required.
export async function withChromium(check) {
  const profile = mkdtempSync(join(tmpdir(), 'theme-header-'));
  const browser = spawn(process.env.CHROME_BIN, [
    '--headless=new', '--remote-debugging-pipe', `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check'
  ], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
  const exited = new Promise(resolve => browser.once('exit', resolve));
  const pending = new Map();
  let sequence = 0;
  let buffer = '';

  function rejectPending(error) {
    for (const request of pending.values()) {
      clearTimeout(request.timeout);
      request.reject(error);
    }
    pending.clear();
  }

  browser.on('error', rejectPending);
  browser.on('exit', () => rejectPending(new Error('Chromium exited before the check completed')));
  browser.stdio[3].on('error', rejectPending);
  browser.stdio[4].on('data', chunk => {
    buffer += chunk.toString();
    let end;

    while ((end = buffer.indexOf('\0')) !== -1) {
      const message = JSON.parse(buffer.slice(0, end));
      buffer = buffer.slice(end + 1);
      const request = pending.get(message.id);
      if (!request) continue;

      pending.delete(message.id);
      clearTimeout(request.timeout);
      if (message.error) request.reject(new Error(message.error.message));
      else request.resolve(message.result);
    }
  });

  function call(method, params = {}, sessionId) {
    const id = ++sequence;

    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`Chromium timed out: ${method}`));
      }, 10000);
      pending.set(id, { resolve, reject, timeout });
      browser.stdio[3].write(`${JSON.stringify({ id, method, params, sessionId })}\0`);
    });
  }

  try {
    const { targetId } = await call('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await call('Target.attachToTarget', { targetId, flatten: true });
    const page = (method, params) => call(method, params, sessionId);
    await page('Page.enable');
    await check(page);
  } finally {
    for (const request of pending.values()) clearTimeout(request.timeout);
    if (browser.pid && browser.exitCode === null && browser.signalCode === null) {
      browser.kill('SIGTERM');
      await exited;
    }
    rmSync(profile, { recursive: true, force: true });
  }
}
