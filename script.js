let chart;

function diagnose() {
  const gpu = document.getElementById("gpuSelect").value;
  const game = document.getElementById("gameSelect").value;

  let fps = 0;

  if (gpu === "3060") {
    fps = game === "apex" ? 140 : game === "valorant" ? 250 : 120;
  } else {
    fps = game === "apex" ? 170 : game === "valorant" ? 300 : 150;
  }

  document.getElementById("result").textContent =
    `予想FPS：${fps} FPS`;

  localStorage.setItem("fpsResult", fps);

  drawChart(fps);
}

function drawChart(fps) {
  const ctx = document.getElementById("fpsChart");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['FPS'],
      datasets: [{
        label: '予想FPS',
        data: [fps]
      }]
    }
  });
}

// テーマ切り替え
document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("light");
};



document.addEventListener("DOMContentLoaded", () => {

  // テーマ切り替え
  const themeBtn = document.getElementById("themeToggle");
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    // 状態保存
    if (document.body.classList.contains("light")) {
      localStorage.setItem("theme", "light");
    } else {
      localStorage.setItem("theme", "dark");
    }
  });

  // 保存されたテーマを復元
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
  }

});



