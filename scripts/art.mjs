import sharp from "sharp";
import fs from "node:fs";
import * as T from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
const out = "public/art/";
const dir = process.argv[2];
for (const [name, n] of [
  ["people", 2],
  ["products", 3],
  ["desks", 2],
]) {
  const pic = sharp(dir + "/" + name + ".png"),
    { width, height } = await pic.metadata();
  for (let i = 0; i < n * n; i++) {
    const desk = name === "desks",
      x = desk ? [0, 512, 0, 542][i] / 1024 : (i % n) / n,
      y = desk && i > 1 ? 0.52 : Math.floor(i / n) / n;
    let w = desk ? [512, 512, 542, 482][i] / 1024 : 1 / n,
      h = desk ? (i < 2 ? 0.52 : 0.48) : 1 / n;
    await pic
      .clone()
      .extract({
        left: Math.floor(width * x) + 3,
        top: Math.floor(height * y) + 3,
        width: Math.floor(width * w) - 6,
        height: Math.floor(height * h) - 6,
      })
      .webp({ quality: 88 })
      .toFile(out + name + i + ".webp");
  }
}
const layers = {
  person:
    "M23 369Q23 350 44 350L204 350 236 332 307 307 340 276 339 254 330 246 326 235 316 227 314 220 303 210 295 191 286 181 283 169 274 161 270 142 263 133 262 113 269 84 279 57 310 19 364 0 399 7 444 26 493 61 508 102 510 145 496 177 478 233 471 246 474 265 488 269 521 307Q592 336 630 363L658 403 674 448 678 476 651 484Q600 494 613 551L637 622Q645 650 679 643Q671 692 628 724L602 728 607 760 563 761 516 753 473 761 424 770 390 790 348 775 280 755 231 765 185 784 149 778 166 729 178 703Q136 707 130 666Q110 640 124 597L110 586 105 575 60 566 48 555Z",
  parcel:
    "M25 128Q23 116 39 110L149 71Q156 69 163 72L219 94Q227 96 227 111L229 166Q229 177 219 182L108 239Q101 243 92 238L39 198Q35 195 34 184Z",
  key: "M611 551Q601 500 642 485L719 464Q750 456 758 484L784 562Q794 612 765 621L676 644Q647 651 637 624Z",
  arrow:
    "M525 291Q624 279 697 144L664 147 661 122 748 62 772 66 775 175 762 183 741 169Q668 309 549 311L527 308Z",
  ink: "M190 24H247V83H190Z M700 270H755V335H700Z M8 571H45V618H8Z",
};
for (const [k, d] of Object.entries(layers)) {
  let mask = Buffer.from(
    '<svg width="1254" height="1254" viewBox="0 0 800 800"><path fill="white" d="' +
      d +
      '"/></svg>',
  );
  await sharp(dir + "/founder.webp")
    .composite([{ input: mask, blend: "dest-in" }])
    .webp({ quality: 91 })
    .toFile(out + k + ".webp");
  await sharp(out + k + ".webp")
    .resize(680)
    .webp({ quality: 80 })
    .toFile(out + k + "-sm.webp");
}

await sharp(dir + "/founder.webp")
  .extract({ left: 140, top: 455, width: 155, height: 85 })
  .webp({ quality: 95 })
  .toFile(out + "grain.webp");
class Reader {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((r) => {
      this.result = r;
      this.onloadend();
    });
  }
}
globalThis.FileReader = Reader;
let g = new T.Group();
function mesh(name, geometry) {
  let obj = new T.Mesh(
    geometry,
    new T.MeshBasicMaterial({ side: T.DoubleSide }),
  );
  obj.name = name;
  g.add(obj);
}
let box = new T.BufferGeometry();
const p = [
  [32, 120, 0],
  [154, 77, -65],
  [218, 102, 0],
  [90, 157, 65],
  [43, 190, 0],
  [160, 145, -65],
  [221, 171, 0],
  [100, 233, 65],
];
box.setAttribute(
  "position",
  new T.Float32BufferAttribute(
    p.flatMap(([x, y, z]) => [x - 126, 155 - y, z]),
    3,
  ),
);
box.setIndex([
  0, 3, 2, 0, 2, 1, 0, 4, 7, 0, 7, 3, 3, 7, 6, 3, 6, 2, 1, 2, 6, 1, 6, 5, 1, 5,
  4, 1, 4, 0, 4, 5, 6, 4, 6, 7,
]);
box.computeVertexNormals();
mesh("parcel", box);
const shape = new T.Shape();
shape.moveTo(-46, -59);
shape.lineTo(46, -59);
shape.quadraticCurveTo(64, -59, 64, -41);
shape.lineTo(64, 41);
shape.quadraticCurveTo(64, 59, 46, 59);
shape.lineTo(-46, 59);
shape.quadraticCurveTo(-64, 59, -64, 41);
shape.lineTo(-64, -41);
shape.quadraticCurveTo(-64, -59, -46, -59);
const key = new T.ExtrudeGeometry(shape, {
  depth: 28,
  bevelThickness: 5,
  bevelSize: 5,
  bevelSegments: 4,
  curveSegments: 8,
});
key.center().rotateX(-0.47).rotateY(0.25).rotateZ(0.28);
mesh("key", key);
mesh("disc", new T.CylinderGeometry(332, 332, 14, 100).rotateX(Math.PI / 2));
for (const obj of g.children) {
  const geo = obj.geometry,
    verts = geo.attributes.position,
    uv = [];
  const [cx, cy] = obj.name === "parcel" ? [126, 155] : [697, 553];
  if (obj.name === "disc") {
    for (let i = 0; i < verts.count; i++)
      uv.push(verts.getX(i) / 664 + 0.5, verts.getY(i) / 664 + 0.5);
    geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  } else {
    for (let i = 0; i < verts.count; i++)
      uv.push((cx + verts.getX(i)) / 800, 1 - (cy - verts.getY(i)) / 800);
    geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  }
}
const data = await new GLTFExporter().parseAsync(g, { binary: true });
fs.writeFileSync(out + "objects.glb", Buffer.from(data));
