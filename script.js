document.addEventListener('DOMContentLoaded', () => {
  /* ===== Corações de fundo ===== */
  const bg = document.getElementById('hearts-bg');
  const icons = ['❤️','💖','💗','💕'];
  setInterval(() => {
    const s = document.createElement('span');
    s.className = 'heart-fall';
    s.textContent = icons[Math.floor(Math.random()*icons.length)];
    s.style.left = Math.random()*100 + 'vw';
    s.style.fontSize = (1 + Math.random()*1.4) + 'rem';
    s.style.animationDuration = (5 + Math.random()*4) + 's';
    s.style.opacity = Math.random();
    bg.appendChild(s);
    setTimeout(() => s.remove(), 9000);
  }, 280);

  /* ===== Mini-game ===== */
  const order = ['3','1','0','1'];
  let progress = 0;
  const gameCard = document.getElementById('game-card');
  const loveCard = document.getElementById('love-card');

  function round(){
    for(let i=0;i<10;i++){
      const num = i<4 ? order[i] : Math.floor(Math.random()*9).toString();
      spawn(num);
    }
    setTimeout(round, 10000);
  }
  round();

  function spawn(number){
    const div = document.createElement('div');
    div.className = 'puzzle-heart';
    div.textContent = number;
    div.style.left = Math.random()*85 + 5 + 'vw';
    div.style.top  = Math.random()*70 + 10 + 'vh';

    div.onclick = () => {
      if(number === order[progress]){
        progress++;
        div.style.transform = 'scale(0)';
        if(progress === order.length){
          finish();
        }
      }else{
        progress = 0;
        div.style.animation = 'shake .4s';
      }
    };

    gameCard.appendChild(div);
    setTimeout(() => div.remove(), 9000);
  }

  function finish(){
    gameCard.classList.add('hide');
    setTimeout(() => loveCard.classList.remove('hide'), 900);
  }
});
