const $=s=>document.querySelector(s);
const devices=[
 ['Смартфоны','Nova 8','📱',21990,'128 ГБ, экран 6,4 дюйма'],
 ['Аудио','Wave Mini','🎧',3490,'До 24 часов работы, Bluetooth'],
 ['Часы','Pulse S','⌚',5690,'Шагомер, монитор сна, защита от брызг'],
 ['Аудио','Sound Go','🔊',4490,'Колонка 12 Вт, зарядка USB-C'],
 ['Смартфоны','Nova Pro','📱',32990,'256 ГБ, экран 120 Гц'],
 ['Часы','Pulse Fit','⌚',3990,'Силиконовый ремешок, 12 режимов спорта']
];
const cats=[...new Set(devices.map(x=>x[0]))],query=new URLSearchParams(location.search);
const cart=JSON.parse(localStorage.getItem('basket')||'{}');
const total=()=>devices.reduce((sum,d,i)=>sum+d[3]*(cart[i]||0),0);
const money=x=>x.toLocaleString('ru-RU')+' ₽';
function save(){localStorage.setItem('basket',JSON.stringify(cart))}
function visual(d){return '<span class="device">'+d[2]+'</span><h2>'+d[1]+'</h2><p>'+money(d[3])+'</p>'}
if($('#goods')){
 const f=query.get('category');
 if($('#filters'))$('#filters').innerHTML=['Все',...cats].map(c=>'<a class="btn" href="catalog.html?category='+encodeURIComponent(c)+'">'+c+'</a>').join('');
 devices.forEach((d,i)=>{
  if($('#timer')?i>2:(cats.includes(f)&&f!==d[0]))return;
  $('#goods').innerHTML+='<article>'+visual(d)+'<a href="item.html?id='+i+'">Подробнее</a></article>'
 })
}
if($('#product')){
 const i=Number(query.get('id'))||0,d=devices[i];
 $('#product').innerHTML=d?visual(d)+'<p>'+d[4]+'</p><button>В корзину</button>':'Товар не найден';
 if(d)$('#product button').onclick=()=>{cart[i]=(cart[i]||0)+1;save();location.href='cart.html'}
}
function render(){
 $('#basket').innerHTML=devices.map((d,i)=>cart[i]?'<article class="row">'+d[1]+' <button data-id="'+i+'">−</button>'+cart[i]+'<button data-id="'+i+'">+</button>'+money(cart[i]*d[3])+'</article>':'').join('')+(total()?'<h2>Итого '+money(total())+'</h2><a href="order.html" class="btn">Оформить заказ</a>':'Корзина пуста. <a href="catalog.html">В каталог</a>');
}
if($('#basket')){
 render();$('#basket').onclick=e=>{
  const i=e.target.dataset.id;if(i==null)return;
  cart[i]+=e.target.textContent==='+'?1:-1;save();render()
 }
}
if($('#checkout')){
 $('#summary').textContent='К оплате '+money(total());$('#checkout').hidden=!total();
 $('#checkout').onsubmit=e=>{
  e.preventDefault();if(!total())return;
  localStorage.setItem('lastOrder',JSON.stringify({cart,total:total()}));
  localStorage.removeItem('basket');e.target.hidden=true;$('#receipt').textContent='Учебный заказ сохранён на устройстве.'
 }
}
if($('#timer')){
 let i=0;
 function slide(n){i=(i+n+cats.length)%cats.length;$('#category').textContent=cats[i];$('#category').href='catalog.html?category='+encodeURIComponent(cats[i])}
 slide(0);document.querySelectorAll('.slide button').forEach((b,j)=>b.onclick=()=>slide(j?1:-1));
 const stories=['Выбрала Nova 8. Хватает памяти для фото.','Проверил колонку в пункте выдачи. Звук чистый.','У часов легко заменить ремешок.'];
 document.querySelectorAll('.stories button').forEach((b,j)=>b.onclick=()=>{
  $('dialog h2').textContent=b.textContent;$('dialog p').textContent=stories[j];$('dialog').showModal()
 });
 function tick(){
  const now=new Date(),end=new Date();end.setHours(24,0,0,0);
  $('#timer').textContent=new Date(end-now).toISOString().slice(11,19)
 }
 tick();setInterval(tick,1000);
 $('#feedback').onsubmit=e=>{e.preventDefault();localStorage.setItem('feedback',JSON.stringify([$('#feedback input').value,$('textarea').value]));e.target.reset();$('section output').textContent='Сообщение сохранено на устройстве'};
 let install;
 $('#install').hidden=!!localStorage.getItem('dismissed')||matchMedia('(display-mode:standalone)').matches;
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();install=e});
 $('#installBtn').onclick=async()=>{
  if(install){await install.prompt();install=null}
  else $('#install output').textContent='В меню браузера выберите установку приложения или добавление на главный экран.'
 };
 $('#closeInstall').onclick=()=>{localStorage.setItem('dismissed','1');$('#install').hidden=true};
 window.addEventListener('appinstalled',()=>$('#install').hidden=true)
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js');
