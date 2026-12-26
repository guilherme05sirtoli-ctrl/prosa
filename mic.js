// Junta o som do microfone em blocos e entrega para a página.
registerProcessor('mic', class extends AudioWorkletProcessor {
  constructor() { super(); this.b = new Float32Array(2048); this.i = 0; }
  process([e]) {
    const x = e[0]; if (!x) return true;
    for (let k = 0; k < x.length; k++) { this.b[this.i++] = x[k]; if (this.i === 2048) { this.port.postMessage(this.b, [this.b.buffer]); this.b = new Float32Array(2048); this.i = 0; } }
    return true;
  }
});
