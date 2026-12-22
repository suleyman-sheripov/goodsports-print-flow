const modal=$('modal')
const photos=originals.map(uri=>URL.createObjectURL(new Blob([Uint8Array.from(atob(uri.split(',')[1]),c=>c.charCodeAt(0))],{type:'image/jpeg'})))
const mast='<div class="mast" style="background-image:url('+photos[0]+')"></div>'
const storeShot=(j)=>'<img draggable="false" class="original" width="1740" height="'+(j?1090:1544)+'" src="'+photos[j]+'" alt="Снимок сайта GoodSports · '+stage[here()]+'">'
let s,flow,step,notice=''
const here=()=>flow.steps[step], following=()=>flow.steps[step+1]
function startFlow(id,n=0){setupFlow(id,n);render()}
function setupFlow(id,n=0){
  flow=flows[id];step=n;notice='';attempt++
  const squad=flow.steps[0]==='team'
  s={sku:defaultSku(id),sel:[0,1,3],n:12,cart:squad?[0,1,3]:[],count:squad?12:1,done:new Set(),answer:'',proof:'',file:''}
}
const btn=(a,t,c='secondary',i='')=>'<button class="'+c+'" data-act="'+a+'">'+(i?ic(i):'')+t+'</button>'
const next=(a,t)=>btn(a,t+ic('right'),'primary')
function show(html,size=''){
modal.className=size;modal.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0
modal.querySelectorAll('.scroll').forEach(el=>el.scrollTop=0)
}
const bar=t=>'<div class="modalbar"><b>'+t+'</b><button aria-label="Закрыть" data-act="close">'+ic('x')+'</button></div>'
const ruleText='<p>'+brief+' Так мы сохраняем сроки изготовления для всех клиентов.</p>'+terms
const rules=()=>'<details><summary>Все требования к макету</summary>'+ruleText+'</details>'
const sum=a=>a.reduce((b,i)=>b+cost[i],0)
const chip=(a,t)=>btn(a,t,'link')
const meta='<div class="meta">5–7 рабочих дней <span>·</span> 100% предоплата</div>'
const hint=(t)=>'<div class="hint">'+ic('info')+'<div>'+t+'</div></div>'

