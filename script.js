document.addEventListener("DOMContentLoaded", () => {
  // Кураторский пул (без дублей, как ты просила)
  const HALLOWEEN = ["🎃","👻","💀","☠️","🦇","🕷️","🕸️","🕯️","🐈‍⬛","🦉","🐺","🪦","⚰️","⚱️","🔮","🧪","🪄","🧹","🏚️","🧛","🧟","🧙","🧌","🧝","🧞","🧜","🧚","🌕","🌙","🍂","⚗️","🍬","🍭","🍫","🍿","🧁","🐀","🐭","🐍","🦂"];

  // DOM
  const menuView = document.getElementById("menuView");
  const gameView = document.getElementById("gameView");
  const playBtn  = document.getElementById("playBtn");
  const backBtn  = document.getElementById("backBtn");
  const bwBtn    = document.getElementById("bwBtn");
  const guideBtn = document.getElementById("guideBtn");
  const guideModal = document.getElementById("guideModal");
  const guideClose = document.getElementById("guideClose");
  const goBtn    = document.getElementById("goBtn");
  const manualBtn= document.getElementById("manualBtn");
  const board    = document.getElementById("board");

  // State
  let interval = null;
  let used = new Set();
  let mode = "idle"; // "go" | "manual"

  // Helpers
  const rand = arr => arr[Math.floor(Math.random()*arr.length)];
  function setupBoard(){
    board.innerHTML = "";
    for(let i=0;i<9;i++){
      const cell = document.createElement("button");
      cell.type="button";
      cell.className = "cell";
      cell.textContent = "";   // пустая
      cell.addEventListener("click", ()=>onCellClick(cell));
      board.appendChild(cell);
    }
  }
  function onCellClick(cell){
    if(mode==="go"){
      // в Go режимe: просто отметить/снять отметку
      if(cell.textContent!==""){
        cell.classList.toggle("checked");
      }
    } else if(mode==="manual"){
      // manual: клик по пустой — поставить случайный эмодзи; по заполненной — очистить
      if(cell.textContent===""){
        cell.textContent = rand(HALLOWEEN);
      }else{
        cell.textContent = "";
        cell.classList.remove("checked");
      }
    }
  }
  function clearTimer(){ if(interval){ clearInterval(interval); interval=null; } }

  // Nav
  playBtn.addEventListener("click", ()=>{
    menuView.classList.remove("active");
    gameView.classList.add("active");
    document.body.classList.remove("bw");
    setupBoard();
  });
  backBtn.addEventListener("click", ()=>{
    clearTimer();
    gameView.classList.remove("active");
    menuView.classList.add("active");
  });

  // B/W
  bwBtn.addEventListener("click", ()=>{
    const on = document.body.classList.toggle("bw");
    bwBtn.setAttribute("aria-pressed", on?"true":"false");
  });

  // Guide modal
  guideBtn.addEventListener("click", ()=>guideModal.classList.add("show"));
  guideClose.addEventListener("click", ()=>guideModal.classList.remove("show"));
  guideModal.addEventListener("click", e=>{ if(e.target===guideModal) guideClose.click(); });

  // Modes
  goBtn.addEventListener("click", ()=>{
    clearTimer(); setupBoard(); used.clear(); mode="go";
    interval = setInterval(()=>{
      // выбрать случайную пустую клетку
      const empties = [...board.children].filter(c=>c.textContent==="");
      if(empties.length===0){ clearTimer(); return; }
      const cell = rand(empties);
      // выбрать эмодзи, которое ещё не использовалось в текущем наборе (если хватит)
      const available = HALLOWEEN.filter(e=>!used.has(e));
      const emoji = available.length ? rand(available) : rand(HALLOWEEN);
      used.add(emoji);
      cell.textContent = emoji;
    }, 2000);
  });

  manualBtn.addEventListener("click", ()=>{
    clearTimer(); setupBoard(); used.clear(); mode="manual";
  });

  // стартовое состояние
  setupBoard();
});