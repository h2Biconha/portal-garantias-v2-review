import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { EXAMPLE_DIAGRAMS_CATALOG } from '../services/svgDiagrams.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..', '..');
const OUT_DIR = path.join(ROOT_DIR, 'imagens_exemplo_garantia');
const PUBLIC_PHOTOS_DIR = path.join(ROOT_DIR, 'server', 'public', 'photos');

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const CDP_PORT = 9229;

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForDebugger(port, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const targets = await res.json();
        const pageTarget = targets.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (pageTarget) return pageTarget.webSocketDebuggerUrl;
      }
    } catch {
      // retry until Edge listens on CDP port
    }
    await sleep(150);
  }
  throw new Error('Timed out waiting for Edge CDP debugger');
}

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();

    ws.addEventListener('open', () => {
      resolve({
        send(method, params = {}) {
          return new Promise((res, rej) => {
            const id = nextId++;
            pending.set(id, { res, rej });
            ws.send(JSON.stringify({ id, method, params }));
          });
        },
        close() {
          ws.close();
        }
      });
    });

    ws.addEventListener('message', (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      }
    });

    ws.addEventListener('error', (err) => reject(err));
  });
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(PUBLIC_PHOTOS_DIR, { recursive: true });

  const userDataDir = path.join(ROOT_DIR, 'server', 'data', '.edge_headless_tmp');
  fs.mkdirSync(userDataDir, { recursive: true });

  const edgeProc = spawn(EDGE_PATH, [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${userDataDir}`,
    `--remote-debugging-port=${CDP_PORT}`,
    'about:blank'
  ], { stdio: 'ignore' });

  try {
    const wsUrl = await waitForDebugger(CDP_PORT);
    const cdp = await createCdpClient(wsUrl);

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 600,
      height: 400,
      deviceScaleFactor: 2,
      mobile: false
    });

    await cdp.send('Runtime.evaluate', {
      expression: `document.head.innerHTML = '<meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box;}html,body{width:600px;height:400px;overflow:hidden;background:#0A192F;}</style>';`
    });

    for (const item of EXAMPLE_DIAGRAMS_CATALOG) {
      const svgContent = item.renderSvg();
      await cdp.send('Runtime.evaluate', {
        expression: `(() => {
          document.body.innerHTML = ${JSON.stringify(svgContent)};
          const svg = document.querySelector('svg');
          const rects = Array.from(svg.querySelectorAll('rect')).map(r => ({
            el: r,
            x: parseFloat(r.getAttribute('x') || '0'),
            y: parseFloat(r.getAttribute('y') || '0'),
            w: parseFloat(r.getAttribute('width') || '0'),
            h: parseFloat(r.getAttribute('height') || '0')
          })).filter(r => r.w > 40 && r.w < 560 && r.h > 20 && r.h < 360);
          const texts = Array.from(svg.querySelectorAll('text'));
          for (const t of texts) {
            const anchor = t.getAttribute('text-anchor') || 'start';
            const y = parseFloat(t.getAttribute('y') || '0');
            const x = parseFloat(t.getAttribute('x') || '0');
            let fs = parseFloat(t.getAttribute('font-size') || '11');
            if (anchor === 'start') {
              let maxRight = 562;
              for (const other of texts) {
                if (other === t) continue;
                const oy = parseFloat(other.getAttribute('y') || '0');
                const ob = other.getBBox();
                if (Math.abs(oy - y) < 10 && ob.x > x + 20) {
                  maxRight = Math.min(maxRight, ob.x - 14);
                }
              }
              while (t.getBBox().x + t.getBBox().width > maxRight && fs > 6.5) {
                t.removeAttribute('letter-spacing');
                fs = Math.round((fs - 0.4) * 10) / 10;
                t.setAttribute('font-size', String(fs));
              }
            } else if (anchor === 'middle') {
              const container = rects
                .filter(r => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h)
                .sort((a, b) => (a.w * a.h) - (b.w * b.h))[0];
              if (container) {
                const maxW = container.w - 14;
                while (t.getBBox().width > maxW && fs > 6.5) {
                  t.removeAttribute('letter-spacing');
                  fs = Math.round((fs - 0.4) * 10) / 10;
                  t.setAttribute('font-size', String(fs));
                }
              }
            }
          }
          return svg.outerHTML;
        })()`
      });
      const evalSvg = await cdp.send('Runtime.evaluate', {
        expression: `document.querySelector('svg').outerHTML`,
        returnByValue: true
      });
      const fittedSvg = evalSvg?.result?.value || svgContent;
      fs.writeFileSync(path.join(OUT_DIR, `${item.filename}.svg`), fittedSvg, 'utf8');
      fs.writeFileSync(path.join(PUBLIC_PHOTOS_DIR, `${item.filename}.svg`), fittedSvg, 'utf8');
      await sleep(40);

      const pngShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
      const pngBuffer = Buffer.from(pngShot.data, 'base64');

      const jpgShot = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
      const jpgBuffer = Buffer.from(jpgShot.data, 'base64');

      fs.writeFileSync(path.join(OUT_DIR, `${item.filename}.png`), pngBuffer);
      fs.writeFileSync(path.join(OUT_DIR, `${item.filename}.jpg`), jpgBuffer);

      fs.writeFileSync(path.join(PUBLIC_PHOTOS_DIR, `${item.filename}.png`), pngBuffer);
      fs.writeFileSync(path.join(PUBLIC_PHOTOS_DIR, `${item.filename}.jpg`), jpgBuffer);

      for (const legacyFile of item.legacyNames || []) {
        const targetPath = path.join(PUBLIC_PHOTOS_DIR, legacyFile);
        if (legacyFile.endsWith('.png')) {
          fs.writeFileSync(targetPath, pngBuffer);
        } else {
          fs.writeFileSync(targetPath, jpgBuffer);
        }
      }

      console.log(`[OK] Rendered ${item.filename} (${pngBuffer.length} bytes PNG / ${jpgBuffer.length} bytes JPG)`);
    }

    cdp.close();
  } finally {
    edgeProc.kill();
    await sleep(300);
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // ignore Windows temporary file lock on exit
    }
  }
}

main().catch((err) => {
  console.error('[ERROR] Failed to generate example images:', err);
  process.exit(1);
});