function catalog(){
const places=here()==='places',banner=here()==='banner'
const note=banner?'<div class="banner">'+brief+meta+rules()+'</div>':''
const cards='<div class="shopbody"><h2>'+(places?'Где печатаем?':'Нанесение')+' <small>6</small></h2>'+note+
'<div class="shopgrid">'+short.map((name,i)=>'<div class="sale">'+btn('sku'+i,pic(i)+'<strong>'+name+'</strong>','product')+'<b>'+cash(cost[i])+'</b>'+btn('sku'+i,places?'Выбрать':buttonText[following()],'primary')+'</div>').join('')+'</div></div>'
if(places)return cards
const tags=short.map((name,i)=>'<button data-act="sku'+i+'" class="hot" aria-label="'+buttonText[following()]+' · '+name+'" style="left:'+((385+i%4*332)/17.4)+'%;top:'+((i<4?358:955)/15.44)+'%">'+(buttonText[following()]==='В корзину'?'':'<span>'+buttonText[following()]+'</span>')+'</button>').join('')
return '<div class="wideShop">'+(banner?mast+note:'')+'<div class="'+(banner?'cut':'')+'"><div class="liveShop">'+storeShot(0)+tags+'</div></div></div><div class="smallShop">'+cards+'</div>'
}
function service(){
let i=s.sku,choose=here()==='detail',explain=['Нужен оригинал герба в хорошем качестве. Фото с телефона и скриншоты не подходят.','Укажите номер, размер и цвет. Приложите шрифт или переведите цифры в кривые.','Укажите номер и размер для шорт. Проверьте цвет цифр и шрифт.','Проверьте написание фамилии. Приложите шрифт или переведите текст в кривые.','Нужен качественный оригинал логотипа спонсора. Лучше в векторе.','Укажите размер герба для шорт. Приложите качественный оригинал логотипа.'][i]

return '<div class="duo"><div class="photo">'+pic(i)+'</div><div class="desc"><h2>'+titles[i]+'</h2>'+meta+'<p>'+brief+'</p>'+
(choose?hint('<b>Что подготовить</b><p>'+explain+'</p>'):'<h3>Что у вас уже есть?</h3><div class="pair">'+btn('photo','Фото или скриншот',s.answer==='photo'?'chosen':'','photo')+btn('ready','Готовый макет',s.answer==='ready'?'chosen':'','file')+'</div>'+
(s.answer?hint(s.answer==='photo'?'Фото и скриншоты не подходят. Нужен чёткий оригинал. Сохранение снимка в PDF не улучшит качество.':explain):''))+
'<div class="money"><strong>'+cash(cost[i])+'</strong>'+forward()+'</div>'+rules()+'</div></div>'}
function forward(){return following()?next('next',buttonText[following()]):''}
function quality(){return '<div class="duo"><div><div class="bigcompare">'+preview('03')+'<input aria-label="Граница сравнения" type="range" min="0" max="100" value="50" id="split"><div><span>Скриншот</span><span>Вектор</span></div></div><p>Потяните разделитель влево или вправо.</p></div><div class="desc"><h2>Подойдёт ли герб?</h2><p>При увеличении на скриншоте теряется резкость. Сохранение в PDF этого не исправит.</p>'+hint('Нужен чёткий оригинал. Лучше в векторе. Качественный JPG тоже подходит.')+rules()+forward()+'</div></div>'}
function checkFile(){return '<div class="duo"><div class="drop" id="drop">'+ic('upload')+'<h3>Перетащите файл сюда</h3>'+btn('browse','Выбрать файл','dark')+'<input id="upload" type="file" hidden><span>Файл остаётся на устройстве</span></div><div class="desc"><h2>Проверка формата</h2><p>Принимаем CDR, PDF, EPS, JPG, TIFF и PSD. Скриншоты и фотографии с телефона не подходят.</p>'+hint('Сверяем расширение. Для JPG также покажем размер в пикселях. Качество печати нужно проверить отдельно.')+'<strong role="status" id="status">'+s.file+'</strong>'+rules()+forward()+'</div></div>'}
let attempt=0
function inspect(f){
if(!f)return;let k=++attempt,ext=f.name.split('.').pop().toLowerCase(),ok=f.name.includes('.')&&['cdr','pdf','eps','jpg','jpeg','tif','tiff','psd'].includes(ext)
function report(t){if(k!==attempt)return;s.file=t;if($('status'))$('status').textContent=t}
if(!f.size)return report('Пустой файл. Выберите другой.')
report(ok?'Расширение подходит. Содержимое не проверено.':'Такого расширения нет в списке. Выберите другой файл.')
if(ok&&/^jpe?g$/.test(ext)){let image=new Image(),url=URL.createObjectURL(f)
image.onload=()=>{report('JPG · '+image.naturalWidth+' × '+image.naturalHeight+' пикселей. Качество не проверено.');URL.revokeObjectURL(url)}
image.onerror=()=>{report('Не удалось открыть JPG. Проверьте файл.');URL.revokeObjectURL(url)};image.src=url}
}
function team(){return '<div class="duo"><div><h2>На всю команду</h2><p>Выберите услуги для одного игрока.</p>'+short.map((x,i)=>btn('sel'+i,'<span class="box">'+(s.sel.includes(i)?ic('tick'):'')+'</span>'+pic(i)+x+'<b>'+cash(cost[i])+'</b>','rowbtn')).join('')+'</div><div class="total"><h3>Сколько игроков?</h3><div class="pair">'+btn('less','−','')+'<input id="players" aria-label="Количество игроков" type="number" min="1" max="999" value="'+s.n+'">'+btn('more','+','')+'</div><p>Стоимость нанесения</p><h2 id="amount">'+cash(sum(s.sel)*s.n)+'</h2><p>'+cash(sum(s.sel))+' за игрока · без стоимости формы</p>'+forward()+'<p role="status" id="err">'+notice+'</p></div></div><p>'+brief+'</p>'+rules()}
const selected=()=>s.cart.length?s.cart:[s.sku]
function tasks(){let a=selected();return [...a.map(i=>['Герб для футболки','Макеты больших номеров','Макеты номеров для шорт','Макеты фамилий','Логотип спонсора','Герб для шорт'][i]),...(a.some(i=>[1,2,3].includes(i))?['Шрифты в кривых или файлами']:[]),'Размер и цвет для каждого нанесения']}


