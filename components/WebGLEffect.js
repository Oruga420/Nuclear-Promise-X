'use client';

import { useEffect, useRef } from 'react';

const vertexShaderSource = `
  attribute vec2 position;
  uniform vec2 u_resolution;
  uniform float u_time;
  varying float v_alpha;
  void main() {
    vec2 clipSpace = (position / u_resolution) * 2.0 - 1.0;
    clipSpace.y *= -1.0;
    gl_Position = vec4(clipSpace, 0.0, 1.0);
    gl_PointSize = 3.5 + 2.5 * sin(u_time * 0.9 + position.x * 0.01);
    v_alpha = 0.35 + 0.3 * cos(u_time * 1.2 + position.y * 0.01);
  }
`;

const fragmentShaderSource = `
  precision mediump float;
  varying float v_alpha;
  void main() {
    float dist = length(gl_PointCoord - 0.5);
    float fade = smoothstep(0.55, 0.0, dist);
    vec3 top = vec3(0.08, 0.26, 0.54);
    vec3 bottom = vec3(0.36, 0.64, 1.0);
    vec3 color = mix(bottom, top, gl_PointCoord.y);
    gl_FragColor = vec4(color, v_alpha * fade);
  }
`;

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl, vertexShader, fragmentShader) {
  const program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

export default function WebGLEffect() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true });
    if (!gl) {
      return undefined;
    }

    const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);
    if (!vertexShader || !fragmentShader) return undefined;
    const program = createProgram(gl, vertexShader, fragmentShader);
    if (!program) return undefined;

    const positionLocation = gl.getAttribLocation(program, 'position');
    const resolutionLocation = gl.getUniformLocation(program, 'u_resolution');
    const timeLocation = gl.getUniformLocation(program, 'u_time');

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

    const numPoints = 130;
    const positions = new Float32Array(numPoints * 2);
    const velocities = new Float32Array(numPoints * 2);

    const randomize = () => {
      const width = canvas.width || 1200;
      const height = canvas.height || 400;
      for (let i = 0; i < numPoints; i++) {
        positions[i * 2] = Math.random() * width;
        positions[i * 2 + 1] = Math.random() * height;
        velocities[i * 2] = (Math.random() - 0.5) * 0.6;
        velocities[i * 2 + 1] = (Math.random() - 0.5) * 0.6;
      }
    };

    let frameId;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      const { clientWidth, clientHeight } = canvas;
      canvas.width = clientWidth * dpr;
      canvas.height = clientHeight * dpr;
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    };

    const render = (timeMs) => {
      const time = timeMs * 0.001;
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      for (let i = 0; i < numPoints; i++) {
        const idx = i * 2;
        positions[idx] += velocities[idx];
        positions[idx + 1] += velocities[idx + 1];
        if (positions[idx] < 0 || positions[idx] > canvas.width) velocities[idx] *= -1;
        if (positions[idx + 1] < 0 || positions[idx + 1] > canvas.height) velocities[idx + 1] *= -1;
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, positions, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(positionLocation);
      gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      gl.uniform1f(timeLocation, time);
      gl.drawArrays(gl.POINTS, 0, numPoints);

      frameId = requestAnimationFrame(render);
    };

    resize();
    randomize();
    frameId = requestAnimationFrame(render);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, []);

  return <canvas ref={canvasRef} className="webgl-canvas" aria-hidden="true" role="presentation" />;
}
