/* FT-991A co7wt blend patcher. Everything runs in the browser; no file is sent anywhere.
 * Copyright (C) 2026 Pavel Milanes, CO7WT
 * SPDX-License-Identifier: GPL-3.0-or-later
 * This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the
 * Free Software Foundation, either version 3 of the License, or (at your option) any later version. It comes WITHOUT ANY WARRANTY; without even
 * the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See <https://www.gnu.org/licenses/>.
 *
 * The .SFL file format and its key table (KEY) come from fregster/FT991-A, https://github.com/fregster/FT991-A, and keep this licence:
 *
 * MIT License
 *
 * Copyright (c) 2026 Paul Fryer
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * core: checksums, Yaesu's .SFL format, patching. Works in Node too, for the tests. Below it: the page. */
"use strict";
const core = (() => {
  const SIZE = 0x60000;
  const KEY = [30, 39, 27, 18, 17, 22, 25, 23, 36, 37, 41, 28, 13, 11, 6, 4, 3, 1, 2, 5, 7, 12,
    14, 15, 24, 29, 32, 34, 42, 43, 8, 9, 10, 16, 19, 20, 21, 26, 31, 33, 40, 35, 38];

  function md5(data) {
    const s = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21], k = new Int32Array(64), w = new Int32Array(16);
    for (let i = 0; i < 64; i++) k[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296);
    const n = data.length, m = new Uint8Array(((n + 8 >> 6) + 1) * 64), v = new DataView(m.buffer);
    m.set(data);
    m[n] = 128;
    v.setUint32(m.length - 8, n * 8 >>> 0, true);
    v.setUint32(m.length - 4, Math.floor(n / 536870912), true);
    let a0 = 0x67452301, b0 = 0xefcdab89 | 0, c0 = 0x98badcfe | 0, d0 = 0x10325476;
    for (let p = 0; p < m.length; p += 64) {
      for (let i = 0; i < 16; i++) w[i] = v.getInt32(p + 4 * i, true);
      let a = a0, b = b0, c = c0, d = d0;
      for (let i = 0; i < 64; i++) {
        let f, g;
        if (i < 16) { f = b & c | ~b & d; g = i; }
        else if (i < 32) { f = d & b | ~d & c; g = 5 * i + 1 & 15; }
        else if (i < 48) { f = b ^ c ^ d; g = 3 * i + 5 & 15; }
        else { f = c ^ (b | ~d); g = 7 * i & 15; }
        f = f + a + k[i] + w[g] | 0;
        a = d; d = c; c = b;
        const r = s[(i >> 4) * 4 + (i & 3)];
        b = b + (f << r | f >>> 32 - r) | 0;
      }
      a0 = a0 + a | 0; b0 = b0 + b | 0; c0 = c0 + c | 0; d0 = d0 + d | 0;
    }
    const out = new DataView(new ArrayBuffer(16));
    [a0, b0, c0, d0].forEach((x, i) => out.setInt32(4 * i, x, true));
    return [...new Uint8Array(out.buffer)].map(x => x.toString(16).padStart(2, "0")).join("");
  }

  const text = b => { let s = ""; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return s; };
  const bytes = s => Uint8Array.from(s, c => c.charCodeAt(0));
  const hex = s => Uint8Array.from(s.match(/../g) || [], x => parseInt(x, 16));

  /* The key runs on over all lines; the first two characters of the first line are outside it. */
  function shift(lines, sign) {
    let k = 0;
    return lines.map((x, i) => {
      const skip = i ? 0 : 2;
      let out = x.slice(0, skip);
      for (let j = skip; j < x.length; j++) out += String.fromCharCode(x.charCodeAt(j) + sign * KEY[k++ % 43] & 255);
      return out;
    });
  }
  function record(kind, at, data) {
    const n = kind + 1, b = [n + data.length + 1];
    for (let i = n - 1; i >= 0; i--) b.push(at >>> 8 * i & 255);
    b.push(...data);
    b.push(~b.reduce((s, x) => s + x, 0) & 255);
    return `S${kind}` + b.map(x => x.toString(16).padStart(2, "0")).join("").toUpperCase();
  }
  const SUM = /(\[CHECK SUM\]\s+)([0-9A-F]{8})(\(00000-5FFFF\))/;
  const total = img => img.reduce((s, x) => s + x, 0);

  function readSfl(raw) {
    const s = text(raw);
    if (!s.endsWith("\r\n")) throw Error("the end of the file is missing");
    const lines = s.slice(0, -2).split("\r\n"), n = lines.findIndex(x => x && x[0] !== ";");
    if (n < 0 || !lines[n].startsWith("VS")) throw Error("not a MAIN update file");
    const head = lines.slice(0, n), rec = shift(lines.slice(n), -1), img = new Uint8Array(SIZE).fill(255);
    rec.slice(1).forEach((r, i) => {
      if (!/^S[1289]([0-9A-F]{2})+$/.test(r)) throw Error(`record ${i + 2} does not decode`);
      const b = hex(r.slice(2)), kind = +r[1];
      if (b[0] !== b.length - 1 || (b.reduce((a, x) => a + x, 0) & 255) !== 255) throw Error(`record ${i + 2} is damaged`);
      if (kind > 2) return;
      let at = 0;
      for (let j = 1; j < 2 + kind; j++) at = at * 256 + b[j];
      const d = b.subarray(2 + kind, -1);
      if (at + d.length > SIZE) throw Error(`record ${i + 2} is outside the flash`);
      img.set(d, at);
    });
    const sum = SUM.exec(head.join("\n"));
    if (!sum || parseInt(sum[2], 16) !== total(img)) throw Error("the byte sum does not match");
    return { head, rec, img };
  }

  /* The original's records with the new bytes, and more records of up to 16 bytes for code in flash that was empty. */
  function packSfl(original, image) {
    const { head, rec, img } = readSfl(original), data = [], seen = new Uint8Array(SIZE);
    for (const r of rec.slice(1)) {
      const kind = +r[1];
      if (kind > 2) continue;
      const b = hex(r.slice(2));
      let at = 0;
      for (let j = 1; j < 2 + kind; j++) at = at * 256 + b[j];
      const n = b[0] - kind - 2;
      data.push([at, record(kind, at, image.subarray(at, at + n))]);
      seen.fill(1, at, at + n);
    }
    for (let a = 0; a < SIZE; a += 16) {
      let first = -1, last = -1;
      for (let i = a; i < a + 16; i++) if (!seen[i] && image[i] !== 255) { if (first < 0) first = i; last = i; }
      if (first >= 0) data.push([first, record(a < 0x10000 ? 1 : 2, first, image.subarray(first, last + 1))]);
    }
    data.sort((x, y) => x[0] - y[0]);
    const sum = total(image).toString(16).toUpperCase().padStart(8, "0");
    const top = head.join("\n").replace(SUM, (m, a, b, c) => a + sum + c).split("\n");
    const tail = rec.slice(1).filter(r => +r[1] > 2);
    const out = bytes([...top, ...shift([rec[0], ...data.map(x => x[1]), ...tail], 1)].join("\r\n") + "\r\n"), back = readSfl(out).img;
    if (img.length !== SIZE || back.some((x, i) => x !== image[i])) throw Error("the new file does not read back correctly");
    return out;
  }

  function apply(data, zones) {
    const out = data.slice();
    for (const z of zones) {
      const b = hex(z.new), at = parseInt(z.at, 16);
      if (b.length !== z.length || at + b.length > out.length) throw Error("the patch list is damaged");
      out.set(b, at);
    }
    return out;
  }

  /* Original file and release -> patched file. Nothing leaves here unless every checksum is right. */
  function patch(db, release, part, data) {
    const o = db.original[part], r = release[part];
    if (data.length !== o.size || md5(data) !== o.md5) throw Error("this is not Yaesu's original file");
    let out;
    if (part === "main") {
      const { img } = readSfl(data);
      if (md5(img) !== o.decoded_md5) throw Error("the original does not decode correctly");
      out = packSfl(data, apply(img, r.zones));
    } else out = apply(data, r.zones);
    if (out.length !== r.size || md5(out) !== r.md5) throw Error("the MD5 of the result is wrong");
    return out;
  }

  /* What is this file? -> {part, state: "ok" | "done" | "bad", text} */
  function identify(db, name, data) {
    const sum = md5(data), head = text(data.subarray(0, 700)), o = db.original;
    const bad = t => ({ part: null, state: "bad", text: t, md5: sum });
    for (const part of ["main", "tft"]) {
      if (sum === o[part].md5) return { part, state: "ok", text: `Yaesu's original ${part.toUpperCase()} ${o[part].version}`, md5: sum };
      for (const r of db.releases) if (sum === r[part].md5) return { part, state: "done", md5: sum,
        text: `This is already the patched ${part.toUpperCase()} v${r[part].version}, complete and correct. To patch, use Yaesu's original file.` };
    }
    if (!data.length) return bad("The file is empty. Download it again from Yaesu.");
    if (head.startsWith("PK")) return bad("This ZIP file is damaged. Download it again from Yaesu.");
    if (head.startsWith("MZ")) return bad("This is a Windows program, not a firmware file. Choose the .SFL and the .bin file.");
    if (/\.dat$/i.test(name) || /^AH067_V01/i.test(name)) return bad("This looks like the DSP firmware. It is not changed by this patcher and not needed here.");
    if (head.includes("[PRODUCT NAME]")) {
      const p = /\[PRODUCT NAME\]\s+(\S+)/.exec(head), v = /\[FIRM Version\]\s+V(\d\d)(\d\d)/.exec(head);
      if (p && p[1] !== "FT-991A") return bad(`This is firmware for the ${p[1]}. Only the FT-991A is supported. Do not use it here.`);
      if (v && v[1] + v[2] !== "0207") return bad(`This is MAIN V${v[1]}-${v[2]}. Only V02-07 can be patched. Get V02-07 from Yaesu.`);
      return bad("This is a MAIN V02-07 file, but it is changed or damaged (wrong MD5). Download it again from Yaesu.");
    }
    if (data.length === o.main.decoded_size && sum === o.main.decoded_md5) return bad("This is MAIN already unpacked to a .bin. Choose Yaesu's AH067_V0207.SFL.");
    if (data.length === o.tft.size) return bad("This has the size of a TFT file, but it is another version, changed or damaged (wrong MD5). Only Yaesu's original V02-00 can be patched.");
    return bad("Unknown file (wrong MD5). Needed are Yaesu's AH067_V0207.SFL and TFT_AH067M_V02-00.bin.");
  }
  /* ---- ZIP: only the parts needed are read, so a big package is no problem ---- */
  const isZip = b => b.length > 3 && b[0] === 0x50 && b[1] === 0x4b && (b[2] === 3 && b[3] === 4 || b[2] === 5 && b[3] === 6);
  const part = async (blob, a, b) => new Uint8Array(await blob.slice(a, b).arrayBuffer());

  /* Blob -> [{name, size, read()}] */
  async function zipList(blob) {
    const from = Math.max(0, blob.size - 65557), tail = await part(blob, from, blob.size), t = new DataView(tail.buffer);
    let e = tail.length - 22;
    while (e >= 0 && !(t.getUint32(e, true) === 0x06054b50 && e + 22 + t.getUint16(e + 20, true) <= tail.length)) e--;
    if (e < 0) throw Error("the ZIP is incomplete");
    const count = t.getUint16(e + 10, true), length = t.getUint32(e + 12, true), start = t.getUint32(e + 16, true);
    if (count === 0xffff || start === 0xffffffff) throw Error("this kind of ZIP is not supported");
    const extra = from + e - length - start;                                   /* data in front of the ZIP */
    if (extra < 0) throw Error("the ZIP is incomplete");
    const dir = await part(blob, start + extra, start + extra + length), d = new DataView(dir.buffer), list = [];
    for (let i = 0, p = 0; i < count; i++) {
      if (p + 46 > dir.length || d.getUint32(p, true) !== 0x02014b50) throw Error("the ZIP is damaged");
      const flags = d.getUint16(p + 8, true), method = d.getUint16(p + 10, true), packed = d.getUint32(p + 20, true), size = d.getUint32(p + 24, true),
        n = d.getUint16(p + 28, true), at = d.getUint32(p + 42, true) + extra, name = new TextDecoder().decode(dir.subarray(p + 46, p + 46 + n));
      p += 46 + n + d.getUint16(p + 30, true) + d.getUint16(p + 32, true);
      if (/[\\/]$/.test(name)) continue;
      list.push({ name: name.split(/[\\/]/).pop(), size, async read() {
        if (flags & 1) throw Error("it is protected with a password");
        const h = await part(blob, at, at + 30), v = new DataView(h.buffer);
        if (h.length < 30 || v.getUint32(0, true) !== 0x04034b50) throw Error("the ZIP is damaged");
        const begin = at + 30 + v.getUint16(26, true) + v.getUint16(28, true), raw = blob.slice(begin, begin + packed);
        let out;
        if (method === 0) out = new Uint8Array(await raw.arrayBuffer());
        else if (method === 8) {
          if (typeof DecompressionStream === "undefined") throw Error("this browser cannot open ZIP files. Unpack it yourself, or update the browser");
          try { out = new Uint8Array(await new Response(raw.stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()); }
          catch { throw Error("the ZIP is damaged"); }
        } else throw Error("this kind of ZIP is not supported");
        if (out.length !== size) throw Error("the ZIP is damaged");
        return out;
      } });
    }
    return list;
  }

  /* A file or a ZIP -> {found: [{part, data, text, md5, name}], problems: [text]}. In a ZIP, also in ZIPs inside it, the needed files are
   * chosen by MD5, whatever their name or folder. Other files in it are only mentioned when nothing needed is there. */
  async function open(db, name, blob, depth = 0) {
    const found = [], problems = [], head = await part(blob, 0, 4);
    if (!isZip(head)) {
      if (blob.size > 20e6) return { found, problems: ["This file is far too big to be firmware of this radio."] };
      const data = await part(blob, 0, blob.size), id = identify(db, name, data);
      if (id.state === "ok") found.push({ part: id.part, data, text: id.text, md5: id.md5, name });
      else problems.push(id.text);
      return { found, problems };
    }
    if (depth > 3) return { found, problems: ["There are too many ZIPs inside each other. Unpack them yourself."] };
    let list;
    try { list = await zipList(blob); } catch (e) { return { found, problems: [`This ZIP cannot be opened: ${e.message}. Download it again, or unpack it yourself.`] }; }
    const other = [];
    for (const f of list) {
      const zip = /\.zip$/i.test(f.name), wanted = /\.(sfl|bin)$/i.test(f.name) || Object.values(db.original).some(o => o.size === f.size);
      if (!zip && (!wanted || f.size > 20e6) || f.size > 300e6) continue;
      let r;
      try { r = await open(db, f.name, new Blob([await f.read()]), depth + 1); }
      catch (e) { r = { found: [], problems: [`Cannot be read: ${e.message}.`] }; }
      for (const x of r.found) if (!found.some(y => y.part === x.part)) found.push(x);
      other.push(...r.problems.map(t => `${f.name}: ${t}`));
    }
    if (!found.length) problems.push("Neither of the two needed files is in this ZIP." + (other.length ? " It has " + other.slice(0, 4).join(" ") : " Get the FT-991A firmware package from Yaesu."));
    return { found, problems };
  }
  return { md5, readSfl, packSfl, apply, patch, identify, open };
})();

