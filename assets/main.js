const qs=['今天哪一題最難？','你怎麼解出來的？','明天想先做哪一科？','今天學校發生什麼開心的事？','哪裡還不懂，想問老師？'];
function draw(){document.getElementById('qcard').textContent=qs[Math.floor(Math.random()*qs.length)]}
let sec=1200,intv;function tick(){let m=String(Math.floor(sec/60)).padStart(2,'0'),s=String(sec%60).padStart(2,'0');let e=document.getElementById('timer');if(e)e.textContent=m+':'+s;let p=document.getElementById('phase');if(p)p.textContent=sec>900?'前5分鐘：問今天學校的事':sec>300?'中間10分鐘：孩子自己做任務':'最後5分鐘：孩子講給你聽';if(sec<=0)clearInterval(intv);sec--}
function startTimer(){clearInterval(intv);sec=1200;tick();intv=setInterval(tick,1000)}
function quiz(btn,ok){btn.parentElement.querySelector('.ans').textContent=ok?'✅ 對！問怎麼想，不問答案。':'再想想：問「怎麼想」比較好。'}