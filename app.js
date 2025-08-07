let hLength = document.getElementById("hLength");
let vLength = document.getElementById("vLength");
let blur = document.getElementById("blur");
let spread = document.getElementById("spread");
let shadowColor = document.getElementById("shadowColor");
let opacity = document.getElementById("opacity");
let box = document.getElementById("box");
let output = document.getElementById("output");
let copyBtn = document.getElementById("copyBtn");

function updateShadow() {
  let h = hLength.value;
  let v = vLength.value;
  let b = blur.value;
  let s = spread.value;
  let color = shadowColor.value;
  let o = opacity.value;

  let rgba = hexToRGBA(color, o);
  let shadow = `${h}px ${v}px ${b}px ${s}px ${rgba}`;

  box.style.boxShadow = shadow;
  output.value = `box-shadow: ${shadow};`;
}

function hexToRGBA(hex, alpha) {
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

hLength.addEventListener("input", updateShadow);
vLength.addEventListener("input", updateShadow);
blur.addEventListener("input", updateShadow);
spread.addEventListener("input", updateShadow);
shadowColor.addEventListener("input", updateShadow);
opacity.addEventListener("input", updateShadow);

copyBtn.addEventListener("click", () => {
  output.select();
  document.execCommand("copy");
  copyBtn.innerText = "✅ Copied!";
  setTimeout(() => (copyBtn.innerText = "📋 Copy CSS"), 2000);
});

// Initial shadow
updateShadow();
