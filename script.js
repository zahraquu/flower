
const NS = "http://www.w3.org/2000/svg";

const el = (name, attrs = {}) => {
  const node = document.createElementNS(NS, name);

  for (const key in attrs) {
    node.setAttribute(key, attrs[key]);
  }

  return node;
};

const rose = document.getElementById("rose");

const petalsG = document.getElementById("petals");
const dewG = document.getElementById("dew");
const leavesG = document.getElementById("leaves");
const thornsG = document.getElementById("thorns");

const GOLDEN = 137.508;
const COUNT = 38;

// Petal shape
function petalPath(h, w) {
  return `
    M0 0
    C ${-w} ${-h * .25},
      ${-w * 1.15} ${-h * .95},
      0 ${-h}
    C ${w * 1.15} ${-h * .95},
      ${w} ${-h * .25},
      0 0 Z
  `;
}

// Build flower
function buildRose() {

  petalsG.innerHTML = "";
  dewG.innerHTML = "";

  for (let i = 0; i < COUNT; i++) {

    const t = i / (COUNT - 1);

    const size = 22 + Math.pow(t, .85) * 120;
    const width = size * (.5 + t * .35);

    const angle = i * GOLDEN;

    const hue = 348 + t * 6;
    const light = 14 + t * 36;

    const fill = `hsl(${hue} 85% ${light}%)`;

    const edge =
      `hsl(${hue} 80% ${Math.min(light + 22, 75)}%)`;

    const g = el("g", {
      transform: `rotate(${angle}) translate(0 ${-t * 14})`
    });

    const body = el("path", {
      d: petalPath(size, width),
      fill,
      stroke: `hsl(${hue} 90% ${light * .6}%)`,
      "stroke-width": .8
    });

    const rim = el("path", {
      d: `
        M${-width * .8} ${-size * .75}
        Q0 ${-size * 1.06}
        ${width * .8} ${-size * .75}
      `,
      fill: "none",
      stroke: edge,
      "stroke-width": 1.6 + t * 1.5,
      "stroke-linecap": "round",
      opacity: .6
    });

    const vein = el("path", {
      d: `M0 ${-size * .1} L0 ${-size * .8}`,
      stroke: `hsl(${hue} 70% ${light * .55}%)`,
      "stroke-width": .7,
      opacity: .45
    });

    const wrap = el("g", {
      class: "petal",
      style: `--d:${(i * .045).toFixed(2)}s`
    });

    wrap.append(body, vein, rim);
    g.append(wrap);
    petalsG.append(g);
  }

  // Dew drops
  for (let k = 0; k < 9; k++) {

    const a = Math.random() * Math.PI * 2;
    const r = 25 + Math.random() * 85;

    const cx = Math.cos(a) * r;
    const cy = Math.sin(a) * r;

    const d = el("g", {
      class: "drop",
      style: `--d:${(Math.random() * 3).toFixed(1)}s`,
      transform: `translate(${cx} ${cy})`
    });

    d.append(
      el("circle", {
        r: 3.2,
        fill: "#ffd5dc",
        opacity: .35
      }),
      el("circle", {
        r: 1.2,
        cx: -1,
        cy: -1,
        fill: "#fff"
      })
    );

    dewG.append(d);
  }
}

// Leaves and thorns
function buildLeaves() {

  leavesG.innerHTML = "";
  thornsG.innerHTML = "";

  const defs = [
    { x: 199, y: 400, rot: -48, s: 1, d: 1.9 },
    { x: 205, y: 480, rot: 52, s: 1.15, d: 2.1 }
  ];

  defs.forEach(({ x, y, rot, s, d }) => {

    const g = el("g", {
      transform: `translate(${x} ${y}) rotate(${rot}) scale(${s})`
    });

    const leaf = el("g", {
      class: "leaf",
      style: `--d:${d}s`
    });

    leaf.append(
      el("path", {
        d: "M0 0 C25 -30 80 -40 115 -5 C80 30 25 30 0 0 Z",
        fill: "url(#leafGrad)",
        stroke: "#12361f",
        "stroke-width": 1
      }),
      el("path", {
        d: "M2 0 Q55 -4 112 -5",
        stroke: "#b6e3bd",
        "stroke-width": 1.4,
        fill: "none",
        opacity: .55
      })
    );

    g.append(leaf);
    leavesG.append(g);
  });

  [
    [196,330,-1],
    [204,370,1],
    [195,430,-1],
    [206,520,1],
    [199,570,-1]
  ].forEach(([x,y,dir]) => {

    thornsG.append(
      el("path", {
        d: `M${x} ${y} l${dir*11} -5 l${-dir} 9 z`,
        fill: "#6b1a28"
      })
    );
  });
}

// Falling petals
function rain() {

  const box = document.getElementById("petals-rain");
  box.innerHTML = "";

  for (let i = 0; i < 16; i++) {

    const p = document.createElement("span");
    p.className = "fall";

    p.style.cssText =
      `left:${Math.random()*100}%;` +
      `--s:${8+Math.random()*10}px;` +
      `--t:${9+Math.random()*8}s;` +
      `--d:${-Math.random()*14}s;` +
      `--x:${(Math.random()*120-60).toFixed(0)}px`;

    box.append(p);
  }
}

// Bloom
function bloom() {

  rose.classList.remove("blooming");

  void rose.offsetWidth;

  rose.classList.add("blooming");
}

// Mouse movement
window.addEventListener("pointermove", (e) => {

  const x = (e.clientX / innerWidth - .5) * 2;
  const y = (e.clientY / innerHeight - .5) * 2;

  rose.style.transform =
    `rotateY(${x*8}deg) rotateX(${-y*6}deg)`;
});

// Click to bloom again
rose.addEventListener("click", bloom);

// Initial setup
buildRose();
buildLeaves();
rain();

