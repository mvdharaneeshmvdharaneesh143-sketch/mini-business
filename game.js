const $=s=>document.querySelector(s),rs=n=>'₹'+n.toLocaleString('en-IN');
const COL={b:'#38bdf8',g:'#4ade80',p:'#fb7185',v:'#a78bfa',u:'#e2e8f0',x:'#fbbf24'};
// name, price, group, clockwise from Start
const B=`Start|0|x,Mumbai|8500|b,Water Works|3200|u,Railway|9500|u,Ahmedabad|4000|b,Income Tax|0|x,Indore|1500|g,Chance|0|x,Jaipur|3000|g,Jail|0|x,Delhi|6000|p,Chandigarh|2500|p,Electric Co|2500|u,BEST|3500|u,Simla|2200|v,Amritsar|3300|v,Community Chest|0|x,Srinagar|5000|v,Club|0|x,Agra|2500|g,Chance|0|x,Kanpur|4000|g,Patna|2000|g,Darjeeling|2500|b,Air India|10500|u,Calcutta|6500|b,Hyderabad|3500|b,Rest House|0|x,Madras|7000|v,Community Chest|0|x,Bangalore|4000|v,Wealth Tax|0|x,Ootacamund|2500|p,Cochin|3000|p,Motor Boat|5500|u,Margoa|4000|p`.split(',').map((s,i)=>{const[n,p,g]=s.split('|');return{i,n,p:+p,g,o:null,h:0,m:false}});
const PC=['#22d3ee','#f472b6','#facc15','#4ade80','#fb923c','#c4b5fd','#f87171'];
let P=[],cur=0,phase='roll',doubles=0,round=1,limit=0,sel=null,over=false;
const me=()=>P[cur],owned=p=>B.filter(s=>s.o===p),group=s=>B.filter(t=>t.g===s.g&&t.o===s.o);
const cost=s=>s.p/2,isSite=s=>s.g!=='u'&&s.g!=='x';
function log(t){$('#msg').textContent=t;const l=document.createElement('li');l.textContent=t;$('#log').prepend(l)}
function pay(p,a,to){p.cash-=a;if(to)to.cash+=a;if(p.cash<0)p.owes=to}
function rent(s){let r;if(!isSite(s))r=s.p/10*owned(s.o).filter(t=>t.g==='u').length;
else r=s.p/10*(s.h?[1,5,12,25,50][s.h]:group(s).length>=3?2:1);
return Math.round(s.o.jail?r/2:r)}
function toJail(p){p.pos=9;p.jail=1;doubles=0;log(p.name+' goes to Jail.')}
function toRest(p){p.pos=27;p.skip=true;doubles=0;log(p.name+' rests and misses a turn.')}
function tax(p,per,hotel){return owned(p).reduce((a,s)=>a+(s.h===4?hotel:s.h*per),0)}
function card(p,chance,sum){
const even=sum%2===0,get=chance!==even,name=chance?'Chance':'Community Chest';
const C=chance?{2:['Share market loss',2000],3:['Lottery prize',2500],4:['Drink-driving accident fine',1500],5:['Crossword prize',1000],6:['House repairs',1500],7:['Jackpot',2000],8:['Godown fire',3000],9:['Back to Mumbai'],10:['jail'],11:['Best export prize, go to Darjeeling',3000],12:['rest']}
:{2:['Birthday'],3:['jail'],4:['Beauty contest prize',2500],5:['School and medical fees',1000],6:['Income tax refund',2000],7:['Marriage celebration',2000],8:['rest'],9:['General repairs',tax(p,50,100)],10:['Interest on shares',1500],11:['Insurance premium',1500],12:['Sale of stocks',3000]};
const[t,a]=C[sum];
if(t==='jail')return toJail(p);if(t==='rest')return toRest(p);
if(t==='Birthday'){P.filter(q=>q!==p&&!q.out).forEach(q=>pay(q,500,p));return log('Birthday! Everyone gives '+p.name+' ₹500.')}
if(t==='Back to Mumbai'){if(p.pos>1)p.cash+=1500;p.pos=1;log(name+': back to Mumbai.');return land(sum)}
log(name+': '+t+(get?', receive ':', pay ')+rs(a));
if(t.includes('Darjeeling')){if(p.pos>23)p.cash+=1500;p.pos=23}
get?p.cash+=a:pay(p,a)}
function land(sum){const p=me(),s=B[p.pos];sel=s.p?s:null;
if(s.p){if(!s.o){phase='buy';log(s.n+' is for sale at '+rs(s.p))}
else if(s.o!==p&&!s.m){const r=rent(s);log(p.name+' pays '+rs(r)+' rent to '+s.o.name);pay(p,r,s.o)}
else log(p.name+' is at '+s.n)}
else if(s.n==='Chance'||s.n==='Community Chest')card(p,s.n==='Chance',sum);
else if(s.n==='Jail')toJail(p);
else if(s.n==='Rest House'||s.n==='Club'){const rest=s.n==='Rest House';P.filter(q=>q!==p&&!q.out).forEach(q=>rest?pay(q,100,p):pay(p,100,q));log(s.n+(rest?': collect':': pay')+' ₹100 per player.')}
else if(s.n.endsWith('Tax')){const a=Math.min(500,s.n==='Income Tax'?50*owned(p).length:tax(p,50,100));pay(p,a);log(s.n+': '+rs(a))}
else log(p.name+' is at Start.')}
function roll(){const p=me(),a=1+Math.random()*6|0,b=1+Math.random()*6|0;
$('#dice').textContent=String.fromCharCode(9855+a,9855+b);phase='end';
if(p.jail){if(a!==b){if(++p.jail>3){p.jail=0;log(p.name+' served 3 turns and is free.')}else log('No doubles. Still in Jail.');return draw()}p.jail=0;doubles=0}
else if(a===b){if(++doubles===3){toJail(p);return draw()}}else doubles=0;
const to=p.pos+a+b;if(to>=36)p.cash+=1500;p.pos=to%36;land(a+b);draw()}
function buy(){const p=me(),s=B[p.pos];if(p.cash<s.p)return;p.cash-=s.p;s.o=p;phase='end';log(p.name+' bought '+s.n);draw()}
function next(){const p=me();if(p.cash<0||over)return;
if(doubles&&!p.jail&&!p.out&&!p.skip){phase='roll';log(p.name+' rolls again.');return draw()}
doubles=0;sel=null;
for(;;){cur=(cur+1)%P.length;if(cur===0&&++round>limit&&limit)return finish();const q=me();if(q.out)continue;if(q.skip){q.skip=false;continue}break}
phase='roll';log(me().name+'’s turn');draw()}
const worth=p=>p.cash+owned(p).reduce((a,s)=>a+(s.m?s.p/2:s.p)+s.h*cost(s),0);
function finish(){over=true;const w=P.filter(p=>!p.out).sort((a,b)=>worth(b)-worth(a))[0];log('🏆 '+w.name+' wins with '+rs(worth(w)));draw()}
function bankrupt(){const p=me(),to=p.owes;
owned(p).forEach(s=>{const v=s.h*cost(s)/2;if(to)to.cash+=v;s.h=0;s.o=to||null;if(!to)s.m=false;else if(s.m)pay(to,s.p/20)});
if(to)to.cash+=p.cash;p.cash=0;p.out=true;doubles=0;log(p.name+' is bankrupt.');
if(P.filter(q=>!q.out).length===1)return finish();next()}
const canBuild=s=>{const g=group(s);if(!isSite(s)||g.length<3||g.some(t=>t.m)||s.h>3||s.o.cash<cost(s))return false;
return s.h<3?s.h===Math.min(...g.map(t=>t.h)):g.filter(t=>t.h>=3).length>=3};
const canSell=s=>s.h>0&&s.h===Math.max(...group(s).map(t=>t.h));
const bare=s=>group(s).every(t=>!t.h)||!isSite(s);
function build(s){s.o.cash-=cost(s);s.h++;draw()}
function unbuild(s){s.o.cash+=cost(s)/2;s.h--;draw()}
function mortgage(s){if(s.m){if(s.o.cash<s.p*.55)return;s.o.cash-=s.p*.55;s.m=false}else{s.o.cash+=s.p/2;s.m=true}draw()}
function trade(s,buyer){const seller=s.o,v=Math.floor(+prompt('Agreed price for '+s.n+' (₹)',s.p));
if(!(v>0)||v>buyer.cash||!confirm(seller.name+' sells '+s.n+' to '+buyer.name+' for '+rs(v)+'. Both agree?'))return;
buyer.cash-=v;seller.cash+=v;s.o=buyer;draw()}
function btn(box,text,fn,off){const b=document.createElement('button');b.textContent=text;b.onclick=fn;b.disabled=!!off;box.append(b)}
function deed(){const d=$('#deed'),s=sel,p=me();if(!s){d.textContent='Tap a property to see its deed, build, mortgage or trade.';return}
const base=s.p/10;d.innerHTML=`<b>${s.n}</b> ${rs(s.p)}<br>Owner: ${s.o?s.o.name:'Bank'}${s.m?' (mortgaged)':''}<br>`+(isSite(s)?`Rent ${rs(base)}, set ${rs(base*2)}<br>1–3 houses ${[5,12,25].map(x=>rs(base*x)).join(', ')}<br>Hotel ${rs(base*50)}. Each build ${rs(cost(s))}`:`Rent ${rs(base)} × utilities owned`)+'<br>';
if(over||p.bot)return;
if(s.o===p){if(isSite(s)){btn(d,s.h<3?'Build house':'Build hotel',()=>build(s),!canBuild(s));btn(d,'Sell building',()=>unbuild(s),!canSell(s))}
btn(d,s.m?'Lift mortgage':'Mortgage',()=>mortgage(s),s.m?p.cash<s.p*.55:!bare(s));
P.filter(q=>q!==p&&!q.out).forEach(q=>btn(d,'Sell to '+q.name,()=>trade(s,q),!bare(s)))}
else if(s.o)btn(d,'Buy from '+s.o.name,()=>trade(s,p),!bare(s))}
function draw(){B.forEach(s=>{const e=s.el;e.innerHTML=`${s.n}<small>${s.p?rs(s.p):''}${s.h===4?' 🏨':'🏠'.repeat(s.h)}${s.m?' 🔒':''}</small>`+P.map((p,i)=>!p.out&&p.pos===s.i?`<i class="tok" style="--p:${PC[i]}">${i+1}</i>`:'').join('');
e.classList.toggle('own',!!s.o);if(s.o)e.style.setProperty('--o',PC[P.indexOf(s.o)])});
$('#players').innerHTML=P.map((p,i)=>`<div class="card ${i===cur?'turn':''}" style="--p:${PC[i]}"><b>${i+1}. ${p.name}</b> ${p.out?'bankrupt':rs(p.cash)}${p.jail?' (in Jail)':''}<br><small>${owned(p).length} properties, net worth ${rs(worth(p))}</small></div>`).join('')+(limit?`<small>Round ${Math.min(round,limit)} of ${limit}</small>`:'');
const a=$('#acts'),p=me();a.innerHTML='';deed();
if(over)return btn(a,'New game',()=>location.reload());
if(p.bot)return setTimeout(bot,900);
if(phase==='roll'){btn(a,'Roll dice',roll,p.cash<0);if(p.jail)btn(a,'Pay ₹500 fine',()=>{pay(p,500);p.jail=0;draw()},p.cash<500)}
if(phase==='buy')btn(a,'Buy '+B[p.pos].n,buy,p.cash<B[p.pos].p);
if(phase!=='roll')btn(a,'End turn',next,p.cash<0);
if(p.cash<0){btn(a,'Declare bankruptcy',bankrupt);log('Raise money: sell buildings, mortgage or sell property.')}}
function bot(){const p=me();if(over||!p.bot)return;
if(p.cash<0){const h=owned(p).find(canSell),m=owned(p).find(s=>!s.m&&bare(s));return h?unbuild(h):m?mortgage(m):bankrupt()}
if(phase==='roll'){if(p.jail&&p.cash>10000){p.cash-=500;p.jail=0}return roll()}
if(phase==='buy'){phase='end';if(p.cash-B[p.pos].p>=3000)return buy()}
const s=owned(p).find(s=>canBuild(s)&&p.cash-cost(s)>8000);if(s)return build(s);next()}
for(let i=0;i<7;i++)$('#names').insertAdjacentHTML('beforeend',`<div class="row"><input maxlength="12" aria-label="Player ${i+1} name" value="Player ${i+1}"><select aria-label="Player ${i+1} type"><option value="h">Human</option><option value="c" ${i>0&&i<3?'selected':''}>Computer</option><option value="" ${i>2?'selected':''}>Not playing</option></select></div>`);
$('#go').onclick=()=>{P=[...document.querySelectorAll('.row')].filter(r=>r.lastChild.value).map(r=>({name:r.firstChild.value.replace(/[<>&"]/g,'')||'Player',bot:r.lastChild.value==='c',cash:+$('#cap').value,pos:0,jail:0}));
if(P.length<3)return alert('The rules need 3 to 7 players.');
limit=+$('#len').value;
B.forEach(s=>{const e=s.el=document.createElement('button'),i=s.i;e.className='tile';e.style.setProperty('--c',COL[s.g]);
const[r,c]=i<10?[1,i+1]:i<19?[i-8,10]:i<28?[10,28-i]:[37-i,1];e.style.gridArea=r+'/'+c;e.onclick=()=>{sel=s.p?s:null;deed()};$('#board').append(e)});
if(limit){const deck=B.filter(s=>s.p).sort(()=>Math.random()-.5);P.forEach(p=>deck.splice(0,2).forEach(s=>{s.o=p;p.cash-=s.p}))}
$('#setup').hidden=true;$('#game').hidden=false;log(P[0].name+' starts.');draw()};
