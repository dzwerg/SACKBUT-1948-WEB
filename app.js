const $ = (s) => document.querySelector(s),
  id = (s) => $("#" + s),
  clamp = (x) => Math.min(1, Math.max(0, x)),
  msg = (s) => (id("status").textContent = s);
const labels =
  "Welle Licht Formant Tiefe FM Rausch Glide Vibrato Anstieg Ausklang Röhre Pegel".split(
    " ",
  );
const names =
  "Messing|Glasflöte|Cello|Nachtfunk|Oboe|Horn|Seide|Kiesel|Kornett|Orgel|Fagott|Sirene|Wind|Bassdraht|Theremin|Glut|Atem|Kupfer|Falter|Puls|Klarinette|Fernruf|Vokal A|Vokal U|Vokal I|Relais|Schilf|Nebel|Zinn|Funken|Holz|Morgenrot".split(
    "|",
  );
// Each digit sets one control, except master
const factory = [
  "86450111224",
  "13020102131",
  "66442332333",
  "95377551124",
  "46570112132",
  "74340221435",
  "35110234641",
  "97263100010",
  "98461111144",
  "67430000032",
  "44261311234",
  "59422096113",
  "27320943751",
  "93255001037",
  "14010085232",
  "62143024557",
  "26140623142",
  "78564121324",
  "39650317151",
  "97116000013",
  "28430112222",
  "56130564452",
  "88490013132",
  "83290012122",
  "88790012132",
  "89738000021",
  "47461323233",
  "44210755871",
  "99664011022",
  "97888700011",
  "43141100022",
  "85341335853",
].map((s, i) => ({
  name: names[i],
  values: [...s.split("").map((n) => n / 9), 0.63],
}));
const read = (k, d) => {
  try {
    return JSON.parse(localStorage["sackbut1948." + k]);
  } catch {
    return d;
  }
};
const write = (k, v) => {
  try {
    localStorage["sackbut1948." + k] = JSON.stringify(v);
    return true;
  } catch {
    msg("Speicher nicht verfügbar");
    return false;
  }
};
let patches = factory.concat(read("sounds", [])),
  values,
  previous,
  octave = 0,
  ctx,
  node,
  ready,
  analyser,
  recording = false,
  blocks = [],
  learn = -1,
  maps = read("maps", {});
const notes = new Map(),
  bank = id("bank"),
  pad = id("pad");
let lastPitch = 60;
function sync() {
  let n = Array.from(notes.values()).pop();
  if (n) lastPitch = n.key + 12 * octave + (n.bend || 0);
  node?.port.postMessage({
    note: lastPitch,
    amp: n ? n.amp : 0,
    values: values.map((v, i) => (i === 1 ? clamp(v + (n?.slide || 0)) : v)),
  });
  document
    .querySelectorAll(".key")
    .forEach((el) => el.classList.toggle("on", +el.dataset.key === n?.key));
}
function start() {
  if (!ctx) {
    ctx = new AudioContext();
    ready = (async () => {
      let url = URL.createObjectURL(
        new Blob(["(" + voice.toString() + ")()"], { type: "text/javascript" }),
      );
      await ctx.audioWorklet.addModule(url);
      URL.revokeObjectURL(url);
      node = new AudioWorkletNode(ctx, "voice", {
        numberOfInputs: 0,
        outputChannelCount: [1],
      });
      analyser = ctx.createAnalyser();
      node.connect(analyser).connect(ctx.destination);
      node.port.onmessage = ({ data }) => {
        if (data === "end") {
          wav();
          blocks = [];
          id("rec").disabled = false;
        } else blocks.push(data);
      };
      node.onprocessorerror = () => msg("DSP-Fehler");
      sync();
    })().catch(() => msg("Audio benötigt localhost oder HTTPS"));
  }
  if (ctx.state !== "running") ctx.resume();
  return ready;
}
for (let e of ["pointerdown", "keydown", "touchend", "click"])
  window.addEventListener(e, start, true);
