const themeSelect = document.querySelector("#themeSelect");
const canvas = document.querySelector("#trackerCanvas");
const ctx = canvas.getContext("2d");

function cssVar(name) {
  return getComputedStyle(document.body).getPropertyValue(name).trim();
}

themeSelect.addEventListener("input", () => {
  document.body.dataset.theme = themeSelect.value;
});

let t = 0;

function draw() {
  const width = canvas.width;
  const height = canvas.height;
  t += 0.014;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = cssVar("--field-b") || "#17211f";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = cssVar("--field-grid") || "rgba(255, 255, 255, 0.12)";
  ctx.lineWidth = 1;
  for (let x = 34; x < width; x += 58) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 30; y < height; y += 58) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  const cx = width / 2 + Math.sin(t * 1.6) * 122;
  const cy = height / 2 + Math.cos(t * 1.25) * 62;
  const ring = cssVar("--field-ring") || "rgba(240, 184, 74, 0.24)";
  const dot = cssVar("--signal") || "#f0b84a";

  for (let i = 0; i < 5; i += 1) {
    ctx.strokeStyle = ring;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 34 + i * 33 + Math.sin(t * 2.8 + i) * 5, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = dot;
  ctx.beginPath();
  ctx.arc(cx, cy, 10, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 32, cy);
  ctx.lineTo(cx - 13, cy);
  ctx.moveTo(cx + 13, cy);
  ctx.lineTo(cx + 32, cy);
  ctx.moveTo(cx, cy - 32);
  ctx.lineTo(cx, cy - 13);
  ctx.moveTo(cx, cy + 13);
  ctx.lineTo(cx, cy + 32);
  ctx.stroke();

  requestAnimationFrame(draw);
}

draw();
