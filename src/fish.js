// Local +X points toward the tail. Each stroke has five rounded depth layers.
const glyphs = '<°))))><';
const strokes = {
  '<': [[4,-8], [-4,0], [4,8]],
  '>': [[-4,-8], [4,0], [-4,8]],
  ')': [[-3,-9], [0,-7], [3,-3], [4,0], [3,3], [0,7], [-3,9]],
  '°': [[0,-8], [3,-7], [4,-4], [3,-1], [0,0], [-3,-1], [-4,-4], [-3,-7], [0,-8]],
  'o': [[0,-4], [3,-2], [3,2], [0,4], [-3,2], [-3,-2], [0,-4]]
};
const profile = [.76, .85, 1.08, 1.15, 1, .76, .58, .65];
const widths = [3, 3, 5, 6, 5, 3.5, 2, 2];
const focal = 260;
const layers = [-1, -.5, 0, .5, 1].map(t => {
  const round = Math.sqrt(1 - t*t);
  return { t, radius: (.55 + .40 * round) * focal, shade: .38 + .62 * round };
});

function sampleStroke(ch, index) {
  const stroke = strokes[ch];
  const points = [];
  function add(x, y) {
    points.push({
      u: (index - 3.5) * 13 + x * profile[index],
      v: y * profile[index],
      span: widths[index] * Math.sqrt(Math.max(.12, 1 - (y / 11) ** 2))
    });
  }
  for (let i = 1; i < stroke.length; i++) {
    const [x, y] = stroke[i - 1];
    const dx = stroke[i][0] - x;
    const dy = stroke[i][1] - y;
    const steps = Math.max(2, Math.ceil(Math.hypot(dx, dy)));
    for (let k = 0; k < steps; k++) {
      const t = k / steps;
      add(x + dx * t, y + dy * t);
    }
  }
  add(...stroke[stroke.length - 1]);
  return points;
}

const body = Array.from(glyphs, sampleStroke);
const openMouth = sampleStroke('o', 0);
const capacity = body.reduce((n, points) => n + points.length, 0)
  + Math.max(0, openMouth.length - body[0].length);
const faces = Array.from({ length: capacity * layers.length }, (_, id) => ({
  id, x: 0, y: 0, z: 0, radius: 0, shade: layers[id % layers.length].shade
}));
const order = faces.slice();

// Successive frames have nearly the same depth order. Keep the original
// sample index as a tie-breaker so even edge-on views blend identically.
function sortByDepth() {
  for (let i = 1; i < order.length; i++) {
    const current = order[i];
    let j = i;
    while (j > 0) {
      const prev = order[j - 1];
      if (prev.z < current.z || (prev.z === current.z && prev.id < current.id)) break;
      order[j--] = prev;
    }
    order[j] = current;
  }
}

let yaw = Math.PI, pitch = 0, previous = null;

export function drawFish(ctx, x, y, dir, phase, color, eating, z = 0, velocity = [dir, 0, 0]) {
  const dt = previous === null ? 0 : Math.min(.05, Math.max(0, phase - previous));
  previous = phase;
  const [vx, vy, vz] = velocity;
  const delta = Math.atan2(vz, -vx) - yaw;
  yaw += Math.atan2(Math.sin(delta), Math.cos(delta)) * Math.min(1, dt * 5);
  pitch += (Math.atan2(-vy, Math.max(1, Math.hypot(vx, vz))) - pitch) * Math.min(1, dt * 4);

  const c = Math.cos(yaw), s = Math.sin(yaw);
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const open = eating && Math.sin(phase * 12) > 0;
  let count = 0;
  for (let i = 0; i < body.length; i++) {
    const points = i === 0 && open ? openMouth : body[i];
    const wave = i <= 2 ? 0 : Math.sin(phase * 7 - i * .7) * (i - 2) * 1.6;
    for (const point of points) {
      const a = point.u * cp - point.v * sp;
      const b = point.u * sp + point.v * cp;
      const X = a * c, Z = -a * s;
      for (const layer of layers) {
        const w = wave + layer.t * point.span;
        const face = faces[count++];
        face.z = Z + w * c + z;
        const distance = focal - face.z;
        const scale = focal / distance;
        face.x = (X + w * s) * scale;
        face.y = b * scale;
        face.radius = layer.radius / distance;
      }
    }
  }
  if (order.length !== count) {
    order.length = count;
    for (let i = 0; i < count; i++) order[i] = faces[i];
  }
  sortByDepth();

  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  const alpha = ctx.globalAlpha * (.72 + .28 * Math.max(0, Math.min(1, (z + 75) / 150)));
  let shade = -1;
  for (const face of order) {
    if (face.shade !== shade) {
      shade = face.shade;
      ctx.globalAlpha = alpha * shade;
    }
    ctx.beginPath();
    ctx.arc(face.x, face.y, face.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
