const fs = require("node:fs"),
  vm = require("node:vm"),
  assert = require("node:assert/strict");
const presets = vm.runInNewContext(
  fs.readFileSync("app.js", "utf8").split("const read =")[0] + ";factory",
);
assert.equal(presets.length, 32);
for (let sampleRate of [44100, 48000, 96000]) {
  let Voice;
  vm.runInNewContext(fs.readFileSync("voice.js", "utf8") + ";voice()", {
    sampleRate,
    AudioWorkletProcessor: class {
      port = {};
    },
    registerProcessor: (_, v) => (Voice = v),
  });
  for (let { values } of presets) {
    let v = new Voice(),
      buf = new Float32Array(128),
      max = 0;
    v.port.onmessage({ data: { values, note: 69, amp: 1 } });
    for (let i = 0; i < 200; i++) {
      v.process([], [[buf]]);
      for (let x of buf) max = Math.max(max, Math.abs(x));
    }
    assert(max > 0.001 && max < 1);
  }
  let v = new Voice(),
    buf = new Float32Array(sampleRate);
  v.port.onmessage({
    data: { values: [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1], note: 69, amp: 1 },
  });
  v.process([], [[buf]]);
  let crossings = buf.filter((x, i) => x > 0 && buf[i - 1] <= 0).length;
  assert(Math.abs(crossings - 440) <= 1);
  console.log(sampleRate, "Hz · 32 patches OK · A4", crossings);
}
