export type Model = {
  box: Float32Array<ArrayBuffer>;
  vertices: Uint16Array<ArrayBuffer>;
  indices: Uint32Array<ArrayBuffer>;
  count: number;
};

/** campus.bin is a gzip of: vertex count, index count, box, then differences between neighbours, split by byte. */
async function load(url: string, [CX, CZ]: number[]): Promise<Model> {
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error(`campus model: ${res.status}`);
  const raw = await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const head = new DataView(raw);
  const n = head.getUint32(0, true);
  const count = head.getUint32(4, true);
  const box = new Float32Array(raw.slice(8, 24));
  const bytes = new Uint8Array(raw, 24);

  const vertices = new Uint16Array(n * 4);
  for (let axis = 0; axis < 4; axis++) {
    let value = 0;
    for (let i = 0; i < n; i++) {
      const at = axis * n + i;
      value = (value + bytes[at] + (bytes[n * 4 + at] << 8)) & 65535;
      vertices[i * 4 + axis] = value;
    }
  }
  const from = n * 8;
  const indices = new Uint32Array(count);
  let value = 0;
  for (let i = 0; i < count; i++) {
    let d = 0;
    for (let b = 0; b < 4; b++) d |= bytes[from + b * count + i] << (8 * b);
    value += (d >>> 1) ^ -(d & 1);
    indices[i] = value;
  }

  // the shader fades the land out around the campus; what lies wholly beyond that is never seen, so leave it out
  const side = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const x = (vertices[i * 4] / 65535) * box[3] + box[0] - CX;
    const z = (vertices[i * 4 + 2] / 65535) * box[3] + box[2] - CZ;
    const u = x * 0.848 - z * 0.53;
    const v = x * 0.53 + z * 0.848 - 45;
    side[i] = (u > 391 ? 1 : 0) | (u < -391 ? 2 : 0) | (v > 281 ? 4 : 0) | (v < -305 ? 8 : 0);
  }
  let kept = 0;
  for (let i = 0; i < count; i += 3) {
    const [a, b, c] = [indices[i], indices[i + 1], indices[i + 2]];
    if (side[a] & side[b] & side[c]) continue;
    indices[kept++] = a;
    indices[kept++] = b;
    indices[kept++] = c;
  }
  return { box, vertices, indices: indices.slice(0, kept), count: kept };
}

addEventListener('message', (e: MessageEvent<{ url: string; middle: number[] }>) => {
  load(e.data.url, e.data.middle).then(
    (model) => postMessage(model, { transfer: [model.vertices.buffer, model.indices.buffer] }),
    (error: Error) => postMessage(error.message),
  );
});
