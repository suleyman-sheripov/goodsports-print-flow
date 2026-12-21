let s,back=[],route=0,mode='09',notice=''
function fresh(){s={sku:0,sel:[0,1,3],n:12,cart:[],count:1,done:new Set(),answer:'',proof:'',file:'',number:1};back=[];notice=''}
fresh()
const btn=(a,t,c='secondary',i='')=>'<button class="'+c+'" data-act="'+a+'">'+(i?ic(i):'')+t+'</button>'
const next=(a,t)=>btn(a,t+ic('right'),'primary')
function show(html,size=''){
modal.className=size;modal.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0
modal.querySelectorAll('.scroll').forEach(el=>el.scrollTop=0)
}
const bar=t=>'<div class="modalbar"><b>'+t+'</b><button aria-label="Закрыть" data-act="close">'+ic('x')+'</button></div>'
const block=(title,body)=>show(bar(title)+'<div class="scroll plain">'+body+'</div>','simple')
const ruleText='<p>'+brief+' Так мы сохраняем сроки изготовления для всех клиентов.</p>'+terms
const rules=()=>'<details><summary>Все требования к макету</summary>'+ruleText+'</details>'
const row=(ids)=>'<div class="steps">'+ids.map((n,i)=>(i?ic('right'):'')+'<span>'+n+' · '+items[n][0]+'</span>').join('')+'</div>'
function mix(){show(bar('Комбинации')+'<div class="scroll plain"><h2>Четыре пути покупателя</h2><p>Выберите сценарий. Номера на карте обозначают идеи, порядок задают стрелки.</p><div class="routes">'+routes.map(([tag,title,sub,ids,risk],i)=>'<section><label>'+tag+'</label><h3>'+title+'</h3><p>'+sub+'</p>'+row(ids)+'<p class="risk">'+risk+'</p>'+next('route'+i,'Пройти сценарий')+'</section>').join('')+'</div><p>'+note+'</p></div>','wide')}
function help(){block('Карта решений','<h2>От каталога до печати</h2><p>Чёрные кружки показывают порядок этапов. Номера на карточках помогают найти идею.</p><h3>Как двигаться</h3><p>Перетаскивайте холст мышью или пальцем. Колесо и щипок меняют масштаб. Стрелки на клавиатуре сдвигают карту, 0 покажет её целиком.</p><h3>Как сравнивать</h3><p>Нажмите на карточку, чтобы попробовать экран и увидеть, какую проблему он решает. Вкладка «Комбинации» объединяет идеи в четыре сценария.</p><p>'+note+'</p>'+btn('mix','Комбинации','dark'))}
function startItem(id){
fresh();route=routes.findIndex(r=>r[3].includes(id));if(id==='08'||id==='11')route=3
if(['04','11','07'].includes(id)){s.cart=[0,1,3];if(id==='11')s.count=12}
if(id==='10'){s.cart=[2];s.sku=2}mode=id;render()
}
function go(id){s.proof='';back.push(mode);mode=id;notice='';render()}
const sum=a=>a.reduce((b,i)=>b+cost[i],0)
const chip=(a,t)=>btn(a,t,'link')
const meta='<div class="meta">5–7 рабочих дней <span>·</span> 100% предоплата</div>'
const hint=(t)=>'<div class="hint">'+ic('info')+'<div>'+t+'</div></div>'
function shop(old=false){return '<div class="shophead"><img src="logo.svg" alt="GoodSports"><span>Каталог</span>'+ic('bag')+'</div><div class="shopbody"><h2>Нанесение <small>6</small></h2>'+
(old?'':'<div class="banner">'+brief+meta+rules()+'</div>')+
'<div class="shopgrid">'+short.map((name,i)=>'<div class="sale">'+btn('sku'+i,pic(i)+'<strong>'+name+'</strong>','product')+'<b>'+cash(cost[i])+'</b>'+btn('fast'+i,'В корзину','primary')+'</div>').join('')+'</div>'+(old?'<h3>DTF-печать</h3><p>Нанесение номера и фамилии, герба команды и рекламы спонсора на форму.</p>':'')+'</div>'}
function service(){
let i=s.sku,choose=mode==='02',explain=['Нужен оригинал герба в хорошем качестве. Фото с телефона и скриншоты не подходят.','Укажите номер, размер и цвет. Приложите шрифт или переведите цифры в кривые.','Укажите номер и размер для шорт. Проверьте цвет цифр и шрифт.','Проверьте написание фамилии. Приложите шрифт или переведите текст в кривые.','Нужен качественный оригинал логотипа спонсора. Лучше в векторе.','Укажите размер герба для шорт. Приложите качественный оригинал логотипа.'][i]
return '<div class="duo">'+(choose?'<div><h3>Выберите нанесение</h3><div class="choicegrid">'+short.map((x,j)=>btn('pick'+j,pic(j)+x,j===i?'chosen':'')).join('')+'</div></div>':'<div class="photo">'+pic(i)+'<div class="thumbs">'+short.map((t,j)=>btn('pick'+j,pic(j),j===i?'chosen':'')).join('')+'</div></div>')+
'<div class="desc"><h2>'+titles[i]+'</h2>'+meta+'<p>'+brief+'</p>'+
(choose?hint('<b>Что подготовить</b><p>'+explain+'</p>'):'<h3>Что у вас уже есть?</h3><div class="pair">'+btn('photo','Фото или скриншот',s.answer==='photo'?'chosen':'','photo')+btn('ready','Готовый макет',s.answer==='ready'?'chosen':'','file')+'</div>'+
(s.answer?hint(s.answer==='photo'?'Фото и скриншоты не подходят. Нужен исходный файл в хорошем качестве. '+chip('compare','Сравнить качество'):explain+' '+chip('check','Проверить формат')):''))+
'<div class="money"><strong>'+cash(cost[i])+'</strong>'+(choose?next('open','К макету'):btn('add','В корзину','primary','bag'))+'</div>'+rules()+'</div></div>'
}
function quality(){return '<div class="duo"><div><div class="bigcompare">'+preview('03')+'<input aria-label="Граница сравнения" type="range" min="0" max="100" value="50" id="split"><div><span>Скриншот</span><span>Вектор</span></div></div><p>Потяните разделитель влево или вправо.</p></div><div class="desc"><h2>Подойдёт ли герб?</h2><p>При увеличении на скриншоте теряется резкость. Сохранение в PDF этого не исправит.</p>'+hint('Нужен чёткий оригинал. Лучше в векторе. Качественный JPG тоже подходит.')+next('check','Проверить формат')+chip('add','Сразу в корзину')+'</div></div>'}
function checkFile(){return '<div class="duo"><div id="drop">'+ic('upload')+'<h3>Перетащите файл сюда</h3>'+btn('browse','Выбрать файл','dark')+'<input id="upload" type="file" hidden><span>Файл остаётся на устройстве</span></div><div class="desc"><h2>Проверка формата</h2><p>Принимаем CDR, PDF, EPS, JPG, TIFF и PSD. Скриншоты и фотографии с телефона не подходят.</p>'+hint('Сверяем расширение. Для JPG также покажем размер в пикселях. Качество печати нужно проверить отдельно.')+'<strong role="status" id="status">'+s.file+'</strong>'+btn('add','В корзину','primary','bag')+'</div></div>'}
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
function team(){return '<div class="duo"><div><h2>На всю команду</h2><p>Выберите услуги для одного игрока.</p>'+short.map((x,i)=>btn('sel'+i,'<span class="box">'+(s.sel.includes(i)?ic('tick'):'')+'</span>'+pic(i)+x+'<b>'+cash(cost[i])+'</b>','rowbtn')).join('')+'</div><div class="total"><h3>Сколько игроков?</h3><div class="pair">'+btn('less','−','')+'<input id="players" aria-label="Количество игроков" type="number" min="1" max="999" value="'+s.n+'">'+btn('more','+','')+'</div><p>Стоимость нанесения</p><h2 id="amount">'+cash(sum(s.sel)*s.n)+'</h2><p>'+cash(sum(s.sel))+' за игрока · без стоимости формы</p>'+next('squad','Что подготовить?')+'<p role="status" id="err">'+notice+'</p></div></div><p>'+brief+'</p>'+rules()}
const selected=()=>s.cart.length?s.cart:[s.sku]
function tasks(){let a=selected();return [...a.map(i=>['Герб для футболки','Макеты больших номеров','Макеты номеров для шорт','Макеты фамилий','Логотип спонсора','Герб для шорт'][i]),...(a.some(i=>[1,2,3].includes(i))?['Шрифты в кривых или файлами']:[]),'Размер и цвет для каждого нанесения']}
function cart(){
let a=selected(),t=tasks(),done=t.filter(x=>s.done.has(x)).length
return '<div class="duo"><div class="receipt"><h3>Ваш заказ</h3>'+a.map(i=>'<div class="row">'+pic(i)+short[i]+' × '+s.count+'<b>'+cash(cost[i]*s.count)+'</b></div>').join('')+'<div class="money">Итого <strong>'+cash(sum(a)*s.count)+'</strong></div>'+meta+chip('edit',s.count>1?'Изменить состав':'Добавить услугу')+'</div><div class="desc"><h2>Что подготовить?</h2><p>'+brief+'</p><strong>Готово '+done+' из '+t.length+'</strong><progress max="'+t.length+'" value="'+done+'"></progress><div>'+t.map((item,i)=>btn('done'+i,'<span class="box">'+(s.done.has(item)?ic('tick'):'')+'</span>'+item,'rowbtn')).join('')+'</div>'+chip('memo','Открыть памятку')+rules()+'</div></div>'}
function memo(){return '<div class="memo"><h2>Памятка к заказу</h2><p>'+selected().map(i=>short[i]+' × '+s.count).join(' · ')+'</p><ul>'+tasks().map(x=>'<li>'+x+'</li>').join('')+'</ul>'+btn('save','Скачать памятку (.txt)','dark','file')+ruleText+'</div>'}
function proof(){
const a=selected(),i=a.includes(s.proofSku)?s.proofSku:a.includes(1)?1:a[0]
const [what,want,seen]=[
 ['цвет герба','Белый','Лаймовый'],['номер','01','10'],['номер','01','10'],['фамилию','ГРЕС','ГРЕСЬ'],['надпись','СПОНСОР КЛУБА','СПОНСОР КОМАНДЫ'],['цвет герба','Белый','Лаймовый']
][i]
const result=s.proof?hint((s.proof==='wrong'?'Верно. ':'Проверьте ещё раз. ')+'В заявке «'+want+'», на макете «'+seen+'». Сообщите о расхождении до подтверждения.'):''
return (a.length>1?'<div class="steps">'+a.map(j=>btn('proof'+j,short[j],j===i?'dark':'secondary')).join('')+'</div>':'')+'<div class="duo"><div class="photo">'+pic(i)+'</div><div class="desc"><label>Учебный пример · '+short[i]+'</label><h2>Сверьте '+what+'</h2><p>Сравните пример заявки с изображением. Найдите расхождение до печати.</p><div class="money receipt">В заявке <strong>'+want+'</strong></div><p>После подтверждения исправить опечатки нельзя.</p><div class="pair">'+btn('wrong','Есть ошибка','dark')+btn('approve','Всё верно')+'</div>'+result+'</div></div>'}
function fast(){return '<div class="duo"><div class="photo">'+pic(s.sku)+'</div><div class="desc"><label>Добавлено в корзину</label><h2>'+titles[s.sku]+'</h2>'+hint(brief)+meta+rules()+next('basket','Перейти в корзину')+chip('edit','Продолжить выбор')+'</div></div>'}
const screens={'09':()=>shop(false),'01':service,'02':service,'03':quality,'04':cart,'06':checkFile,'07':proof,'08':team,'10':fast,'11':memo}

