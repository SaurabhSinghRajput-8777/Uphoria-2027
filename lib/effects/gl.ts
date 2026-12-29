const VERTEX = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

/** Compiles and starts using a program. Returns nothing if a shader fails. */
export function compile(gl: WebGLRenderingContext, vertex: string, fragment: string) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  return program;
}

export const placesOf = (gl: WebGLRenderingContext, program: WebGLProgram, uniforms: string[]) =>
  Object.fromEntries(uniforms.map((name) => [name, gl.getUniformLocation(program, name)]));

/** Compiles a fragment shader that fills the canvas. Returns the places of its uniforms, or nothing if it fails. */
export function fillWith(gl: WebGLRenderingContext, fragment: string, uniforms: string[]) {
  const program = compile(gl, VERTEX, fragment);
  if (!program) return;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);
  return placesOf(gl, program, uniforms);
}

/** Gives the graphics memory back once the canvas is off the page. Browsers allow only about sixteen at a time. */
export const release = (gl: WebGLRenderingContext | WebGL2RenderingContext | null) =>
  setTimeout(() => {
    const canvas = gl?.canvas as HTMLCanvasElement | undefined;
    if (!canvas?.isConnected) gl?.getExtension('WEBGL_lose_context')?.loseContext();
  });
