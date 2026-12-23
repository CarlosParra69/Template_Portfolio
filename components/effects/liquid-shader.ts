// Un solo triángulo cubre la pantalla; no hace falta ningún búfer de vértices.
export const vertexShader = `#version 300 es
void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;

// Ruido deformado como altura de un líquido; su pendiente da los brillos de superficie.
export const fragmentShader = `#version 300 es
precision highp float;

uniform vec2 u_size;
uniform float u_time;
uniform float u_energy;
uniform vec3 u_pointer;
uniform vec3 u_ripples[4];
uniform float u_light;
out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 3; i++) {
    value += amplitude * noise(p);
    p = p * 2.02 + 17.3;
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * u_size) / min(u_size.x, u_size.y);
  float t = u_time * 0.08;

  // El cursor empuja el líquido.
  vec2 toPointer = p - u_pointer.xy;
  float push = exp(-dot(toPointer, toPointer) * 14.0) * u_pointer.z;
  vec2 s = (p - toPointer * push * 0.45) * 2.1;

  // Ondas de cada toque o clic.
  float wave = 0.0;
  for (int i = 0; i < 4; i++) {
    float age = u_time - u_ripples[i].z;
    if (age > 0.0 && age < 2.0) {
      float ring = (length(p - u_ripples[i].xy) - age * 0.5) * 16.0;
      wave += exp(-ring * ring) * (1.0 - age * 0.5);
    }
  }

  vec2 q = vec2(fbm(s + vec2(0.0, t)), fbm(s + vec2(5.2, 1.3) - t));
  vec2 base = s + 2.2 * q + vec2(t * 0.5, -t * 0.3);
  float level = fbm(base);
  float h = level + wave * 0.12;

  vec3 ink = vec3(0.047, 0.039, 0.035);
  vec3 wine = vec3(0.298, 0.020, 0.098);
  vec3 red = vec3(0.882, 0.114, 0.282);
  vec3 rose = vec3(0.984, 0.443, 0.522);
  vec3 deep = vec3(0.560, 0.055, 0.195);

  float body = smoothstep(0.3, 0.68, h);
  vec2 slope = (vec2(fbm(base + vec2(0.04, 0.0)), fbm(base + vec2(0.0, 0.04))) - level) * 22.0;
  float gloss = pow(max(dot(normalize(vec3(-slope, 1.0)), normalize(vec3(-0.5, 0.6, 0.62))), 0.0), 14.0);

  vec3 color = mix(ink, wine, body);
  color = mix(color, deep, smoothstep(0.55, 0.85, h));
  color += red * gloss * body * 0.55;
  color += rose * pow(gloss, 4.0) * body * 0.35;
  color += rose * wave * 0.22;
  // La columna del texto queda más calmada, y todo baja de intensidad al desplazarse.
  color = mix(ink, color, mix(0.6, 1.0, smoothstep(-0.5, 0.4, p.x)) * u_energy);
  // Tema claro: el mismo líquido en rosa pálido sobre blanco cálido.
  if (u_light > 0.5) {
    vec3 paper = vec3(0.969, 0.961, 0.961);
    color = mix(paper, vec3(0.996, 0.804, 0.827), body);
    color = mix(color, vec3(0.984, 0.643, 0.690), smoothstep(0.55, 0.85, h));
    color += vec3(gloss * body * 0.3);
    color = mix(color, rose, wave * 0.3);
    color = mix(paper, color, mix(0.35, 0.8, smoothstep(-0.5, 0.4, p.x)) * u_energy);
  }
  color += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  outColor = vec4(color, 1.0);
}`;
