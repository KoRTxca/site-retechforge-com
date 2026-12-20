(function () {
  var canvas = document.getElementById("matrixCanvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var width = 0;
  var height = 0;
  var cols = [];
  var glyphs = "アイウエオカキクケコサシスセソ0123456789ABCDEF";
  var fontSize = 16;
  function size() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    var count = Math.ceil(width / fontSize);
    cols = [];
    for (var i = 0; i < count; i++) cols.push(Math.random() * height);
  }
  size();
  window.addEventListener("resize", size);
  function frame() {
    var booting = !document.body.classList.contains("merged");
    ctx.fillStyle = booting ? "rgba(2, 12, 2, 0.22)" : "rgba(8, 8, 10, 0.35)";
    ctx.fillRect(0, 0, width, height);
    ctx.font = fontSize + "px monospace";
    ctx.fillStyle = booting ? "#39ff14" : "#C9A84C";
    for (var i = 0; i < cols.length; i++) {
      var ch = glyphs.charAt(Math.floor(Math.random() * glyphs.length));
      ctx.fillText(ch, i * fontSize, cols[i]);
      cols[i] = cols[i] > height && Math.random() > 0.975 ? 0 : cols[i] + fontSize;
    }
    if (!document.hidden) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
