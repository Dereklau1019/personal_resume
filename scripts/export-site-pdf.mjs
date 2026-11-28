import { spawn } from "node:child_process";
import { mkdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distIndex = path.join(root, "dist", "index.html");
const outputDir = path.join(root, "output");
const outputFile = path.join(outputDir, "derek-lau-resume.pdf");
const port = Number(process.env.PDF_PORT || 4173);

const html = await readFile(distIndex, "utf8").catch(() => {
  throw new Error("dist/index.html was not found. Run npm run build first.");
});

const iconHref = html.match(/href="([^"]*vite\.svg)"/);
const basePath = iconHref ? iconHref[1].replace(/vite\.svg$/, "") : "/";
const url = `http://127.0.0.1:${port}${basePath.startsWith("/") ? basePath : `/${basePath}`}`;
const viteBin = path.join(root, "node_modules", "vite", "bin", "vite.js");

const preview = spawn(
  process.execPath,
  [
    viteBin,
    "preview",
    "--host",
    "127.0.0.1",
    "--port",
    String(port),
    "--strictPort",
  ],
  { cwd: root, stdio: "inherit" },
);

let stopped = false;

const stopPreview = () => {
  if (stopped) {
    return;
  }

  stopped = true;

  if (!preview.killed) {
    preview.kill("SIGTERM");
  }
};

process.on("exit", stopPreview);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const waitForServer = async (target) => {
  const deadline = Date.now() + 45_000;
  let lastError = "no response";

  while (Date.now() < deadline) {
    if (preview.exitCode !== null) {
      throw new Error(
        `vite preview stopped before it was ready (code ${preview.exitCode}).`,
      );
    }

    try {
      const response = await fetch(target);
      if (response.ok) {
        return;
      }

      lastError = `HTTP ${response.status}`;
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
    }

    await wait(400);
  }

  throw new Error(`Timed out waiting for ${target}: ${lastError}`);
};

try {
  console.log(`Waiting for ${url}`);
  await waitForServer(url);
  await mkdir(outputDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });

  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1600 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });

    await page.addInitScript(() => {
      document.documentElement.dataset.pdfExport = "true";
    });
    await page.emulateMedia({ media: "screen" });
    await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
    await page.evaluate(async () => {
      document.documentElement.dataset.pdfExport = "true";
      await document.fonts.ready;
    });
    await page
      .waitForFunction(() =>
        [...document.images].every((image) => image.complete),
      )
      .catch(() => {
        console.warn("Continuing even though some images did not finish loading.");
      });
    await page.waitForTimeout(400);

    await page.pdf({
      path: outputFile,
      printBackground: true,
      width: "1440px",
      height: "1920px",
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
      scale: 1,
      preferCSSPageSize: false,
    });
  } finally {
    await browser.close();
  }

  const file = await stat(outputFile);
  console.log(`Wrote ${outputFile} (${file.size} bytes)`);
} finally {
  stopPreview();
}
