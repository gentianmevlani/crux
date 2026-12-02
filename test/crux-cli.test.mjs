import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';

const PKG_ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const CLI = path.join(PKG_ROOT, 'bin', 'islx-crux.mjs');

test('crux CLI supports --version, --help, and xray on standalone TypeScript', () => {
  const ver = execFileSync(process.execPath, [CLI, '--version'], { encoding: 'utf8' }).trim();
  assert.equal(ver, '1.0.0');

  const help = execFileSync(process.execPath, [CLI, '--help'], { encoding: 'utf8' });
  assert.match(help, /crux xray/);
  assert.match(help, /crux git-merge-guard/);

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'crux-xray-'));
  const sample = path.join(dir, 'refund.ts');
  fs.writeFileSync(
    sample,
    `export function computeRefundCents(daysElapsed: number, amountCents: number): number {
  if (daysElapsed <= 30) return amountCents;
  return 0;
}\n`,
  );
  const out = JSON.parse(execFileSync(process.execPath, [CLI, 'xray', sample], { encoding: 'utf8' }));
  assert.equal(out.command, 'islx-crux xray');
  assert.ok(out.synthesizedPerturbationCount > 0);
  assert.ok(Array.isArray(out.cruxes));
});

test('crux mcp responds to JSON-RPC initialize and hides commercial vicRegistryDir', async () => {
  const child = spawn(process.execPath, [CLI, 'mcp'], { stdio: ['pipe', 'pipe', 'pipe'] });
  const lines = [];
  child.stdout.setEncoding('utf8');
  let buf = '';
  const gotTwo = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('MCP timeout')), 5000);
    child.stdout.on('data', (chunk) => {
      buf += chunk;
      const parts = buf.split('\n');
      buf = parts.pop() || '';
      for (const line of parts) {
        if (line.trim()) lines.push(JSON.parse(line));
      }
      if (lines.length >= 2) {
        clearTimeout(timer);
        resolve();
      }
    });
  });

  child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'test', version: '1.0' } } }) + '\n');
  child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} }) + '\n');
  await gotTwo;
  child.kill();

  assert.equal(lines[0].id, 1);
  const tools = lines[1].result.tools;
  assert.ok(tools.some((t) => t.name === 'crux_xray_draft'));
  const prTool = tools.find((t) => t.name === 'crux_pr_receipt');
  assert.equal('vicRegistryDir' in (prTool.inputSchema.properties || {}), false);
});