function receipt(){
let a=selected()
return '<div class="receipt"><h3>Ваш заказ</h3>'+a.map(i=>'<div class="row">'+pic(i)+short[i]+' × '+s.count+'<b>'+cash(cost[i]*s.count)+'</b></div>').join('')+'<div class="money">Итого <strong>'+cash(sum(a)*s.count)+'</strong></div>'+meta+'</div>'
}
function basket(){return '<h2>Корзина</h2><div class="duo basket">'+receipt()+'<div class="desc"><h3>Условия нанесения</h3><p>'+brief+'</p>'+rules()+(following()?forward():hint('Услуга в корзине. Демонстрация завершена.'))+'</div></div>'}
function cart(){
let t=tasks(),done=t.filter(x=>s.done.has(x)).length
return '<div class="duo">'+receipt()+'<div class="desc"><h2>Что подготовить?</h2><p>'+brief+'</p><strong>Готово '+done+' из '+t.length+'</strong><progress max="'+t.length+'" value="'+done+'"></progress><div>'+t.map((item,i)=>btn('done'+i,'<span class="box">'+(s.done.has(item)?ic('tick'):'')+'</span>'+item,'rowbtn')).join('')+'</div>'+rules()+forward()+'</div></div>'}
function memo(){return '<div class="memo"><h2>Памятка к заказу</h2><p>'+selected().map(i=>short[i]+' × '+s.count).join(' · ')+'</p><ul>'+tasks().map(x=>'<li>'+x+'</li>').join('')+'</ul>'+btn('save','Скачать памятку (.txt)','dark','file')+ruleText+'</div>'}
function proof(){
const a=selected(),i=a.includes(s.proofSku)?s.proofSku:a.includes(1)?1:a[0]
const [what,want,seen]=[
 ['цвет герба','Белый','Лаймовый'],['номер','01','10'],['номер','01','10'],['фамилию','ГРЕС','ГРЕСЬ'],['надпись','СПОНСОР КЛУБА','СПОНСОР КОМАНДЫ'],['цвет герба','Белый','Лаймовый']
][i]
if(here()==='feedback')return '<div class="duo"><div class="photo">'+pic(i)+'</div><div class="desc"><h2>Нужно исправление</h2>'+hint((s.proof==='approve'?'Вы выбрали «Всё верно». В примере есть расхождение. ':'')+'В заявке «'+want+'», на макете «'+seen+'».')+'<p>Печать ждёт согласования. Перед подтверждением сверьте макет ещё раз.</p>'+btn('prev','Вернуться к проверке','secondary','back')+'</div></div>'
const result=''
return (a.length>1?'<div class="steps">'+a.map(j=>btn('proof'+j,short[j],j===i?'dark':'secondary')).join('')+'</div>':'')+'<div class="duo"><div class="photo">'+pic(i)+'</div><div class="desc"><label>Учебный пример · '+short[i]+'</label><h2>Сверьте '+what+'</h2><p>Сравните пример заявки с изображением. Найдите расхождение до печати.</p><div class="money receipt">В заявке <strong>'+want+'</strong></div><p>После подтверждения исправить опечатки нельзя.</p><div class="pair">'+btn('wrong','Есть ошибка','dark')+btn('approve','Всё верно')+'</div>'+result+'</div></div>'}

