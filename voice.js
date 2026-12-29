function voice() {
  let tube = (x) => {
    if (x > 0) x *= 1.14;
    return x / Math.sqrt(1 + x * x);
  };
  try {
    tube = new WebAssembly.Instance(
      new WebAssembly.Module(
        new Uint8Array([
          0, 97, 115, 109, 1, 0, 0, 0, 1, 6, 1, 96, 1, 124, 1, 124, 3, 2, 1, 0,
          7, 8, 1, 4, 116, 117, 98, 101, 0, 0, 10, 59, 1, 57, 0, 32, 0, 68, 61,
          10, 215, 163, 112, 61, 242, 63, 68, 0, 0, 0, 0, 0, 0, 240, 63, 32, 0,
          68, 0, 0, 0, 0, 0, 0, 0, 0, 100, 27, 162, 33, 0, 32, 0, 68, 0, 0, 0,
          0, 0, 0, 240, 63, 32, 0, 32, 0, 162, 160, 159, 163, 11,
        ]),
      ),
    ).exports.tube;
  } catch {}
  class Voice extends AudioWorkletProcessor {
    constructor() {
      super();
      this.level = this.phase = this.mod = this.lfo = this.noise = this.dc = 0;
      this.weights = new Float64Array(25);
      this.port.onmessage = ({ data }) => {
        if (data.rec !== undefined) {
          this.rec = data.rec;
          if (!data.rec) this.port.postMessage("end");
        } else if (data.kill) {
          this.level = this.dc = 0;
          this.p = null;
        } else this.p = data;
      };
    }
    process(_, [[out]]) {
      const p = this.p,
        s = sampleRate,
        N = out.length;
      if (p) {
        const [
          shape,
          bright,
          root,
          depth,
          fm,
          hiss,
          glide,
          vib,
          attack,
          tail,
          drive,
          volume,
        ] = p.values;
        const target = Math.min(s * 0.2, 440 * 2 ** ((p.note - 69) / 12));
        if (!this.freq || this.level < 0.00001) this.freq = target;
        let f = this.freq;
        const center = 230 * 16 ** root,
          w = this.weights;
        // Smooth the spectral envelope between blocks
        let smooth = 1 - Math.exp(-N / (s * 0.009));
        for (let k = 1; k < w.length; k++) {
          let partial = f * k,
            peak = 1 / (1 + 32 * (partial / center - 1) ** 2);
          let wave =
            k === 1 ? 1 : ((k % 2 ? 1 : shape) * (0.08 + 0.92 * shape)) / k;
          let gain =
            (wave * (1 + 6 * depth * peak)) /
            (1 + (partial / (450 * 32 ** bright)) ** 2);
          w[k] += smooth * ((partial < s * 0.42 ? gain : 0) - w[k]);
        }
        const slew = 1 - Math.exp(-1 / (s * (0.0008 + 0.48 * glide ** 3)));
        const env =
          1 -
          Math.exp(
            -1 /
              (s *
                (0.004 + (p.amp > this.level ? attack ** 3 : tail ** 3 * 1.6))),
          );
        for (let i = 0; i < N; i++) {
          f += (target - f) * slew;
          this.level += (p.amp - this.level) * env;
          this.lfo = (this.lfo + 5.4 / s) % 1;
          this.noise += ((Math.random() * 2 - 1 - this.noise) * 350) / s;
          let angle = this.phase * 2 * Math.PI;
          this.mod = (this.mod + (2 * f) / s) % 1;
          this.phase =
            (this.phase +
              (f / s) *
                (1 +
                  0.024 * vib * Math.sin(6.283185 * this.lfo) +
                  hiss * 0.65 * this.noise +
                  0.46 * fm * Math.sin(2 * Math.PI * this.mod))) %
            1;
          let prev = 0,
            cur = Math.sin(angle),
            coef = 2 * Math.cos(angle),
            sum = 0;
          for (let k = 1; k < w.length; k++) {
            sum += w[k] * cur;
            let next = coef * cur - prev;
            prev = cur;
            cur = next;
          }
          let x = tube(sum * (0.48 + drive * 3));
          this.dc += ((x - this.dc) * 60) / s;
          out[i] = 0.68 * volume * this.level * (x - this.dc);
        }
        this.freq = f;
      }
      if (this.rec) this.port.postMessage(out);
      return true;
    }
  }
  registerProcessor("voice", Voice);
}
