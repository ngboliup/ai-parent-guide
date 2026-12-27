const qs=['今天哪一題最難？','你怎麼解出來的？','明天想先做哪一科？','今天學校有什麼開心的事？','哪裡還不懂，想問老師？'];
function draw(){document.getElementById('qcard').textContent=qs[Math.floor(Math.random()*qs.length)]}
const dry=['陪孩子，不用會教，人在就好。','孩子在努力，你在旁邊，就是加油站。','今天陪20分鐘，明天少操心20年。','手機放旁邊，孩子看得見。','不會沒關係，陪著查就好。','山頂戴帽子雲，孩子戴著你的陪伴。','慢慢來，山都爬得上去。','你坐下來，孩子就靜下來。','問一句，比罵十句有用。','今天有陪，就是好家長。'];
function drawDry(){var e=document.getElementById('dry');if(e)e.textContent=dry[Math.floor(Math.random()*dry.length)]}
let sec=1200,intv;function tick(){let m=String(Math.floor(sec/60)).padStart(2,'0'),s=String(sec%60).padStart(2,'0');let e=document.getElementById('timer');if(e)e.textContent=m+':'+s;let p=document.getElementById('phase');if(p)p.textContent=sec>900?'聊聊天：今天學校的事':sec>300?'孩子自己做，你在旁邊':'孩子講給你聽';if(sec<=0)clearInterval(intv);sec--}
function startTimer(){clearInterval(intv);sec=1200;tick();intv=setInterval(tick,1000)}
function quiz(btn,ok){btn.parentElement.querySelector('.ans').textContent=ok?'✅ 對！問怎麼想，不問答案。':'再想想：問「怎麼想」比較好。'}
let secret=null,tries=0;
function guessStart(){secret=1+Math.floor(Math.random()*10);tries=0;document.getElementById('guessOut').textContent='想好了，1～10，猜吧！';var i=document.getElementById('guessIn');i.value='';i.focus()}
function guessTry(){var o=document.getElementById('guessOut'),i=document.getElementById('guessIn');if(secret===null){o.textContent='先按開始新的一局';return}var g=parseInt(i.value,10);if(!(g>=1&&g<=10)){o.textContent='打 1～10 的數字喔';i.focus();return}tries++;if(g===secret){o.textContent='🎉 猜中了！用了'+tries+'次';secret=null}else{o.textContent=g<secret?'太小，再大一點':'太大，再小一點'}i.value='';i.focus()}
var gi=document.getElementById('guessIn');if(gi)gi.addEventListener('keydown',function(e){if(e.key==='Enter')guessTry()});
