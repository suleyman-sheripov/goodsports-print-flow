const board=$('board'),picker=$('chooser')
const W=504,X=620,Y=1130,H=746
const bounds=()=>board.getBoundingClientRect()
function preview(){return '<div class="compare">'+crest+'<div class="blur">'+crest+'</div><u>‹ ›</u></div>'}
const issues=[
 ['Условия легко пропустить','Кнопка «В корзину» доступна сразу. Покупатель может пропустить карточку услуги.'],
 ['Непонятно, что подготовить','Сайт просит выбрать UNI, но не объясняет, что для печати нужен готовый макет с размером, цветом и шрифтом.'],
 ['Условия оплаты расходятся','Карточка обещает оплату при получении. В корзине нет предупреждения, что для печати нужна 100% предоплата.']
]
const risks=['','Для нескольких нанесений придётся повторить выбор.','Быстрое добавление из каталога всё ещё позволяет пропустить подсказку.','При заказе нескольких услуг окно может надоесть.','По одному примеру сложно оценить качество своего файла.','Подходящее расширение ещё не гарантирует качество печати.','Покупатель узнаёт о макете только в корзине.','На этом этапе неподходящий файл уже может задержать заказ.','Для разных наборов услуг придётся считать игроков отдельно.','Покупатель может пролистать блок с условиями.','Клиент узнаёт подробности уже после оформления.','При быстрой покупке из каталога видны только общие условия.','Дополнительные шаги замедляют заказ с готовым файлом.','Условия повторяются на нескольких шагах.','Для каждого игрока нужно отдельно сверить фамилию и номер.']
const flowW=f=>(f.steps.length-1)*X+W
const allParts=[]
for(const f of flows){
 const id=f.index
 allParts.push({id:'title'+id,x:0,y:id*Y,w:flowW(f),html:'<div class="flowtitle"><small>'+type(id)+' '+num(id)+'</small><h2>'+f.title+'</h2><p>'+f.summary+'</p></div>'})
 f.steps.forEach((k,j)=>{
 setupFlow(id,j)
 const arrow=j?'<div class="arrow"><span>'+(f.steps[j-1]==='popup'?'Перейти':goLabel[k])+'</span><svg width="86" height="22" viewBox="0 0 86 22"><path d="M1 11H82M73 2l9 9-9 9" stroke="currentColor" fill="none" stroke-width="2.6"/></svg></div>':''
 const content=f.studio?studioFrame(f,j,true):page().replace(/ id="/g,' data-ref="')
 const label=stage[k]
 const screen='<div class="screen"><div class="steptitle"><span>'+(j+1)+'</span>'+label+ic('up')+'</div><div class="window w-'+k+'"><div class="pagePreview" inert aria-hidden="true">'+content+'</div></div><button class="hit" aria-label="Открыть · '+label+'" data-flow="'+id+'" data-step="'+j+'"></button></div>'
 const note=f.studio?studioNote(f,j):!id?'<div class="issue"><b>'+(j+1)+'. '+issues[j][0]+'</b><p>'+issues[j][1]+'</p></div>':''
 allParts.push({id:'s'+id+'-'+j,x:X*j,y:Y*id+127,w:W,html:arrow+screen+note})
 })
 if(id&&!f.studio)allParts.push({id:'risk'+id,x:0,y:Y*id+(['banner','catalog'].includes(f.steps[0])?700:520),w:flowW(f),html:'<div class="limit"><b>Риск</b> '+risks[id]+'</div>'})
}
picker.innerHTML=[0,1,11,15].map((n,k)=>'<optgroup label="'+['Действующий сайт','Отдельные решения','Комбинации','Первые 8 вариантов'][k]+'">'+flows.slice(n,[1,11,15,flows.length][k]).map(f=>'<option value="'+f.index+'">'+num(f.index)+' · '+f.title+'</option>').join('')+'</optgroup>').join('')
const hashIndex=()=>Math.max(0,Math.min(flows.length-1,Number(location.hash.match(/^#flow-(\d+)$/)?.[1]||0)))
let active=hashIndex(),engine=null,v={x:0,y:0,zoom:1}
function mark(i){
 active=i;picker.value=i
 document.querySelector('[data-act=play]').innerHTML=ic('play')+(i?'Пройти флоу':'Смотреть снимки')
 document.querySelectorAll('.switch button').forEach((a,j)=>a.classList.toggle('on',j===(i===0?0:i<11?1:i<15?2:3)))
 for(const [a,off] of [['prior',i===0],['after',i===flows.length-1]])document.querySelector('[data-act="'+a+'"]').disabled=off
}
function paint(p){v=p
const gap=Math.min(92,Math.max(32,44*p.zoom))
const opacity=Math.min(.14,Math.max(0,(p.zoom-.48)*.24))
board.style.setProperty('--reading',String(Math.min(1.48,Math.max(1,.74/p.zoom))))
board.style.backgroundImage=opacity?'radial-gradient(circle,rgba(60,77,64,'+opacity+') .85px,transparent 1.15px)':'none'
board.style.backgroundSize=gap+'px '+gap+'px'
board.style.backgroundPosition=p.x+'px '+p.y+'px'
$('scale').textContent=Math.round(p.zoom*100)+'%'
if(!engine&&$('paper'))$('paper').style.transform='translate('+p.x+'px,'+p.y+'px) scale('+p.zoom+')'
let center=(board.clientHeight/2-p.y)/p.zoom
let nearest=Math.max(0,Math.min(flows.length-1,Math.round((center-H/2)/Y)))
if(nearest!==active)mark(nearest)
}
function viewport(p,ms=0){if(engine)engine.setViewport(p,{duration:ms});else paint(p)}
function home(fit=false,ms=0){
let {width:w,height:h}=bounds(),width=flowW(flows[active])
let height=flows[active].studio?685:!active?805:flows[active].steps[0]==='banner'?785:!['banner','catalog'].includes(flows[active].steps[0])?610:H
let z=Math.max(.15,Math.min(1.35,(h-44)/height,(w- (w<700?30:82))/(w<940&&!fit?W:width)))
let x=Math.max(15,(w-width*z)/2),y=(h-height*z)/2-active*Y*z
if(w<940){z=Math.min(z,(h-24)/(height+85));x=Math.max(12,(w-(fit?width:W)*z)/2);y=(h-(height-85)*z)/2-active*Y*z}
viewport({zoom:z,x,y},ms)
}
function selectFlow(n){let i=Math.max(0,Math.min(flows.length-1,n));mark(i);home();try{history.replaceState(null,'','#flow-'+i)}catch{}}
picker.onchange=()=>selectFlow(+picker.value)
window.addEventListener('hashchange',()=>selectFlow(hashIndex()))
function zoomTo(z,x=innerWidth/2,y=board.clientHeight/2){z=Math.max(.15,Math.min(z,4));viewport({x:x-(x-v.x)*z/v.zoom,y:y-(y-v.y)*z/v.zoom,zoom:z})}
mark(active)
function nativeBoard(){board.innerHTML='<div id="paper">'+allParts.map(n=>'<div style="position:absolute;width:'+n.w+'px;left:'+n.x+'px;top:'+n.y+'px">'+n.html+'</div>').join('')+'</div>';home()}
nativeBoard()
let points=new Map(),moving=false
board.addEventListener('pointerdown',e=>{if(engine)return;moving=false;points.set(e.pointerId,[e.clientX,e.clientY])})
board.addEventListener('pointermove',e=>{if(engine||!points.has(e.pointerId))return
const [x,y]=points.get(e.pointerId),dx=e.clientX-x,dy=e.clientY-y
if(!moving&&Math.abs(dx)+Math.abs(dy)<5)return
moving=true;board.setPointerCapture(e.pointerId)
const other=[...points].find(([k])=>k!==e.pointerId)?.[1]
if(other){let [a,b]=other;zoomTo(v.zoom*Math.hypot(e.clientX-a,e.clientY-b)/Math.max(1,Math.hypot(x-a,y-b)),a,b-bounds().top)}
else paint({...v,x:v.x+dx,y:v.y+dy})
points.set(e.pointerId,[e.clientX,e.clientY])})
for(const t of ['pointerup','pointercancel'])window.addEventListener(t,e=>points.delete(e.pointerId))
board.addEventListener('wheel',e=>{if(engine)return;e.preventDefault();zoomTo(v.zoom*Math.exp(-e.deltaY*.0016),e.clientX,e.clientY-bounds().top)},{passive:false})
let lastSize=innerWidth;window.addEventListener('resize',()=>{if(Math.abs(innerWidth-lastSize)>80){home();lastSize=innerWidth}else paint(v)})

window.addEventListener('keydown',e=>{if(modal.open||e.ctrlKey||e.metaKey||e.target===picker)return
if(e.key==='0')home(true);if(e.key==='Home')home()
if(e.key==='+'||e.key==='=')zoomTo(v.zoom*1.2)
if(e.key==='-')zoomTo(v.zoom/1.2)
if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();selectFlow(active+(e.key==='ArrowDown'?1:-1))}
if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();viewport({...v,x:v.x+(e.key==='ArrowRight'?-1:1)*X*v.zoom},150)}})
document.addEventListener('click',e=>{
const a=e.target.closest('button');if(!a||a.disabled)return
if(modal.contains(a)){
 if(a.dataset.act==='magnify'){
 const box=a.getBoundingClientRect(),scroll=modal.querySelector('.scroll')
 const x=e.detail?(e.clientX-box.x)/box.width:.5,y=e.detail?(e.clientY-box.y)/box.height:.5
 action('magnify')
 scroll.scrollLeft=x*a.offsetWidth-scroll.clientWidth/2
 scroll.scrollTop=y*a.offsetHeight-scroll.clientHeight/2
 return
 }
 action(a.dataset.act);return
}
if(board.contains(a)&&moving&&!engine){moving=false;return}
let {act,flow,step}=a.dataset
if(flow!==undefined)return startFlow(+flow,+step)
if(act==='play')return startFlow(active,0)
if(act==='home')selectFlow(0)
if(act==='single')selectFlow(1)
if(act==='studio')selectFlow(studioBase)
if(act==='combos')selectFlow(11)
if(act==='prior'||act==='after')selectFlow(active+(act==='after'?1:-1))
if(act==='reset')home(true)
if(act==='plus'||act==='minus')zoomTo(v.zoom*(act==='plus'?1.25:.8))
})
