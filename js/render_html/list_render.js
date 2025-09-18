const downloadLines = ["线路1", "线路2", "线路3", "线路4", "线路5", "线路6"];
const downloadList = document.querySelector(".download-list");

downloadList.innerHTML = downloadLines.map(name => `
  <div class="list-content">
    <div class="list-left">
      <div class="line">
        <div class="line-icon line-1"></div>
        <div class="line-icon line-2"></div>
        <div class="line-icon line-3"></div>
      </div>
      <span>${name}</span>
    </div>
    <div class="list-right">
      <span class="ms">ms</span>
      <button class="install">立即游戏</button>
    </div>
  </div>
`).join("");