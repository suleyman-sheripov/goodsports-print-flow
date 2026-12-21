const board=$('board'),modal=$('modal'),picker=$('chooser')
const W=440,X=542,Y=865,H=572
const bounds=()=>board.getBoundingClientRect()
const nextName=(f,j)=>buttonText[f.steps[j+1]]
function preview(){return '<div class="compare">'+crest+'<div class="blur">'+crest+'</div><u>‹ ›</u></div>'}
function miniShop(s){
return '<div class="pgrid">'+short.map((name,i)=>'<div>'+pic(i)+'<span>'+name+'</span><b>'+cash(cost[i])+'</b></div>').join('')+'</div>'
}
function mock(f,j){
const k=f.steps[j],i=defaultSku(f.index),teamOrder=f.steps.includes('team'),label=nextName(f,j)
const call=t=>'<b class="cta">'+t+'</b>'
const row=(x,n=1)=>'<div class="lineitem">'+pic(x)+'<span>'+short[x]+(n>1?' × '+n:'')+'</span><strong>'+cash(cost[x]*n)+'</strong></div>'
const cells=()=>[0,1,2,3,4,5].map(x=>'<div>'+pic(x)+short[x]+'</div>').join('')
const check=t=>'<div class="todo"><u>'+ic('tick')+'</u>'+t+'</div>'
const total=teamOrder?'354,00 BYN':cash(cost[i])
const top='<div class="headmini"><img src="logo.svg" alt=""><span>Нанесение</span>'+ic('bag')+'</div>'
let inner=''
switch(k){
case 'catalog':case 'banner':case 'places':
inner='<h3>'+(k==='places'?'Где печатаем?':'Нанесение')+'</h3>'+(k==='banner'?'<div class="alert">Только по готовому макету</div>':'')+(k==='places'?'<div class="places">'+cells()+'</div>':miniShop())+call(label);break
case 'detail':case 'ready':
inner='<div class="selpic">'+pic(i)+'<div><strong>Герб команды<br>на футболку</strong><p>5–7 рабочих дней</p><b>'+cash(cost[i])+'</b></div></div>'+(k==='detail'?'<div class="alert"><b>Нужен готовый макет</b><br>Чёткий логотип, лучше в векторе.<br>Не подбираем цвет и размер.</div>':'<b>Что у вас уже есть?</b><div class="twice"><span>Фото</span><span>Готовый макет</span></div>')+call(label);break
case 'popup':inner=miniShop()+'<div class="shade"><div><h3>Услуга в корзине</h3><p>Печатаем по готовому макету. Размер, цвет и шрифт указываете вы.</p>'+call('Перейти в корзину')+'</div></div>';break
case 'basket':case 'list':
inner='<h3>Ваш заказ</h3>'+(teamOrder?[0,1,3].map(x=>row(x,12)).join(''):row(i))+(k==='list'?'<div class="todolist"><b>Что подготовить</b>'+check('Готовый макет')+check('Размер и цвет')+'</div>':'')+'<div class="subtotal">Итого <b>'+total+'</b></div>'+(label?call(label):'<div class="okbar">'+ic('tick')+' В корзине</div>');break
case 'placed':inner='<div class="centered"><i>'+ic('tick')+'</i><h3>Заказ оформлен</h3><p>Перед печатью мы пришлём<br>макет на согласование.</p></div>'+(label?call(label):'');break
case 'compare':inner='<div class="pm">'+preview()+'</div><div class="subtotal">Скриншот <b>Вектор</b></div>'+call(label);break
case 'file':inner='<h3>Проверить формат</h3><div class="filemock">'+ic('upload')+'Выбрать файл</div><p>CDR, PDF, EPS, JPG, TIFF, PSD</p>'+call(label);break
case 'team':inner='<h3>Нанесение на команду</h3><div class="squad">'+[0,1,3].map(x=>pic(x)).join('')+'</div><div class="subtotal">Игроков <b>−　12　+</b></div><div class="subtotal">Итого <b>354,00 BYN</b></div>'+call('В корзину');break
case 'proof':inner='<h3>Проверьте номер</h3><div class="selpic">'+pic(1)+'<div>В заявке<strong>01</strong>На макете <strong>10</strong></div></div><div class="twice"><span>Есть ошибка</span><span>Всё верно</span></div>';break
case 'feedback':inner='<div class="centered">'+ic('info')+'<h3>Нужно исправление</h3><p>В заявке номер 01, на макете 10.</p><div class="alert">Печать ждёт согласования</div></div>';break
case 'memo':inner='<h3>Памятка к заказу</h3>'+row(i)+'<div class="todolist">'+check('Готовый макет')+check('Чёткий логотип')+check('Размер и цвет')+'</div>'+call('Скачать памятку');break
}
return top+'<div class="pbody p-'+k+'">'+inner+'</div>'
}
const flowW=f=>(f.steps.length-1)*X+W
const allParts=[]
for(const f of flows){
const id=f.index
allParts.push({id:'title'+id,x:0,y:id*Y,w:flowW(f),html:'<div class="flowtitle"><small>'+type(id)+' '+num(id)+'</small><h2>'+f.title+'</h2><p>'+f.summary+'</p></div>'})
f.steps.forEach((k,j)=>{
let arrow=j?'<div class="arrow"><span>'+(f.steps[j-1]==='popup'?'Перейти':goLabel[k])+'</span><svg width="86" height="22" viewBox="0 0 86 22"><path d="M1 11H82M73 2l9 9-9 9" stroke="currentColor" fill="none" stroke-width="2.6"/></svg></div>':''
allParts.push({id:'s'+id+'-'+j,x:X*j,y:Y*id+127,w:W,html:arrow+'<button class="screen" data-flow="'+id+'" data-step="'+j+'"><div class="steptitle"><span>'+ (j+1)+'</span>'+stage[k]+ic('up')+'</div><div class="window">'+mock(f,j)+'</div></button>'})
})
}
picker.innerHTML=[0,10].map((n,k)=>'<optgroup label="'+(k?'Комбинации':'Отдельные решения')+'">'+flows.slice(n,k?14:10).map(f=>'<option value="'+f.index+'">'+num(f.index)+' · '+f.title+'</option>').join('')+'</optgroup>').join('')
const hashIndex=()=>Math.max(0,Math.min(13,Number(location.hash.match(/^#flow-(\d+)$/)?.[1]||1)-1))
let active=hashIndex(),engine=null,v={x:0,y:0,zoom:1}
function mark(i){
 active=i;picker.value=i
 document.querySelectorAll('.switch button').forEach((a,j)=>a.classList.toggle('on',j===Number(i>=10)))
 for(const [a,off] of [['prior',i===0],['after',i===13]])document.querySelector('[data-act="'+a+'"]').disabled=off
}
function paint(p){v=p
board.style.backgroundSize=24*p.zoom+'px '+24*p.zoom+'px'
board.style.backgroundPosition=p.x+'px '+p.y+'px'
$('scale').textContent=Math.round(p.zoom*100)+'%'
if(!engine&&$('paper'))$('paper').style.transform='translate('+p.x+'px,'+p.y+'px) scale('+p.zoom+')'
let center=(board.clientHeight/2-p.y)/p.zoom
let nearest=Math.max(0,Math.min(13,Math.round((center-H/2)/Y)))
if(nearest!==active)mark(nearest)
}
function viewport(p,ms=0){if(engine)engine.setViewport(p,{duration:ms});else paint(p)}
function home(fit=false,ms=0){
let {width:w,height:h}=bounds(),width=flowW(flows[active])
let z=Math.max(.15,Math.min(1.35,(h-50)/H,(w- (w<700?30:82))/(w<940&&!fit?W:width)))
let x=Math.max(15,(w-width*z)/2),y=(h-H*z)/2-active*Y*z
if(w<940){z=Math.min(z,(h-24)/(H+80));x=Math.max(12,(w-(fit?width:W)*z)/2);y=(h-(H-76)*z)/2-active*Y*z}
viewport({zoom:z,x,y},ms)
}
function selectFlow(n){let i=Math.max(0,Math.min(13,n));mark(i);home();try{history.replaceState(null,'','#flow-'+(i+1))}catch{}}
picker.onchange=()=>selectFlow(+picker.value)
window.addEventListener('hashchange',()=>selectFlow(hashIndex()))
function zoomTo(z,x=innerWidth/2,y=board.clientHeight/2){z=Math.max(.15,Math.min(z,2.25));viewport({x:x-(x-v.x)*z/v.zoom,y:y-(y-v.y)*z/v.zoom,zoom:z})}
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
if(modal.contains(a)){action(a.dataset.act);return}
if(board.contains(a)&&moving&&!engine){moving=false;return}
let {act,flow,step}=a.dataset
if(flow!==undefined)return startFlow(+flow,+step)
if(act==='play')return startFlow(active,0)
if(act==='home'||act==='single')selectFlow(0)
if(act==='combos')selectFlow(10)
if(act==='prior'||act==='after')selectFlow(active+(act==='after'?1:-1))
if(act==='reset')home(true)
if(act==='plus'||act==='minus')zoomTo(v.zoom*(act==='plus'?1.25:.8))
})
