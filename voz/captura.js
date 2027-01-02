// Agrupa el sonido del micrófono en trozos y se los pasa a la app.
class Captura extends AudioWorkletProcessor {
  constructor({ processorOptions: { size = 4096 } = {} }) { super(); this.size = size; this.trozo = new Float32Array(size); this.lleno = 0 }
  process([[canal]]) {
    if (!canal) return true
    for (const x of canal) {
      this.trozo[this.lleno++] = x
      if (this.lleno === this.trozo.length) { this.port.postMessage(this.trozo, [this.trozo.buffer]); this.trozo = new Float32Array(this.size); this.lleno = 0 }
    }
    return true
  }
}
registerProcessor('captura', Captura)
