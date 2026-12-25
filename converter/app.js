// Poo-Stitch Converter: an SVG, planned and written as a DST, all on this device.
import init, { Studio } from "./pkg/editor/zigzag_editor.js";

const $ = (id) => document.getElementById(id);
const fileInput = $("file");
const pickLabel = $("pick-label");
const fileName = $("file-name");
const preview = $("preview");
const previewImg = $("preview-img");
const widthInput = $("width");
const convert = $("convert");
const statusLine = $("status");
const result = $("result");
const resultName = $("result-name");
const resultStats = $("result-stats");
const resultIssues = $("result-issues");
const download = $("download");
const share = $("share");

let svg = null; // { name, text }
let out = null; // { name, bytes }
let studio = null;
let busy = false;
let previewUrl = null;
let downloadUrl = null;

// A failed load leaves `ready` false rather than throwing again on every use.
const ready = init()
  .then(() => {
    studio = new Studio();
    setStatus("");
    return true;
  })
  .catch((e) => {
    setStatus(`The converter couldn't load. ${message(e)}`, true);
    return false;
  });

const message = (e) => (e && e.message ? e.message : String(e));

function setStatus(text, error = false) {
  statusLine.textContent = text;
  statusLine.classList.toggle("error", error);
}

function hideResult() {
  result.hidden = true;
  out = null;
  if (downloadUrl) {
    URL.revokeObjectURL(downloadUrl);
    downloadUrl = null;
  }
}

fileInput.addEventListener("change", async () => {
  const file = fileInput.files && fileInput.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    if (!/<svg[\s>]/i.test(text)) throw new Error("That file doesn't look like an SVG.");
    svg = { name: file.name, text };
    pickLabel.textContent = "Choose another SVG";
    fileName.textContent = file.name;
    fileName.hidden = false;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = URL.createObjectURL(file);
    previewImg.src = previewUrl;
    preview.hidden = false;
    hideResult();
    convert.disabled = false;
    setStatus("");
  } catch (e) {
    svg = null;
    convert.disabled = true;
    preview.hidden = true;
    setStatus(message(e), true);
  }
});

function widthMm() {
  const n = Number(String(widthInput.value).replace(",", "."));
  const w = Number.isFinite(n) ? Math.min(500, Math.max(5, n)) : 80;
  widthInput.value = String(Math.round(w * 10) / 10);
  return w;
}

convert.addEventListener("click", async () => {
  if (!svg || busy) return;
  busy = true;
  convert.disabled = true;
  hideResult();
  setStatus("Converting…");
  // Let the status draw before the wasm gets the main thread.
  await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
  try {
    if (!(await ready) || !studio) throw new Error("The converter isn't ready yet.");
    studio.clear();
    studio.add_svg(svg.text, 0, 0, widthMm());
    const info = JSON.parse(studio.plan());
    if (!info.stitches) {
      throw new Error(
        "That SVG has no stitches in it. Text in a font this device doesn't have can do that: outline the text first.",
      );
    }
    const bytes = studio.export("dst");
    showResult(svg.name, info, bytes);
    setStatus("");
  } catch (e) {
    setStatus(message(e), true);
  } finally {
    busy = false;
    convert.disabled = false;
  }
});

function dstName(svgName) {
  const base = svgName
    .replace(/\.svg$/i, "")
    .replace(/[^\p{L}\p{N}._-]+/gu, "-")
    .replace(/^[-.]+|[-.]+$/g, "");
  return `${base || "design"}.dst`;
}

function showResult(svgName, info, bytes) {
  out = { name: dstName(svgName), bytes };
  const blob = new Blob([bytes], { type: "application/octet-stream" });
  if (downloadUrl) URL.revokeObjectURL(downloadUrl);
  downloadUrl = URL.createObjectURL(blob);
  download.href = downloadUrl;
  download.download = out.name;
  resultName.textContent = out.name;

  const b = info.bounds;
  const size = b ? `${(b[2] - b[0]).toFixed(1)} × ${(b[3] - b[1]).toFixed(1)} mm` : "";
  const threads = info.blocks ? info.blocks.length : 0;
  resultStats.textContent = [
    `${Number(info.stitches).toLocaleString()} stitches`,
    size,
    `${threads} thread${threads === 1 ? "" : "s"}`,
    `${Number(info.thread_m).toFixed(1)} m of thread`,
  ]
    .filter(Boolean)
    .join(" · ");

  const issues = info.issues ? info.issues.length : 0;
  resultIssues.textContent = issues
    ? `${issues} thing${issues === 1 ? "" : "s"} the checker would look at before sewing.`
    : "";
  resultIssues.hidden = !issues;

  const file = new File([bytes], out.name, { type: "application/octet-stream" });
  share.hidden = !(navigator.canShare && navigator.canShare({ files: [file] }));

  result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

share.addEventListener("click", async () => {
  if (!out) return;
  const file = new File([out.bytes], out.name, { type: "application/octet-stream" });
  try {
    await navigator.share({ files: [file], title: "Poo-Stitch Converter" });
  } catch (e) {
    if (e.name !== "AbortError") setStatus(message(e), true);
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Offline use is a bonus; converting works without it.
    });
  });
}