function panic() {
  notes.clear();
  sync();
  node?.port.postMessage({ kill: true });
  msg("Stopp");
}
id("panic").onclick = panic;
window.onblur = () => {
  if (notes.size) panic();
};
function draw() {
  document.querySelectorAll(".dial").forEach((el, i) => {
    el.querySelector(".knob").style.transform =
      "rotate(" + (270 * values[i] - 135) + "deg)";
    el.ariaValueNow = Math.round(values[i] * 100);
  });
  let point = pad.querySelector("u");
  point.style.left = 100 * values[0] + "%";
  point.style.top = 100 - 100 * values[1] + "%";
  sync();
}
function adjust(i, v) {
  values[i] = clamp(v);
  msg(labels[i] + " · " + Math.round(values[i] * 100));
  draw();
}
function drag(el, down, move, up = () => {}) {
  const active = new Map();
  el.onpointerdown = (e) => {
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    active.set(e.pointerId, down(e));
  };
  el.onpointermove = (e) => {
    if (active.has(e.pointerId)) move(e, active.get(e.pointerId));
  };
  el.onlostpointercapture =
    el.onpointercancel =
    el.onpointerup =
      (e) => {
        if (active.delete(e.pointerId)) up(e);
      };
}
labels.forEach((name, i) => {
  let el = document.createElement("div");
  el.className = "dial";
  el.tabIndex = 0;
  el.role = "slider";
  el.ariaLabel = name;
  el.innerHTML = "<div class=ring><div class=knob></div></div>" + name;
  id("dials").append(el);
  drag(
    el,
    (e) => {
      el.focus({ preventScroll: true });
      if (learn !== -1) {
        learn = i;
        msg(name + " · CC senden");
      } else adjust(i, values[i]);
      return [e.clientY, values[i]];
    },
    (e, [y, v]) => adjust(i, v + (y - e.clientY) / 130),
  );
  el.onkeydown = (e) => {
    if (e.key.startsWith("Arrow")) {
      e.preventDefault();
      adjust(
        i,
        values[i] + (["ArrowUp", "ArrowRight"].includes(e.key) ? 0.02 : -0.02),
      );
    }
  };
});
function xy(e) {
  let r = pad.getBoundingClientRect();
  values[0] = clamp((e.clientX - r.left) / r.width);
  adjust(1, 1 - (e.clientY - r.top) / r.height);
}
drag(pad, xy, xy);
function menu() {
  bank.replaceChildren(
    ...patches.map(
      (p, i) =>
        new Option((i + 1).toString().padStart(2, "0") + " · " + p.name, i),
    ),
  );
}
function set(v) {
  values = v.slice();
  draw();
}
menu();
bank.onchange = () => {
  set(patches[bank.selectedIndex].values);
  msg(bank.value ? patches[bank.selectedIndex].name : "");
};
bank.onchange();
id("dice").onclick = () => {
  previous = [values.slice(), bank.selectedIndex];
  bank.selectedIndex = -1;
  set(values.map((v, i) => (i === 11 ? v : Math.random() ** (i >= 4 ? 2 : 1))));
  id("undo").disabled = false;
  msg("Random Sound");
};
id("undo").onclick = () => {
  set(previous[0]);
  bank.selectedIndex = previous[1];
  id("undo").disabled = true;
  msg("Undo");
};
function save(name, v) {
  if (!name?.trim()) return;
  patches.push({ name: name.trim().slice(0, 40), values: v.slice() });
  menu();
  bank.selectedIndex = patches.length - 1;
  bank.onchange();
  write("sounds", patches.slice(32));
}
id("save").onclick = () => save(prompt("Klangname"), values);
function download(blob, name) {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
id("exp").onclick = () =>
  download(
    new Blob([
      JSON.stringify({
        name: patches[bank.selectedIndex]?.name || "Random",
        values,
      }),
    ]),
    "sackbut.json",
  );
id("load").onclick = () => id("file").click();
id("file").onchange = async (e) => {
  try {
    let { name, values: v } = JSON.parse(await e.target.files[0].text());
    if (
      typeof name !== "string" ||
      !name.trim() ||
      !Array.isArray(v) ||
      v.length !== 12 ||
      !v.every((x) => Number.isFinite(x) && x === clamp(x))
    )
      throw Error();
    save(name, v);
  } catch {
    msg("Ungültiger Klang");
  }
  e.target.value = "";
};
id("help").onclick = () => $("dialog").showModal();
function transpose(d) {
  octave = Math.min(3, Math.max(-3, octave + d));
  id("oct").textContent = "Okt " + octave;
  sync();
}
id("minus").onclick = () => transpose(-1);
id("plus").onclick = () => transpose(1);
transpose(0);
const letters = "AWSEDFTGZHUJKOLP",
  keys = id("keys");
function keyboard() {
  keys.replaceChildren();
  let count = innerWidth <= 680 ? 10 : 21,
    w = 0;
  for (let k = 60; k < 96; k++) {
    let black = [1, 3, 6, 8, 10].includes(k % 12);
    if (w === count) break;
    let el = document.createElement("div");
    el.dataset.key = k;
    el.className = "key" + (black ? " black" : "");
    el.style.left = (100 * (w - (black ? 0.31 : 0))) / count + "%";
    el.style.width = (100 * (black ? 0.62 : 1)) / count + "%";
    el.textContent = letters[k - 60] || "";
    keys.append(el);
    if (!black) w++;
  }
  sync();
}
keyboard();
window.onresize = keyboard;
function press(token, key, amp, extra = {}) {
  notes.delete(token);
  notes.set(token, { key, amp, ...extra });
  sync();
}
function off(token) {
  notes.delete(token);
  sync();
}
function force(e) {
  return (
    e.pressure > 0 &&
    (e.pointerType === "pen" ||
      (e.pointerType === "touch" && e.pressure !== 0.5))
  );
}
drag(
  keys,
  (e) => {
    let key = +e.target.dataset.key;
    if (!key) return;
    let r = e.target.getBoundingClientRect(),
      amp = force(e)
        ? e.pressure
        : 0.34 + (0.65 * (e.clientY - r.top)) / r.height;
    press(e.pointerId, key, amp);
    return { x: e.clientX, y: e.clientY, amp };
  },
  (e, o) => {
    let n = notes.get(e.pointerId);
    if (!n || !o) return;
    n.bend = Math.max(-2, Math.min(2, (e.clientX - o.x) / 45));
    let y = (o.y - e.clientY) / 140;
    if (force(e)) n.amp = e.pressure;
    else if (e.shiftKey) n.amp = clamp(o.amp + y);
    if (!e.shiftKey) n.slide = y;
    sync();
  },
  (e) => off(e.pointerId),
);
window.addEventListener("keydown", (e) => {
  if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key === "Escape") return panic();
  if (["+", "-"].includes(e.key)) return transpose(e.key === "+" ? 1 : -1);
  let i = letters.indexOf(e.key.toUpperCase().replace("Y", "Z"));
  if (i >= 0) {
    e.preventDefault();
    press(e.code, 60 + i, 0.76);
  }
});
window.addEventListener("keyup", (e) => off(e.code));
let channels = {};
function receive({ data: [s, a, b], target }) {
  let op = s >> 4,
    c = s & 15,
    port = target?.id || "test",
    ch = port + ":" + c,
    t = ch + ":" + a,
    mpe = id("mpe").checked;
  let state = (channels[ch] ??= { bend: 0, slide: 0 });
  if (op === 11) {
    if (a === 123 || a === 120) return panic();
    if (a !== 74 && learn >= 0) {
      maps[a] = learn;
      write("maps", maps);
      learn = -1;
      id("learn").classList.remove("on");
      adjust(maps[a], b / 127);
      msg("CC " + a + " gelernt");
      return;
    }
    if (a !== 74 && maps[a] != null) return adjust(maps[a], b / 127);
    if (a === 7) return adjust(11, b / 127);
    if (a === 74) state.slide = (b - 64) / 64;
  }
  if (op === 14)
    state.bend = ((b * 128 + a - 8192) / 8192) * (mpe && c ? 48 : 2);
  if (op === 9 && b) press(t, a, b / 127, { ch, port, channel: c });
  if (op === 8 || (op === 9 && !b)) off(t);
  for (let n of notes.values()) {
    if (n.port !== port) continue;
    let local = channels[n.ch],
      master = mpe && n.channel ? channels[port + ":0"] : null;
    n.bend = local.bend + (master?.bend || 0);
    n.slide = local.slide + (master?.slide || 0);
    if (n.ch === ch || (mpe && !c)) {
      if (op === 13) n.amp = a / 127;
      if (op === 10 && n.key === a) n.amp = b / 127;
    }
  }
  sync();
}
id("mpe").onchange = () => {
  panic();
  channels = {};
};
let access;
id("midi").onclick = async () => {
  try {
    access ??= await navigator.requestMIDIAccess();
    function connect(e) {
      if (e?.port.state === "disconnected") panic();
      access.inputs.forEach((p) => (p.onmidimessage = receive));
      msg(access.inputs.size + " MIDI In");
      id("midi").classList.add("on");
    }
    connect();
    access.onstatechange = connect;
  } catch {
    msg("MIDI nicht verfügbar");
  }
};
id("learn").onclick = () => {
  learn = learn === -1 ? -2 : -1;
  id("learn").classList.toggle("on", learn !== -1);
  msg(learn === -1 ? "Learn aus" : "Regler wählen");
};
id("learn").ondblclick = () => {
  maps = {};
  write("maps", maps);
  msg("CC gelöscht");
};
id("rec").onclick = async () => {
  await start();
  if (!node) return;
  recording = !recording;
  node.port.postMessage({ rec: recording });
  id("rec").classList.toggle("on", recording);
  id("rec").textContent = recording ? "■ Stop" : "● WAV";
  if (!recording) id("rec").disabled = true;
};
function wav() {
  let size = blocks.reduce((s, b) => s + 2 * b.length, 0),
    d = new DataView(new ArrayBuffer(size + 44)),
    i = 0;
  function str(s) {
    for (let c of s) d.setUint8(i++, c.charCodeAt(0));
  }
  function u(x, n = 4) {
    d["setUint" + n * 8](i, x, true);
    i += n;
  }
  str("RIFF");
  u(size + 36);
  str("WAVEfmt ");
  u(16);
  u(1, 2);
  u(1, 2);
  u(ctx.sampleRate);
  u(ctx.sampleRate * 2);
  u(2, 2);
  u(16, 2);
  str("data");
  u(size);
  for (let b of blocks)
    for (let x of b) u(Math.round(Math.min(1, Math.max(-1, x)) * 32767), 2);
  download(new Blob([d], { type: "audio/wav" }), "sackbut.wav");
}
const meter = $("canvas").getContext("2d"),
  samples = new Float32Array(2048);
let peak = 0;
function paint() {
  analyser?.getFloatTimeDomainData(samples);
  peak = Math.max(
    peak * 0.94,
    samples.reduce((a, b) => Math.max(a, Math.abs(b)), 0),
  );
  let g = meter;
  g.clearRect(0, 0, 440, 172);
  g.save();
  g.translate(220, 192);
  g.scale(1.32, 1);
  g.lineWidth = 3;
  for (let i = 0; i <= 40; i++) {
    g.save();
    g.rotate((i - 20) * 0.048);
    g.strokeStyle = i > 32 ? "#af3924" : "#392817";
    g.beginPath();
    g.moveTo(0, -168);
    g.lineTo(0, i % 5 ? -160 : -148);
    g.stroke();
    g.restore();
  }
  g.fillStyle = "#422d1a";
  g.textAlign = "center";
  g.font = "bold 24px Georgia";
  g.fillText("VU", 0, -93);
  g.rotate(-0.96 + 1.92 * Math.min(1, Math.sqrt(peak * 1.6)));
  g.fillStyle = "#af3220";
  g.fillRect(-2, -175, 4, 175);
  g.restore();
  requestAnimationFrame(paint);
}
paint();
