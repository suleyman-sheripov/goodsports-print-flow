const board=$('board'), modal=$('modal')
const layout=[main,['02','03','10'],['08','06','11']],W=332,H=321,X=396,Y=415,BW=X*3+W,BH=Y*2+H+56
const cards=[]
const gallery=arr=>arr.map(i=>pic(i)).join('')
function preview(id){
switch(id){
case '09':return '<div class="tinyshop"><b><em>///</em> Только готовый макет</b><div>'+gallery([0,1,2,3])+'</div></div>'
case '01':return pic(0,'hero')+'<div class="opts"><span>'+ic('photo')+'Фото</span><span>'+ic('file')+'Макет</span></div>'
case '04':return '<div class="pad"><b>Готово 2 из 3</b><s></s>'+['Герб команды','Номера','Фамилии'].map((t,i)=>'<div><u>'+(i<2?ic('tick'):'')+'</u>'+t+'</div>').join('')+'</div>'
case '07':return pic(1,'hero')+'<div class="stub">В заявке<b>01</b><span>Сверить</span></div>'
case '02':return '<div class="smallgrid">'+gallery([0,1,2,3,4,5])+'</div>'
case '03':return '<div class="compare">'+crest+'<div class="blur">'+crest+'</div><u>‹ ›</u></div>'
case '10':return '<div class="quick">'+pic(2)+'<div>'+ic('tick')+' Добавлено<b>Номер на шорты</b><span>К заказу нужен макет</span></div></div>'
case '08':return '<div class="calc">12 игроков<b>354,00 <small>BYN</small></b><span>29,50 BYN за игрока</span></div>'
case '06':return '<div class="drag">'+ic('upload')+'Выбрать файл</div>'
case '11':return '<div class="quick">'+ic('file')+'<div><b>Мой заказ.txt</b>Скачать памятку</div></div>'
}}
layout.forEach((row,r)=>row.forEach((id,c)=>{
const [title,sub,badge]=items[id]
cards.push({id,x:c*X,y:r*Y,html:'<div class="caption '+(r?'alt':'')+'">'+(r?badge:'<span>'+(c+1)+'</span>'+stages[c])+'</div><button class="card k'+id+'" data-item="'+id+'"><div class="art">'+preview(id)+'</div><div class="txt"><div><small>'+id+'</small><strong>'+title+'</strong>'+ic('up')+'</div><p>'+sub+'</p></div></button>'})
}))
const mapSVG='<svg class="lines" width="'+BW+'" height="'+BH+'"><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M1 1L6 4 1 7" fill="none" stroke="#262928" stroke-width="1.5"/></marker></defs>'+[0,1,2].map(c=>'<path d="M'+(c*X+W)+' 209h55" stroke="#262928" stroke-width="2.6" marker-end="url(#arrow)"/><path d="M'+(c*X+18)+' 370v45m0 370v45" stroke="#717873" stroke-width="2" stroke-dasharray="5 6"/>').join('')+'</svg>'
const extras='<div class="extras"><h3>Как пройти путь</h3><p>Нажмите на экран, чтобы попробовать его. Сплошная стрелка ведёт к следующему этапу, пунктир группирует идеи.</p><button data-act="mix">Смотреть комбинации '+ic('right')+'</button><p class="footnote">'+note+'</p></div>'
const allParts=[{id:'lines',x:0,y:0,html:mapSVG},...cards,{id:'note',x:3*X,y:Y+48,html:extras}]
const mini=$('mini')
mini.innerHTML=cards.map(a=>'<button data-center="'+a.id+'" title="'+items[a.id][0]+'" style="left:'+(a.x/BW*100)+'%;top:'+((a.y+48)/BH*100)+'%"></button>').join('')+'<div></div>'
let v={x:0,y:0,zoom:1},engine=null
const bounds=()=>board.getBoundingClientRect()
function paint(p){v=p;board.style.backgroundSize=24*p.zoom+'px '+24*p.zoom+'px';board.style.backgroundPosition=p.x+'px '+p.y+'px'
 $('scale').textContent=Math.round(p.zoom*100)+'%'
 const {width:w,height:h}=bounds()
 Object.assign(mini.lastChild.style,{left:100*(-p.x/p.zoom)/BW+'%',top:100*(-p.y/p.zoom)/BH+'%',width:100*w/BW/p.zoom+'%',height:100*h/BH/p.zoom+'%'})
 if(!engine&&$('paper'))$('paper').style.transform='translate('+p.x+'px,'+p.y+'px) scale('+p.zoom+')'}
function viewport(p,ms=0){if(engine)engine.setViewport(p,{duration:ms});else paint(p)}
function home(fit=false,ms=0){
const {width:w,height:h}=bounds(),mobile=w<740,top=mobile?105:117
let z=fit?Math.min((w-34)/BW,(h-top-78)/BH,1.1):mobile?Math.min((w-36)/W,1.12):Math.min(1.15,(w-74)/(w<1110?W+X*2:BW))
z=Math.max(.15,z);viewport({zoom:z,x:fit||w>=1110?(w-BW*z)/2:mobile?(w-W*z)/2:37,y:top},ms)}
function zoomTo(z,x=innerWidth/2,y=board.clientHeight/2){z=Math.max(.15,Math.min(z,2.25));viewport({x:x-(x-v.x)*z/v.zoom,y:y-(y-v.y)*z/v.zoom,zoom:z})}
function focusCard(id){let a=cards.find(n=>n.id===id),z=Math.min(1.15,(innerWidth-32)/W,(board.clientHeight-134)/H);viewport({x:innerWidth/2-(a.x+W/2)*z,y:board.clientHeight/2+20-(a.y+210)*z,zoom:z},330)}
function nativeBoard(){board.innerHTML='<div id="paper">'+allParts.map(n=>'<div style="position:absolute;left:'+n.x+'px;top:'+n.y+'px">'+n.html+'</div>').join('')+'</div>';home()}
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
window.addEventListener('keydown',e=>{if(modal.open||e.ctrlKey||e.metaKey)return
if(e.key==='0')home(true);if(e.key==='Home')home()
if(e.key==='+'||e.key==='=')zoomTo(v.zoom*1.2)
if(e.key==='-')zoomTo(v.zoom/1.2)
if(e.key.startsWith('Arrow')){e.preventDefault();viewport({...v,x:v.x+(e.key==='ArrowRight'?-165:e.key==='ArrowLeft'?165:0),y:v.y+(e.key==='ArrowDown'?-160:e.key==='ArrowUp'?160:0)},120)}})
document.addEventListener('click',e=>{
let a=e.target.closest('button,[data-act]');if(!a)return
if(board.contains(a)&&moving&&!engine){moving=false;return}
let {act,item,center}=a.dataset
if(center)return focusCard(center)
if(item)return startItem(item)
if(act==='home'||act==='reset')home(false,300)
else if(act==='fit')home(true,320)
else if(act==='plus'||act==='minus')zoomTo(v.zoom*(act==='plus'?1.25:.8))
else if(act)action(act,a)
})

