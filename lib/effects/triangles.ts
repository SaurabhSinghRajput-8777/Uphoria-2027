const VERTEX = `attribute vec2 at;attribute vec4 ink;uniform vec2 size;varying lowp vec4 colour;
void main(){gl_Position=vec4(at.x/size.x*2.-1.,1.-at.y/size.y*2.,0.,1.);colour=ink;}`;
const FRAGMENT = 'varying lowp vec4 colour;void main(){gl_FragColor=colour;}';
const BYTES = 12; // of a corner: x, y, and its colour in four bytes

export type Triangles = ReturnType<typeof triangles>;

/**
 * Draws thousands of small triangles in one call, on a canvas of its own. As paths on a 2D canvas they can bring down
 * the graphics process of the browser, and every canvas on the page goes blank. Null without WebGL.
 */
export function triangles(colours: string[]) {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', { antialias: true });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  const at = gl.getAttribLocation(program, 'at');
  const ink = gl.getAttribLocation(program, 'ink');
  gl.enableVertexAttribArray(at);
  gl.enableVertexAttribArray(ink);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, BYTES, 0);
  gl.vertexAttribPointer(ink, 4, gl.UNSIGNED_BYTE, true, BYTES, 8);
  const size = gl.getUniformLocation(program, 'size');

  // every colour as the four bytes red, green, blue, alpha
  const paint = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
  const inks = colours.map((colour) => {
    paint.fillStyle = colour;
    paint.fillRect(0, 0, 1, 1);
    return new Uint32Array(paint.getImageData(0, 0, 1, 1).data.buffer)[0];
  });
  let floats = new Float32Array(0);

  return {
    /** `lists` holds the corners x, y, x, y ... for each colour. Gives false when nothing could be drawn. */
    draw(g: CanvasRenderingContext2D, lists: number[][], width: number, height: number) {
      if (gl.isContextLost()) return false;
      if (canvas.width !== g.canvas.width || canvas.height !== g.canvas.height) {
        canvas.width = g.canvas.width;
        canvas.height = g.canvas.height;
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
      const corners = lists.reduce((sum, list) => sum + list.length / 2, 0);
      if (!corners) return true;
      if (floats.length < corners * 3) floats = new Float32Array(corners * 3);
      const bytes = new Uint32Array(floats.buffer);
      let n = 0;
      lists.forEach((list, colour) => {
        for (let i = 0; i < list.length; i += 2) {
          floats[n++] = list[i];
          floats[n++] = list[i + 1];
          bytes[n++] = inks[colour];
        }
      });
      gl.uniform2f(size, width, height);
      gl.bufferData(gl.ARRAY_BUFFER, floats.subarray(0, n), gl.DYNAMIC_DRAW);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, corners);
      g.drawImage(canvas, 0, 0, width, height);
      return true;
    },
    free() {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