function render(){
let [title,sub,badge,issue,solution,risk]=items[mode],ids=routes[route][3],idx=ids.indexOf(mode)
const loc={'09':'Страница «Нанесение»','01':'Нажатие на услугу в каталоге','02':'Замена страницы «Нанесение»','03':'Карточка → Фото или скриншот','04':'После добавления услуги','06':'Карточка → Готовый макет','07':'После оформления заказа','08':'Замена каталога для команды','10':'Каталог → В корзину','11':'Корзина → Открыть памятку'}
show(bar('<span class="tag">'+mode+'</span>'+title)+'<div class="scroll split"><div class="demo"><div class="bread">'+loc[mode]+'</div>'+screens[mode]()+'</div><aside class="insight"><label>Предложение · '+badge+'</label><h3>Проблема</h3><p>'+issue+'</p><h3>Решение</h3><p>'+solution+'</p><h3>Ограничение</h3><p>'+risk+'</p></aside></div><div class="dfoot">'+btn('prev',back.length?'Назад':'На карту','secondary','back')+'<div><b>'+routes[route][1]+'</b><span>Демо · Ничего не отправляется</span></div>'+(mode==='07'?btn('close','К карте','dark'):btn('next','Далее · '+(mode==='04'&&route!==3?'Согласование':items[ids[idx+1]||'04'][0])+ic('right'),'dark'))+'</div>','demoModal')
let drop=$('drop')
if(drop){drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')};drop.ondragleave=()=>drop.classList.remove('over');drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');inspect(e.dataTransfer.files[0])};$('upload').onchange=e=>inspect(e.target.files[0])}
if($('split'))$('split').oninput=e=>e.target.parentElement.style.setProperty('--split',e.target.value+'%')
if($('players')){$('players').oninput=e=>{let n=+e.target.value;if(Number.isInteger(n)&&n>=1&&n<=999){s.n=n;$('amount').textContent=cash(sum(s.sel)*n);$('err').textContent=''}else $('err').textContent='Введите от 1 до 999 игроков.'};$('players').onchange=e=>{e.target.value=s.n;$('err').textContent=''}}
}
function add(){if(!s.cart.includes(s.sku))s.cart.push(s.sku)}
function action(a,b){
let i=Number(a.match(/\d+$/)?.[0])
if(a==='close')return modal.close()
if(a==='help')return help()
if(a==='rules')return block('Условия из ТЗ','<h2>Работаем только с готовыми макетами</h2>'+ruleText+'<hr><h3>Что предложено дополнительно</h3><p>Карта показывает варианты размещения этих условий. Калькулятор, проверка расширения и интерактивные подсказки — идеи для обсуждения.</p><p>'+note+'</p>')
if(a==='mix')return mix()
if(a==='old'){fresh();mode='09';return show(bar('Как сейчас · схема по скриншоту')+'<div class="scroll plain"><p>Услугу можно добавить прямо из каталога, минуя карточку. Попробуйте оба входа в предложенный сценарий. <a target="_blank" rel="noopener" href="https://goodsports.by/nanesenie">Оригинал на сайте ↗</a></p>'+shop(true)+'</div>','simple')}
if(a==='play'||a.startsWith('route')){fresh();route=a==='play'?0:i;mode=routes[route][3][0];return render()}
if(a==='prev'){if(!back.length)return modal.close();mode=back.pop();return render()}
if(a.startsWith('sku')){s.sku=i;s.answer='';route=0;return go('01')}
if(a.startsWith('fast')){route=1;s.sku=i;add();return go('10')}
if(a.startsWith('pick')){s.sku=i;s.answer=''}
if(a==='open')return go('01')
if(a==='photo'||a==='ready')s.answer=a
if(a==='compare'||a==='check'){route=2;return go(a==='compare'?'03':'06')}
if(a==='browse')return $('upload').click()
if(a.startsWith('sel')){s.sel=s.sel.includes(i)?s.sel.filter(x=>x!==i):[...s.sel,i];notice=''}
if(a==='less'||a==='more')s.n=Math.min(999,Math.max(1,s.n+(a==='more'?1:-1)))
if(a==='squad'||(mode==='08'&&a==='next')){if(!s.sel.length){$('err').textContent='Выберите хотя бы одну услугу.';return}s.cart=[...s.sel];s.count=s.n;return go('04')}
if(a==='edit'){route=route===3||s.count>1?3:0;return go(route===3?'08':'09')}
if(a==='add'||a==='basket'){add();return go('04')}
if(a.startsWith('done')){let t=tasks()[i];s.done.has(t)?s.done.delete(t):s.done.add(t)}
if(a==='memo')return go('11')
if(a==='save'){
let text=modal.querySelector('.memo').innerText.replace('Скачать памятку (.txt)','')
let l=document.createElement('a');l.href=URL.createObjectURL(new Blob(['\uFEFF',text],{type:'text/plain;charset=utf-8'}));l.download='GoodSports.txt';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),2000);return}
if(a.startsWith('proof')){s.proofSku=i;s.proof=''}
if(a==='wrong'||a==='approve')s.proof=a
if(a==='next'){let ids=routes[route][3],idx=ids.indexOf(mode),id=idx===-1?'07':ids[idx+1]||'07';if(id==='04'||id==='10')add();return go(id)}
let y=modal.querySelector('.scroll')?.scrollTop||0;render();modal.querySelector('.scroll').scrollTop=y
}
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}})
if(/^#(0[1-46-9]|10|11)$/.test(location.hash))startItem(location.hash.slice(1))
if(location.hash==='#mix')mix()
if(location.hash==='#now')action('old')