function placed(){return '<div class="duo">'+receipt()+'<div class="desc"><label>Учебный пример</label><h2>Заказ оформлен</h2><p>Перед печатью мы пришлём макет на согласование. Проверьте надписи и номера.</p>'+rules()+forward()+'</div></div>'}
function popup(){return '<div class="popup"><div class="ghost">'+storeShot(0)+'</div><div class="popcontent desc"><label>Добавлено в корзину</label><h2>'+short[s.sku]+'</h2><p>'+brief+'</p>'+meta+rules()+next('next','Перейти в корзину')+'</div></div>'}
const screens={catalog,places:catalog,banner:catalog,ready:service,detail:service,basket,popup,list:cart,compare:quality,file:checkFile,team,placed,memo,proof,feedback:proof}
function page(){
 const key=here()
 if(!flow.index)return '<button class="zoomPhoto" data-act="magnify" aria-label="Изменить масштаб снимка">'+storeShot(step)+'</button>'
 const full=key==='catalog'||key==='banner'
 const bread=['popup','places','banner','catalog'].includes(key)?'':'<div class="bread">Главная <span>›</span> Нанесение <span>›</span> '+stage[key]+'</div>'
 return '<div class="sitepage">'+(full?'':mast)+'<div class="demo kind-'+key+'">'+bread+screens[key]()+'</div></div>'
}
function render(){
 if(flow.studio)return studioDemo()
 let end=!following(),live=flow.index===0
 const title='<span class="tag">'+num(flow.index)+'</span>'+flow.title
 const caption=live?'Снимок сайта · Нажмите для увеличения':'Демо · Ничего не отправляется'
 show(bar(title)+'<div class="stepbar">'+(step+1)+' / '+flow.steps.length+' &nbsp; · &nbsp; '+stage[here()]+'</div><div class="scroll">'+page()+'</div><div class="dfoot">'+btn(step?'prev':'close',step?'Назад':'Закрыть','secondary','back')+'<span>'+caption+'</span>'+btn(end?'close':'next',end?'Завершить':(live?stage[following()]:'Далее')+ic('right'),'dark')+'</div>','demoModal'+(live?' actual':''))
 let drop=$('drop')
if(drop){drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')};drop.ondragleave=()=>drop.classList.remove('over');drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');inspect(e.dataTransfer.files[0])};$('upload').onchange=e=>inspect(e.target.files[0])}
if($('split'))$('split').oninput=e=>e.target.parentElement.style.setProperty('--split',e.target.value+'%')
if($('players')){$('players').oninput=e=>{let n=+e.target.value;if(Number.isInteger(n)&&n>=1&&n<=999){s.n=n;$('amount').textContent=cash(sum(s.sel)*n);$('err').textContent=''}else $('err').textContent='Введите от 1 до 999 игроков.'};$('players').onchange=e=>{e.target.value=s.n;$('err').textContent=''}}
}

function action(a){
 if(flow.studio)return studioMove(a)
 if(!a)return
 if(a==='magnify'){modal.querySelector('.zoomPhoto').classList.toggle('magnified');return}
 if(a==='close')return modal.close()
 if(a==='prev'){if(step>0)step--;return render()}
 const i=Number(a.match(/\d+$/)?.[0])
 if(a.startsWith('sku')){s.sku=i;s.answer='';s.cart=[];s.done.clear();s.proof='';a='next'}
 if(a==='photo'||a==='ready')s.answer=a
 if(a==='browse')return $('upload').click()
 if(a.startsWith('sel')){s.sel=s.sel.includes(i)?s.sel.filter(x=>x!==i):[...s.sel,i];notice=''}
 if(a==='less'||a==='more')s.n=Math.min(999,Math.max(1,s.n+(a==='more'?1:-1)))
 if(a.startsWith('done')){let t=tasks()[i];s.done.has(t)?s.done.delete(t):s.done.add(t)}
if(a==='save'){
let text=modal.querySelector('.memo').innerText.replace('Скачать памятку (.txt)','')
let l=document.createElement('a');l.href=URL.createObjectURL(new Blob(['\uFEFF',text],{type:'text/plain;charset=utf-8'}));l.download='GoodSports.txt';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),2000);return}
if(a.startsWith('proof')){s.proofSku=i;s.proof=''}

 if(a==='wrong'||a==='approve'){s.proof=a;a='next'}
 if(a==='next'){
   if(!following())return modal.close()
   if(here()==='team'){
     if(!s.sel.length){$('err').textContent='Выберите хотя бы одну услугу.';return}
     s.cart=[...s.sel];s.count=s.n
   }
   step++;return render()
 }
 const y=modal.querySelector('.scroll').scrollTop,opened=modal.querySelector('details[open]')!=null
 render();if(opened&&modal.querySelector('details'))modal.querySelector('details').open=true
 modal.querySelector('.scroll').scrollTop=y
}
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}})