if (typeof module !== "undefined") module.exports = core;
else document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id), PARTS = ["main", "tft"], NAMES = { main: "MAIN", tft: "TFT" };
  let db = null, urls = [], busy = false;
  const files = { main: null, tft: null };

  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };
  const release = () => db.releases.find(r => r.id === document.querySelector("input[name=release]:checked")?.value);

  function clearResult() {
    urls.forEach(URL.revokeObjectURL);
    urls = [];
    $("result").hidden = true;
    $("downloads").replaceChildren();
    $("error").hidden = true;
  }
  function refresh() {
    const missing = [], boxes = [...document.querySelectorAll("#agree input")], open = boxes.filter(b => !b.checked).length;
    if (open) missing.push(`tick ${open === boxes.length ? "all" : "the last"} ${open === 1 ? "box" : open + " boxes"} in step 1`);
    if (db && !release()) missing.push("choose a version in step 2");
    for (const p of PARTS) if (!files[p]) missing.push(`add ${db ? db.original[p].name : NAMES[p]}`);
    $("patch").disabled = busy || !db || missing.length > 0;
    $("todo").textContent = missing.length ? "Still to do: " + missing.join("; ") + "." : "Everything is ready.";
  }
  function show(part, state, title, note) {
    const s = $("slot-" + part);
    s.dataset.state = state;
    s.querySelector(".state").textContent = title;
    s.querySelector(".note").textContent = note;
  }
  function reset(part) {
    files[part] = null;
    show(part, "empty", "Not added yet", `Needed: ${db.original[part].name}, MD5 ${db.original[part].md5}`);
  }

  async function take(list) {
    if (busy) return;
    busy = true;
    clearResult();
    $("messages").replaceChildren();
    $("pick").disabled = $("patch").disabled = true;
    $("pick").textContent = "Reading";
    try {
    for (const f of list) {
      const say = t => { const li = el("li"); li.append(el("strong", "", f.name + ": "), t); $("messages").append(li); };
      let r;
      try { r = await core.open(db, f.name, f); } catch { say("The browser could not read this file. If it is a folder, open it and choose the files."); continue; }
      for (const x of r.found) {
        files[x.part] = x.data;
        show(x.part, "ok", "Correct file", `${x.text}${x.name === f.name ? "" : `, ${x.name} from ${f.name}`}. MD5 ${x.md5} matches.`);
      }
      r.problems.forEach(say);
    }
    } finally {
      busy = false;
      $("pick").disabled = false;
      $("pick").textContent = "Choose files";
      refresh();
    }
  }

  /* A new issue with the versions filled in. Nothing is sent until the user submits it on GitHub. */
  function reportLink(r) {
    const v = `MAIN v${r.main.version}, TFT v${r.tft.version}`, u = new URL($("report").href.split("?")[0]);
    u.searchParams.set("title", `Feedback: ${v}`);
    u.searchParams.set("body", [`**Version:** ${v}`, "", "**Result:** works / works with problems / does not work", "", "**What did you flash?** TFT only / MAIN and TFT", "",
      "**Which programs and file names did you use to flash?**", "", "**What did you test, and what happened?**", "", "**If something failed:** at which step, and what did the program and the radio show?", "",
      "_Please do not attach firmware files, neither Yaesu's nor patched ones._", ""].join("\n"));
    return u.href;
  }

  function run() {
    clearResult();
    const r = release();
    if (!r || $("patch").disabled) return;
    try {
      const out = PARTS.map(p => [p, core.patch(db, r, p, files[p])]);            /* both or nothing */
      for (const [p, data] of out) {
        const url = URL.createObjectURL(new Blob([data], { type: "application/octet-stream" })), box = el("div", "file"), a = el("a", "button", `Download ${r[p].name}`);
        urls.push(url);
        a.href = url;
        a.download = r[p].name;
        a.id = "get-" + p;
        box.append(el("h3", "", `${NAMES[p]} v${r[p].version}`), a, el("p", "sum", `MD5 ${r[p].md5}` + (r[p].checksum ? `, CHECK SUM in YFSW024: ${r[p].checksum}` : "")));
        $("downloads").append(box);
      }
      $("resulttext").textContent = r.tested ? "Both files are patched and their MD5 is correct." :
        "Both files are patched and their MD5 is correct. This version has not been tested on a radio yet: you would be one of the first.";
      $("report").href = reportLink(r);
      $("result").hidden = false;
      $("result").focus();
      $("result").scrollIntoView({ block: "start" });
    } catch (e) {
      $("error").textContent = `Stopped, nothing to download: ${e.message}. Do not flash anything. Reload the page and try again.`;
      $("error").hidden = false;
    }
  }

  fetch("patches.json", { cache: "no-cache" }).then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).then(d => {
    db = d;
    for (const r of db.releases) {
      const l = el("label", "release"), i = el("input"), t = el("span");
      i.type = "radio"; i.name = "release"; i.value = r.id; i.id = "release-" + r.id.replace(/\W/g, "-");
      i.checked = r === db.releases.filter(x => x.tested).pop();            // the newest one confirmed on a radio
      i.addEventListener("change", () => { clearResult(); refresh(); });
      t.append(el("strong", "", `MAIN v${r.main.version} and TFT v${r.tft.version}`), el("em", r.tested ? "good" : "wait", r.tested ? "Confirmed on a radio" : "Not tested on a radio yet"), el("span", "", r.text));
      l.append(i, t);
      $("releases").append(l);
    }
    PARTS.forEach(reset);
    for (const p of PARTS) $("zones").append(...db.releases.map(r => {
      const li = el("li"), n = r[p].zones.reduce((s, z) => s + z.length, 0);
      li.textContent = `${NAMES[p]} v${r[p].version}: ${n.toLocaleString("en")} bytes in ${r[p].zones.length} places. Original MD5 ${db.original[p].md5}, patched MD5 ${r[p].md5}.`;
      return li;
    }));
    $("pick").disabled = false;
    refresh();
  }).catch(() => {
    $("error").textContent = "The patch list could not be loaded. Open this page from its web address, not as a file on your disk, and reload it.";
    $("error").hidden = false;
  });

  document.querySelectorAll("#agree input").forEach(b => { b.checked = false; b.addEventListener("change", refresh); });
  $("pick").addEventListener("click", () => $("input").click());
  $("input").addEventListener("change", e => { const l = [...e.target.files]; e.target.value = ""; take(l); });
  $("patch").addEventListener("click", run);
  const drop = $("drop");
  let depth = 0;
  for (const t of ["dragenter", "dragover", "dragleave", "drop"]) window.addEventListener(t, e => {        /* a file dropped beside the box must not leave the page */
    e.preventDefault();
    depth = t === "dragenter" ? depth + 1 : t === "dragleave" ? Math.max(0, depth - 1) : t === "drop" ? 0 : depth;
    drop.classList.toggle("over", depth > 0);
    if (t === "drop" && db) take([...e.dataTransfer.files]);
  });
  refresh();
});
